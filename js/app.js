/* =========================================================================
   app.js — core: state load/save, routing, dashboard/roadmap/timetable/
   milestones/notes/resume/achievements/settings views, modal + toast utils.
   Tracker-heavy views (skills, projects, courses, applications, interviews,
   competitions, studylog, reviews) live in trackers.js. Chart rendering
   lives in charts.js. All three share the single global STATE object.
   ========================================================================= */

const STORAGE_KEY = "careerOS_state_v1";
let STATE = null;

/* ---------------------------- State I/O ---------------------------- */

// Bump this any time authored/reference content changes (roadmap, courses,
// timetable, strategy, milestone text). loadState() uses it to patch an
// existing save forward without touching the user's own tracked progress
// (roadmapDone, dailyPlanDone, skills, studyLog, applications, etc.) — a
// content update from me should never require the user to notice or reset.
//
// v3 (2026-08-30): the quant-primary pivot. This one ALSO resets
// meta.startDate to today — a deliberate one-time restart (the plan is
// substantively different, not just updated), gated so it only fires once
// per save via the `savedVersion < 3` check below. Do not repeat this
// startDate-reset pattern for ordinary future content bumps.
//
// v4 (2026-10-01): Quant-primary -> Germany MS (CS/AI, Winter 2027/28).
// A full lane change, so it archives the quant skills/courses/projects/
// milestones and the quant-plan progress into STATE.archive.quant (nothing
// is deleted), replaces them with the Germany plan, and pins startDate to
// PLAN_START_DATE — this plan is calendar-anchored (deadlines are fixed
// dates), so Day N must always mean the same date regardless of load day.
//
// v5 (2026-10-06): GATE dropped — GRE General is the only admission test.
// The roadmap's task/slot counts are unchanged on purpose (roadmapDone and
// dailyPlanDone are keyed by position), so existing ticks stay on the same
// rows. Reference content is replaced as in v4; user-editable text (skill
// notes, course notes, application notes) is only patched where it still
// holds the exact seeded wording.
//
// v6 (2026-10-06, evening): the lean re-plan after the deep dive and the
// Bennett credit audit. Roadmap, timetable, strategy and milestone text are
// replaced (reference content); the shortlist changes (TUM/KIT/RWTH/Saarland/
// FAU/Tübingen leave the tracker, TU Berlin/Darmstadt/Dortmund/FU Berlin/
// Passau/Göttingen/HPI/TUHH come in) and the GRE skills are archived. Because
// the roadmap's tasks changed, only Week 1 ticks and day-1-to-6 slot ticks
// are kept; everything else is archived in STATE.archive.preV6, not deleted.
//
// v7 (2026-10-07): IELTS made realistic — nothing IELTS before 31 Oct (the
// NPTEL exams come first), sit in mid-December, retake in late January — and
// TOEFL removed from the plan. Task/slot counts are unchanged except one task
// appended to a Phase 2 week, so every existing tick keeps its position; only
// text is replaced, and the TOEFL practice resource is dropped if untouched.
//
// v8 (2026-11-04): the intake moves from Winter 2027/28 to Sept 2028 (Winter
// 2028/29). The plan grows from 355 to 721 days (Day 721 = 2028-09-20). Phases 0-1
// keep their ticks (positions 0-* and 1-*); Phases 2-6 are new, so older ticks are
// archived in STATE.archive.preV8, not deleted. APS/IELTS/dMAT move to 2027, TU Berlin
// becomes conditional, TUHH leaves, KIT is a GRE-gated stretch, DAAD is marked closed
// to India, and three loan scholarships are added to the tracker.
const CONTENT_VERSION = 8;
const TOTAL_PLAN_DAYS = 721; // Day 1 = 2026-10-01, Day 721 = 2028-09-20 (arrival)

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return migrateContent(JSON.parse(raw));
  } catch (e) { console.warn("Failed to parse saved state, resetting.", e); }
  const fresh = getFreshDefaultState();
  fresh.meta.startDate = PLAN_START_DATE; // calendar-anchored plan (v4+): Day 1 is always 2026-10-01
  fresh.meta.contentVersion = CONTENT_VERSION;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function migrateContent(saved) {
  const savedVersion = saved.meta ? (saved.meta.contentVersion || 0) : 0;
  if (savedVersion >= CONTENT_VERSION) return saved;
  const fresh = getFreshDefaultState();

  // Pure reference content — no user-editable fields live inside these,
  // progress is tracked separately (roadmapDone/dailyPlanDone are their
  // own top-level objects), so a full replace is safe.
  saved.roadmap = fresh.roadmap;
  saved.timetable = fresh.timetable;
  saved.strategy = fresh.strategy;

  // Milestones: title/criteria/dueDay are authored by me, but `status` is
  // the user's own — preserve it per-id while refreshing the text.
  saved.milestones = fresh.milestones.map(fm => {
    const existing = (saved.milestones || []).find(m => m.id === fm.id);
    return existing ? { ...fm, status: existing.status } : fm;
  });

  // Courses are fully user-editable (status, notes, even url/name), so this
  // only ADDS new resources that didn't exist before — never overwrites or
  // removes anything the user already has.
  saved.courses = saved.courses || [];
  fresh.courses.forEach(fc => {
    if (!saved.courses.find(c => c.id === fc.id)) saved.courses.push(fc);
  });

  // Skills are user-tracked (level/target get edited as real progress is
  // made) but new skill entries need the same additive-only treatment as
  // courses — this was missing before v3 and is why new skills would
  // otherwise never appear on an existing save.
  saved.skills = saved.skills || [];
  fresh.skills.forEach(fs => {
    if (!saved.skills.find(s => s.id === fs.id)) saved.skills.push(fs);
  });

  // v3-only, one-time: the quant pivot is a genuine restart, not a content
  // patch — Day 1 becomes whenever this migration actually runs. Gated so
  // it never re-fires for a save already past v3 on some future v4+.
  if (savedVersion < 3) {
    saved.meta = saved.meta || {};
    saved.meta.startDate = todayISO();
  }

  // v4-only, one-time: the Germany-MS lane change. Archive (never delete)
  // everything quant-specific, then swap in the Germany plan.
  if (savedVersion < 4) migrateToGermanyPlan(saved, fresh);

  // v5-only, one-time: GATE removed from the plan.
  if (savedVersion < 5) migrateToGreOnly(saved);

  // v6-only, one-time: the lean re-plan.
  if (savedVersion < 6) migrateToLeanPlan(saved, fresh);

  // v7-only, one-time: realistic IELTS timing, no TOEFL.
  if (savedVersion < 7) migrateToRealisticIelts(saved);

  // v8-only, one-time: the Sept 2028 re-plan.
  if (savedVersion < 8) migrateToSept2028(saved, fresh);

  saved.meta = saved.meta || {};
  saved.meta.contentVersion = CONTENT_VERSION;
  saved.meta.lastUpdated = todayISO();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  return saved;
}

const V4_ARCHIVED_COURSE_IDS = ["python-tutor", "stat110", "sqlzoo", "bandit", "tlcl", "mit-ocw-prob", "brainstellar",
  "janestreet-puzzles", "quantconnect", "zipline", "alpaca", "gt-cs7646", "quantstart-articles"];
function migrateToGermanyPlan(saved, fresh) {
  saved.archive = saved.archive || {};
  const freshSkillIds = fresh.skills.map(s => s.id);
  saved.archive.quant = {
    archivedOn: todayISO(),
    startDate: saved.meta ? saved.meta.startDate : null,
    skills: (saved.skills || []).filter(s => !freshSkillIds.includes(s.id)),
    courses: (saved.courses || []).filter(c => V4_ARCHIVED_COURSE_IDS.includes(c.id)),
    projects: (saved.projects || []).filter(p => p.id === "proj-quant" || p.id === "proj-rag"),
    roadmapDone: saved.roadmapDone || {},
    dailyPlanDone: saved.dailyPlanDone || {}
  };

  // Skills: the Germany skill set, but any skill whose id survives
  // (dsa, linalg, probstat, dlai) keeps the user's own level + history.
  saved.skills = fresh.skills.map(fs => {
    const existing = (saved.skills || []).find(s => s.id === fs.id);
    return existing ? { ...fs, level: existing.level, history: existing.history || fs.history } : fs;
  });

  // Courses: drop the archived quant resources, keep anything the user
  // added themselves, then add the Germany library (additive).
  saved.courses = (saved.courses || []).filter(c => !V4_ARCHIVED_COURSE_IDS.includes(c.id));
  fresh.courses.forEach(fc => { if (!saved.courses.find(c => c.id === fc.id)) saved.courses.push(fc); });

  saved.projects = (saved.projects || []).filter(p => p.id !== "proj-quant" && p.id !== "proj-rag");
  fresh.projects.forEach(fp => { if (!saved.projects.find(p => p.id === fp.id)) saved.projects.push(fp); });

  saved.applications = saved.applications || [];
  fresh.applications.forEach(fa => { if (!saved.applications.find(a => a.id === fa.id)) saved.applications.push(fa); });

  saved.resume = saved.resume || fresh.resume;
  saved.resume.claims = (saved.resume.claims || []).filter(c => c.skill !== "Algorithmic Trading");
  if (!saved.resume.claims.find(c => c.skill === "German")) saved.resume.claims.push(fresh.resume.claims.find(c => c.skill === "German"));

  saved.achievements = saved.achievements || [];
  const pivot = fresh.achievements.find(a => a.id === "a3");
  if (pivot && !saved.achievements.find(a => a.id === "a3")) saved.achievements.unshift(pivot);

  // Progress keys are day/phase-indexed, so quant-plan ticks would land on
  // the wrong Germany tasks — start clean (the old ticks are archived above).
  saved.roadmapDone = {};
  saved.dailyPlanDone = {};
  saved.meta = saved.meta || {};
  saved.meta.startDate = PLAN_START_DATE;
}

// Strip GATE from user-editable text without clobbering anything the user
// rewrote: each pair only fires if the seeded phrase is still there verbatim.
const V5_TEXT_PATCHES = {
  skills: {
    toc: [["GATE CS and TU Darmstadt's exam.", "the KIT interview and TU Darmstadt's exam."]],
    probstat: [["TUM test area (b) + GATE.", "TUM test area (b) + the TU Darmstadt exam."]],
    linalg: [["maintain via GATE practice, no dedicated block.", "maintain via GRE Quant and dMAT practice, no dedicated block."]],
    db_arch: [["TUM test area (d) + GATE DBMS/COA sections.", "TUM test area (d) + the TU Darmstadt exam (DBMS / computer architecture)."]]
  },
  courses: {
    "tud-examples": [[" or GATE ≥750.", "."]],
    "mit-6042": [["(TUM test area b, GATE)", "(TUM test area b)"]]
  },
  applications: {
    "app-saar": [["GRE or GATE (no minimum)", "GRE (no minimum score)"]],
    "app-tum": [["GRE Q164/AWA4 or GATE CS.", "GRE Q164/AWA4 (hard minimums; no GATE route used)."]],
    "app-fau": [["GATE CS/DA route (or GRE General + Math Subject).", "GRE General accepted (Math Subject Test optional; aim above the 60th percentile) — checked 6 Oct 2026."]],
    "app-kit": [["GRE V151/Q164/AWA4 or GATE.", "GRE V151/Q164/AWA4."]],
    "app-tud": [[" or GATE ≥750.", "."]]
  }
};
function applyTextPatches(saved, patches) {
  const field = { skills: "note", courses: "notes", applications: "notes" };
  Object.keys(patches).forEach(list => {
    (saved[list] || []).forEach(item => {
      (patches[list][item.id] || []).forEach(([from, to]) => {
        const f = field[list];
        if (typeof item[f] === "string") item[f] = item[f].split(from).join(to);
      });
    });
  });
}
function migrateToGreOnly(saved) {
  // The GATE portal is no longer part of the plan.
  saved.courses = (saved.courses || []).filter(c => c.id !== "gate2027");
  applyTextPatches(saved, V5_TEXT_PATCHES);
}

// v6 text patches — same rule: only fires where the seeded phrase is still there verbatim.
const V6_TEXT_PATCHES = {
  skills: {
    toc: [["Feeds the TUM written test (area c), the KIT interview and TU Darmstadt's exam.", "Feeds the TU Darmstadt entrance exam, Göttingen's aptitude test and admission interviews."]],
    probstat: [["TUM test area (b) + the TU Darmstadt exam.", "Your thinnest credit area (~24 ECTS-equivalent) + the TU Darmstadt exam."]],
    linalg: [["maintain via GRE Quant and dMAT practice, no dedicated block.", "maintain via dMAT practice, no dedicated block."]],
    db_arch: [["TUM test area (d) + the TU Darmstadt exam (DBMS / computer architecture).", "TU Darmstadt exam (DBMS / computer architecture) + the TU Dresden/Berlin credit tables."]],
    english_test: [["(Tübingen, Saarland, TU Darmstadt ask for 7.0)", "(TU Darmstadt asks 7.0, TU Berlin and Göttingen 6.5; APS and the visa need an approved certificate — medium-of-instruction letters are not accepted there)"]],
    dmat: [["consider requesting ADHD accommodations (≥10 weeks before the test).", "consider requesting ADHD accommodations (≥10 weeks before the test). Eligibility: APS exempts bachelor students who have not completed 7 semesters of a 4-year program — you complete semester 7 in Dec 2026; confirm with APS."]],
    app_docs: [["5/6 = motivation letter + TUM statement/essay + tabular CV reviewed by two humans (not AI) and mapped to each program's modules. TUM excludes AI-written applications.", "5/6 = motivation letters + credit-mapping tables + tabular CV reviewed by two humans (not AI) and mapped to each program's modules. Write every letter yourself, no AI."]],
    interview: [["4/6 = would score ≥30/60 on KIT's interview (motivation + technical depth on your own projects). Two recorded mock orals before June.", "4/6 = can explain your own projects and your motivation for 10 minutes without notes (admission interviews, aptitude tests). Two recorded mock orals before June."]]
  },
  courses: {
    powerprep: [["Test 1 cold = diagnostic (Day 10).", "OPTIONAL: GRE is parked until the 15 Jan decision. If you add it, Test 1 cold = diagnostic."]],
    gregmat: [["The most-recommended course on r/GRE (community consensus).", "OPTIONAL (GRE parked until 15 Jan). The most-recommended course on r/GRE (community consensus)."]]
  }
};
// Applications that stay in the tracker: refresh the note from the new seed only if it still
// holds the previous seeded text. The six dropped programs leave only if untouched.
const V6_APP_OLD_NOTES = {
  "app-daad": "Working deadline 15 Oct — confirm in the portal (select India).",
  "app-tub": "Safe-ish (open admission). No GRE. Credit minimums: 12 CP theory, 12 CP comp. eng., 18 CP maths.",
  "app-tud": "Direct via TUCaN, paper documents by post. 60 ECTS matching core; exam ~1 Sep unless GRE V155/Q165/AWA3.5.",
  "app-passau": "No GRE. APS by the deadline. A1 German by end of year 1. No tuition."
};
const V6_DROPPED_APPS = ["app-rwth", "app-tue", "app-saar", "app-tum", "app-fau", "app-kit"];
const V6_DOSSIER_OLD = {
  description: "Everything the universities actually score: transcript credit mapping against each program's required areas, motivation letter, TUM statement + essay, tabular CV, LORs, APS certificate, uni-assist VPD. TUM's first stage is 50 of 57 points on curricular fit — this dossier, not the CGPA, is what decides admits.",
  milestones: [
    "Bennett documents received: module handbook, CGPA→% rule, minimum pass grade, rank letter",
    "DAAD submitted (letter, CV, LOR, transcripts, IELTS)",
    "APS dossier couriered",
    "Credit-mapping table done for TUM, KIT, TUD, RWTH, TU Berlin, Passau",
    "Master motivation letter reviewed by two humans",
    "TUM essay + statement of reasons final",
    "TUM VPD filed via uni-assist",
    "All 7–9 applications submitted"
  ]
};
const V7_TEXT_PATCHES = {
  skills: {
    english_test: [["PROVISIONAL until the Day 2 full mock.", "PROVISIONAL until your first full mock (31 Oct)."]]
  },
  courses: {
    "aps-leaflet": [["For the visa only IELTS/TOEFL/Goethe count — NOT medium-of-instruction letters.", "For the visa only approved certificates (IELTS, Goethe) count — NOT medium-of-instruction letters."]]
  }
};
function migrateToRealisticIelts(saved) {
  // Drop the TOEFL practice resource unless the user already started it.
  saved.courses = (saved.courses || []).filter(c => !(c.id === "toefl-practice" && c.status === "not-started"));
  applyTextPatches(saved, V7_TEXT_PATCHES);
}

function migrateToLeanPlan(saved, fresh) {
  saved.archive = saved.archive || {};
  const prev = saved.archive.preV6 = saved.archive.preV6 || {};
  prev.archivedOn = todayISO();

  // Progress: the roadmap tasks changed, so keep only Week 1 ticks (positions 0-0-*)
  // and the slot ticks of days 1-6; the rest is archived.
  prev.roadmapDone = saved.roadmapDone || {};
  prev.dailyPlanDone = saved.dailyPlanDone || {};
  saved.roadmapDone = Object.fromEntries(Object.entries(prev.roadmapDone).filter(([k]) => k.startsWith("0-0-")));
  saved.dailyPlanDone = Object.fromEntries(Object.entries(prev.dailyPlanDone).filter(([k]) => parseInt(k, 10) <= 6));

  // GRE skills leave the active list (they would otherwise read as the "weakest" skill).
  const GRE_SKILLS = ["gre_quant", "gre_verbal"];
  prev.skills = (saved.skills || []).filter(s => GRE_SKILLS.includes(s.id));
  saved.skills = (saved.skills || []).filter(s => !GRE_SKILLS.includes(s.id));

  applyTextPatches(saved, V6_TEXT_PATCHES);

  // Applications.
  saved.applications = saved.applications || [];
  const untouched = a => a.status === "planned" && !a.dateApplied;
  prev.droppedApplications = saved.applications.filter(a => V6_DROPPED_APPS.includes(a.id) && untouched(a));
  saved.applications = saved.applications.filter(a => !(V6_DROPPED_APPS.includes(a.id) && untouched(a)));
  saved.applications.forEach(a => {
    const old = V6_APP_OLD_NOTES[a.id], fa = fresh.applications.find(x => x.id === a.id);
    if (old && fa && a.notes === old) a.notes = fa.notes;
  });
  fresh.applications.forEach(fa => { if (!saved.applications.find(a => a.id === fa.id)) saved.applications.push(fa); });

  // Dossier project: refresh wording that still equals the previous seed.
  const dossier = (saved.projects || []).find(p => p.id === "proj-dossier");
  const freshDossier = fresh.projects.find(p => p.id === "proj-dossier");
  if (dossier && freshDossier) {
    if (dossier.description === V6_DOSSIER_OLD.description) dossier.description = freshDossier.description;
    (dossier.milestones || []).forEach((m, i) => {
      if (m.title === V6_DOSSIER_OLD.milestones[i] && freshDossier.milestones[i]) m.title = freshDossier.milestones[i].title;
    });
  }
}

// v8 text patches — user-editable fields only change where the seeded phrase is still verbatim.
const V8_TEXT_PATCHES = {
  skills: {
    german: [["True zero baseline on 1 Oct 2026. ~350–450 hours to B1 → 8–10 h/week average.", "True zero baseline on 1 Oct 2026. A1 exam 8/9 Dec 2026, A2 course Jan–Jun 2027, B1 course Jul–Nov 2027, B1 exam Dec 2027–Jan 2028. ~350–450 hours to B1 → about 6–8 h/week on average over 14 months."]],
    english_test: [["PROVISIONAL until your first full mock (31 Oct).", "Sit ONE computer-delivered test between 1 Aug and 31 Oct 2027 (the result must be under a year old at the visa; November is the retake slot) — a free practice test before then is only a diagnostic."]],
    dmat: [["Eligibility: APS exempts bachelor students who have not completed 7 semesters of a 4-year program — you complete semester 7 in Dec 2026; confirm with APS.", "Eligibility confirmed 4 Nov 2026: APS requires the dMAT for all B.Tech/B.Eng degrees. Sittings published: 16 Jan and 13 Mar 2027 (EUR 150, valid indefinitely, unlimited retakes); later 2027 dates are not announced yet — backstop: certificate in hand by 15 Jan 2028."]]
  },
  courses: {
    powerprep: [["OPTIONAL: GRE is parked until the 15 Jan decision. If you add it", "OPTIONAL: only for the KIT gate (free diagnostic in July 2027). If you add it"]],
    gregmat: [["OPTIONAL (GRE parked until 15 Jan).", "OPTIONAL (only if the July 2027 KIT gate is a GO)."]]
  }
};
// The v7 seed values of the applications that stay in the tracker (deadline + notes), so a date or note
// you edited yourself is never overwritten — only values that still equal the old seed are refreshed.
const V7_APP_SEED = {"app-daad":{"deadline":"2026-10-15","notes":"OPTIONAL — skip by default. 15 Oct is the plan's working date, not confirmed: select India in the DAAD portal and apply only if the real deadline fits and you want to spend the week on it. Needs a CV (≤3 pages), a 1–3-page letter, 1 professor LOR, transcripts and English proof."},"app-tub":{"deadline":"2027-08-31","notes":"CORE. Open admission; no GRE; credit match: 36 CP CS foundations (12 theory, 12 computer engineering, 12 methodological) + 18 CP maths + ≥30 CP more CS; IELTS 6.5; suitability form; APS + uni-assist VPD. Window ~1 Jun–31 Aug (2026 pattern). Your theory credit hangs on Algorithms (DAA) counting as theory."},"app-tud":{"deadline":"2027-07-15","notes":"CORE. Direct via TUCaN; paper documents must ARRIVE by 15 Jul (window 1 Jun–15 Jul). ≥60 CP core match; IELTS 7.0 / C1; a 90-minute on-campus exam in the first week of September unless GRE V155/Q165/AWA3.5 — plan the trip and visa timing."},"app-dortmund":{"deadline":"2027-05-15","notes":"CORE, safe. Not admission-restricted; grade ≥2.7; ≥44 CP maths/CS/statistics (≥8 CP algorithms & data structures, ≥16 CP maths); any B2 English proof; no German needed. The pages give 15 May, 15 Jun (2026/27 extension) and 15 Jul — 15 May is the cautious date; verify. NRW tuition is free today (fees discussed, nothing found as law)."},"app-fub":{"deadline":"2027-05-31","notes":"CORE. English-taught, 4 semesters, free. ≥20 LP maths (≥5 linear algebra/calculus, ≥5 probability/statistics), ≥10 CS (≥5 algorithms, ≥5 a programming language). C1 English is waived for English-instruction degrees (get the Bennett letter) — APS and the visa still need IELTS. VPD via uni-assist."},"app-passau":{"deadline":"2027-05-31","notes":"PRE-CHECK FIRST: it needs ≥35 ECTS maths and you have ~24 (~30 with Statistical ML). Email Passau whether statistics/ML/algorithms count as maths; skip if not. Otherwise: grade ≤2.7 or top 70%, IELTS 5.5, uni-assist 1 Apr–31 May, no tuition, A1 German by the end of year 1. Small town."},"app-goe":{"deadline":"2027-04-15","notes":"BACKUP. C1 English (IELTS 6.5) or a ≥2-year degree taught only in English; a ~60-minute aptitude test for all international applicants; certificates must be ≤2 years old. Small city, modest job market."},"app-hpi":{"deadline":"2027-06-01","notes":"STRETCH (admission-restricted). No tuition, GRE not required, IELTS 6.0, deadline ~1 Jun, scholarship deadline ~12 May — third-party info only; email studinfo@hpi.de with your credit list before applying."},"app-tuhh":{"deadline":"2027-03-01","notes":"STRETCH — conditional. Window 1 Dec–1 Mar and an APS certificate is required, which may not exist by 1 Mar. 'Very good' grades (no number published), IELTS 6.5, MINTFIT test, GRE not considered. Ask your senior whether TUHH accepts proof that the APS application was submitted."}};
const V8_OLD_ITEM_IDS = ["aps-ask", "passau-check", "lor", "bennett-docs", "aps-docs", "audit", "internship", "reverify", "ielts-prep", "ielts-book", "ielts-sit", "a1-done", "a2-start", "sem7-marks", "gre-decision", "dmat-sit", "aps-cert", "vpd", "grad-docs", "b1-book", "blocked", "b1-done", "tud-exam", "arrival"];

function migrateToSept2028(saved, fresh) {
  saved.archive = saved.archive || {};
  const prev = saved.archive.preV8 = saved.archive.preV8 || {};
  prev.archivedOn = todayISO();

  // Roadmap ticks: Phases 0-1 keep their positions; Phases 2-6 are new, so older ticks are archived.
  prev.roadmapDone = saved.roadmapDone || {};
  saved.roadmapDone = Object.fromEntries(Object.entries(prev.roadmapDone).filter(([k]) => k.startsWith("0-") || k.startsWith("1-")));

  // Deadline tracker: the old items were re-dated or re-worded, so their done-flags are archived too.
  if (saved.deadlines && saved.deadlines.done) {
    prev.deadlinesDone = saved.deadlines.done;
    saved.deadlines.done = Object.fromEntries(Object.entries(saved.deadlines.done).filter(([k]) => !V8_OLD_ITEM_IDS.includes(k)));
  }

  applyTextPatches(saved, V8_TEXT_PATCHES);

  // Applications: refresh only untouched seeds; DAAD closes; TUHH leaves if untouched; new rows are added.
  saved.applications = saved.applications || [];
  saved.applications.forEach(a => {
    const o = V7_APP_SEED[a.id], fa = fresh.applications.find(x => x.id === a.id);
    if (!o || !fa) return;
    if (a.deadline === o.deadline) a.deadline = fa.deadline;
    if (a.notes === o.notes) a.notes = fa.notes;
    if (a.id === "app-daad" && a.status === "planned") a.status = fa.status;
  });
  const untouched = a => a.status === "planned" && !a.dateApplied;
  prev.droppedApplications = saved.applications.filter(a => a.id === "app-tuhh" && untouched(a));
  saved.applications = saved.applications.filter(a => !(a.id === "app-tuhh" && untouched(a)));
  fresh.applications.forEach(fa => { if (!saved.applications.find(a => a.id === fa.id)) saved.applications.push(fa); });

  // Resource library + project names that still carry the old wording.
  const faq = (saved.courses || []).find(c => c.id === "dmat-faq");
  if (faq && faq.name === "dMAT India FAQ (check weekly for the Q1 2027 date)") faq.name = "dMAT India FAQ (sittings 16 Jan and 13 Mar 2027; check d-mat.de each quarter)";
  const dossier = (saved.projects || []).find(p => p.id === "proj-dossier");
  if (dossier && dossier.name === "Germany application dossier (Winter 2027/28)") dossier.name = "Germany application dossier (Winter 2028/29)";
}

function saveState() {
  STATE.meta.lastUpdated = todayISO();
  checkLevelUp();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
}
function checkLevelUp() {
  const { level, title } = levelInfo();
  const known = STATE.meta.lastKnownLevel || 1;
  if (level > known) {
    STATE.meta.lastKnownLevel = level;
    STATE.achievements.unshift({ id: uid("a"), date: todayISO(), title: `Level ${level}: ${title}`, description: "Earned through logged activity — tasks completed, milestones passed, days shown up." });
    setTimeout(() => toast(`🚀 Level up → ${level}: ${title}`, true), 50);
  }
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function uid(prefix) {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

function daysBetween(a, b) {
  const A = new Date(a + "T00:00:00");
  const B = new Date(b + "T00:00:00");
  return Math.round((B - A) / 86400000);
}

// Calendar date for a plan day (Day 1 = startDate).
function planDayDate(dayNum) {
  const d = new Date(STATE.meta.startDate + "T00:00:00");
  d.setDate(d.getDate() + dayNum - 1);
  return d;
}
function fmtPlanDay(dayNum) {
  return planDayDate(dayNum).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

function currentPlanDay() {
  const d = daysBetween(STATE.meta.startDate, todayISO()) + 1;
  return d < 1 ? 1 : d;
}

function fmtDate(iso) {
  if (!iso) return "–";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

/* ---------------------------- Toast ---------------------------- */
let toastTimer = null;
function toast(msg, celebrate) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.toggle("celebrate", !!celebrate);
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), celebrate ? 3200 : 2200);
}

/* ---------------------------- Modal ---------------------------- */
function openModal(innerHtml) {
  document.getElementById("modalContent").innerHTML = innerHtml;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
  document.getElementById("modalContent").innerHTML = "";
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
});

/* ---------------------------- Badges / small helpers (shared) ---------------------------- */
function statusBadge(status) {
  const map = {
    "applied": ["badge-neutral", "fa-paper-plane"],
    "interview": ["badge-warning", "fa-comments"],
    "offer": ["badge-good", "fa-circle-check"],
    "rejected": ["badge-critical", "fa-circle-xmark"],
    "ghosted": ["badge-serious", "fa-ghost"],
    "not-started": ["badge-neutral", "fa-circle"],
    "in-progress": ["badge-warning", "fa-spinner"],
    "planned": ["badge-neutral", "fa-circle-dot"],
    "done": ["badge-good", "fa-circle-check"],
    "completed": ["badge-good", "fa-circle-check"],
    "pending": ["badge-neutral", "fa-hourglass-half"],
    "passed": ["badge-good", "fa-circle-check"],
    "failed": ["badge-critical", "fa-circle-xmark"],
    "scheduled": ["badge-warning", "fa-calendar"]
  };
  const [cls, icon] = map[status] || ["badge-neutral", "fa-circle"];
  const label = status.replace(/-/g, " ");
  return `<span class="badge ${cls}"><i class="fa-solid ${icon}"></i>${label}</span>`;
}

function levelColor(level) {
  // maps a 0-6 skill level to a step on the sequential blue ramp
  const steps = ["--seq-150","--seq-250","--seq-300","--seq-400","--seq-450","--seq-550","--seq-650"];
  const idx = Math.max(0, Math.min(6, Math.round(level)));
  return `var(${steps[idx]})`;
}

function escapeHtml(str) {
  if (str == null) return "";
  return String(str).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

/* ============================================================
   NAVIGATION
   ============================================================ */
const VIEW_TITLES = {
  dashboard: ["Dashboard", "Your career operating system, at a glance"],
  deadlines: ["Deadlines", "Every date that can cost you an admission — hard cutoffs, critical path, re-checks"],
  mastersheet: ["Master Sheet", "Everything on one page — weeks, milestones, and the skill matrix"],
  roadmap: ["Roadmap", "7 phases to arrival (Sept 2028) — gate by gate"],
  timetable: ["Timetable & Calendar", "The daily template + a study-day log"],
  skills: ["Skill Trackers", "Exams · German · CS foundations · Career — evidence-based, 0-6 scale"],
  progress: ["Progress & Charts", "Skill growth, study hours, pace to arrival"],
  projects: ["Projects", "Portfolio pieces in progress"],
  courses: ["Courses & Resources", "The verified free-resource library"],
  applications: ["Applications", "Universities, scholarships & Werkstudent pipeline"],
  interviews: ["Interviews", "Rounds, prep notes, outcomes"],
  competitions: ["Competitions", "Kaggle, hackathons, and the rest"],
  studylog: ["Study & Exercise Log", "Daily hours by category + streaks"],
  nptel: ["NPTEL Exam Tracker", "GenAI 16 Oct · Innovation 25 Oct — coverage, mocks, weak spots, daily plan"],
  planner: ["Day-by-Day Plan", "20 Oct – 31 Dec · every block planned for you"],
  milestones: ["Milestones", "Go/No-Go gates G0–G5 + arrival"],
  reviews: ["Weekly / Monthly Review", "What got done, what didn't, why"],
  notes: ["Notes", "Freeform, tagged"],
  resume: ["Resume & Portfolio", "Only claim what you can demonstrate at 3+"],
  achievements: ["Achievements", "The log of real, verified wins"],
  settings: ["Settings & Backup", "Theme, data export/import, reset"]
};

function goToView(name) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const target = document.getElementById("view-" + name);
  if (!target) return;
  target.classList.add("active");
  const navBtn = document.querySelector(`.nav-item[data-view="${name}"]`);
  if (navBtn) navBtn.classList.add("active");
  const [title, sub] = VIEW_TITLES[name] || [name, ""];
  document.getElementById("viewTitle").textContent = title;
  document.getElementById("viewSub").innerHTML = sub + ` &nbsp;·&nbsp; Day <b>${currentPlanDay()}</b> of ${TOTAL_PLAN_DAYS}`;
  renderView(name);
  renderStakesBanner();
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarScrim").classList.remove("show");
  window.scrollTo(0, 0);
}

const RENDERERS = {
  dashboard: renderDashboard,
  deadlines: renderDeadlines,    // deadlines.js
  mastersheet: renderMasterSheet,
  roadmap: renderRoadmap,
  timetable: renderTimetable,
  skills: renderSkills,          // trackers.js
  progress: renderProgress,      // charts.js
  projects: renderProjects,      // trackers.js
  courses: renderCourses,        // trackers.js
  applications: renderApplications, // trackers.js
  interviews: renderInterviews,  // trackers.js
  competitions: renderCompetitions, // trackers.js
  studylog: renderStudyLog,      // trackers.js
  nptel: renderNptel,            // nptel.js
  planner: renderPlanner,        // planner.js
  milestones: renderMilestones,
  reviews: renderReviews,        // trackers.js
  notes: renderNotes,
  resume: renderResume,
  achievements: renderAchievements,
  settings: renderSettings
};

function renderView(name) {
  const fn = RENDERERS[name];
  if (fn) fn();
}

function refreshAll() {
  saveState();
  const active = document.querySelector(".view.active");
  if (active) {
    const name = active.id.replace("view-", "");
    renderView(name);
  }
}

/* ============================================================
   GAMIFICATION — XP / Levels / Badges
   (computed from real tracked activity, never a fake number —
   if this reads as inflated, it's because the underlying data is)
   ============================================================ */
const LEVEL_TITLES = [
  "Diagnostic Survivor", "Pattern Recognizer", "Habit Breaker", "Momentum Builder",
  "Problem Solver", "Shipped Something Real", "Interview Sharp", "Bottleneck Killer",
  "Offer Threat", "Groundtruth"
];
const LEVEL_THRESHOLDS = [0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700];

function totalXP() {
  STATE.pomodoroLog = STATE.pomodoroLog || [];
  STATE.dailyPlanDone = STATE.dailyPlanDone || {};
  const tasksDone = Object.values(STATE.roadmapDone || {}).filter(Boolean).length;
  const milestonesPassed = STATE.milestones.filter(m => m.status === "passed").length;
  const studyDays = STATE.studyLog.length;
  const projectMilestones = STATE.projects.reduce((a, p) => a + (p.milestones || []).filter(m => m.done).length, 0);
  const exerciseDays = STATE.exerciseLog.filter(e => e.done).length;
  const pomodoroSessions = STATE.pomodoroLog.reduce((a, l) => a + l.count, 0);
  const dailySlotsDone = Object.values(STATE.dailyPlanDone).filter(Boolean).length;
  return tasksDone * 10 + milestonesPassed * 50 + studyDays * 5 + projectMilestones * 15 + exerciseDays * 3 + pomodoroSessions * 8 + dailySlotsDone * 4;
}
function levelInfo() {
  const xp = totalXP();
  let level = 1;
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) { level = i + 1; break; }
  }
  const idx = level - 1;
  const floor = LEVEL_THRESHOLDS[idx];
  const next = LEVEL_THRESHOLDS[idx + 1] ?? (floor + 600);
  const pct = Math.min(100, Math.round(((xp - floor) / (next - floor)) * 100));
  return { xp, level, title: LEVEL_TITLES[idx] || "Groundtruth", floor, next, pct };
}

/* ============================================================
   STAKES BANNER (persistent, every view)
   ============================================================ */
function renderStakesBanner() {
  const el = document.getElementById("stakesBanner");
  if (!el) return;
  const day = currentPlanDay();
  const nextGate = STATE.milestones.find(m => m.status !== "passed" && m.status !== "failed") || STATE.milestones[STATE.milestones.length - 1];
  const daysToGate = nextGate ? nextGate.dueDay - day : null;
  const weakest = [...STATE.skills].sort((a, b) => (a.level - a.target) - (b.level - b.target))[0];
  const cw = findCurrentWeek();
  const weekTasksTotal = cw ? cw.week.tasks.length : 0;
  const weekTasksDone = cw ? cw.week.tasks.filter((_, tIdx) => {
    const pIdx = STATE.roadmap.indexOf(cw.phase);
    const wIdx = cw.phase.weeks.indexOf(cw.week);
    return (STATE.roadmapDone || {})[`${pIdx}-${wIdx}-${tIdx}`];
  }).length : 0;
  const onTrack = weekTasksTotal > 0 && weekTasksDone === weekTasksTotal;

  // Strategy text style has changed over time (short phrase vs. full
  // sentence) — take just the first clause of `primary` so this banner
  // can't break again if the wording style shifts once more.
  const primaryHeadline = STATE.strategy.primary.split(/[—.]/)[0].trim();

  el.className = "stakes-banner" + (onTrack ? " on-track" : "");
  el.innerHTML = `
    <i class="fa-solid ${onTrack ? "fa-fire" : "fa-triangle-exclamation"} sb-icon"></i>
    <div>
      <b>TARGET: ${escapeHtml(primaryHeadline)}</b> — on campus by Oct 2028.
      <span class="sb-sub">&nbsp;Day ${day}/${TOTAL_PLAN_DAYS} ${daysToGate != null ? `· ${daysToGate <= 0 ? "GATE DUE NOW" : daysToGate + " days to " + nextGate.title} ` : ""}${dlBannerText() ? `· <b>${dlBannerText()}</b> ` : ""}· weakest right now: ${escapeHtml(weakest.name)} (${weakest.level}/6, needs ${weakest.target}/6)${onTrack ? " · this week's tasks: done" : ""}</span>
    </div>
  `;
}

/* ============================================================
   FLOATING FOCUS TIMER (Pomodoro-style)
   Two work presets (Quick 25 for the interruptible work window,
   Deep 50 for the evening deep-work blocks) since one fixed length
   didn't fit both kinds of time in the real schedule. Auto long-break
   every 4th session, audio + browser notification on completion so
   it's noticeable even if the tab isn't focused, and a hint pulled
   from today's actual day-by-day plan instead of a generic label.
   ============================================================ */
const TIMER_DURATIONS = { quick: 25 * 60, deep: 50 * 60, break: 5 * 60, longBreak: 15 * 60 };
const WORK_TYPES = ["quick", "deep"];
let timer = { type: "quick", remaining: TIMER_DURATIONS.quick, running: false, intervalId: null };
let notifyPermissionAsked = false;

function fmtClock(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function todayPomodoroCount() {
  const t = todayISO();
  const entry = (STATE.pomodoroLog || []).find(l => l.date === t);
  return entry ? entry.count : 0;
}
function logPomodoroSession() {
  const t = todayISO();
  STATE.pomodoroLog = STATE.pomodoroLog || [];
  const entry = STATE.pomodoroLog.find(l => l.date === t);
  if (entry) entry.count++;
  else STATE.pomodoroLog.push({ date: t, count: 1 });
  saveState();
  return todayPomodoroCount();
}
/* The only path that adds study hours automatically — tied to a real
   completed, timed session, not a typed-in number. This exists because
   free-form hour entry is too easy to log wrong or inflate by accident. */
function addStudyMinutes(category, minutes) {
  const t = todayISO();
  let entry = STATE.studyLog.find(l => l.date === t);
  if (!entry) {
    entry = { date: t, hours: {}, total: 0 };
    STATE.studyLog.unshift(entry);
    STATE.studyLog.sort((a, b) => b.date.localeCompare(a.date));
  }
  const added = Math.round((minutes / 60) * 100) / 100;
  entry.hours[category] = Math.round(((entry.hours[category] || 0) + added) * 100) / 100;
  entry.total = Math.round(Object.values(entry.hours).reduce((a, v) => a + v, 0) * 100) / 100;
  saveState();
}

/* Sound + system notification — a silent toast is easy to miss,
   especially mid-focus or if the tab isn't in front. */
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.18, 0.36].forEach((delay, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = i === 2 ? 880 : 660;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.15);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.16);
    });
  } catch (e) { /* Web Audio unavailable — silent no-op, toast still fires */ }
}
function notifyCompletion(title, body) {
  playBeep();
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body, icon: "" });
  } else if (Notification.permission !== "denied" && !notifyPermissionAsked) {
    notifyPermissionAsked = true;
    Notification.requestPermission().then(p => { if (p === "granted") new Notification(title, { body }); });
  }
}

function todayHintFor(type) {
  const plan = findDayPlan(currentPlanDay());
  if (!plan) return "";
  const p = plan.plan;
  if (type === "quick") return p.daytime && p.daytime !== "—" ? `Today's work-window plan: ${p.daytime}` : "";
  if (type === "deep") {
    const parts = [p.deep1, p.deep2, p.deep3].filter(x => x && x !== "—");
    return parts.length ? `Today's deep work: ${parts.join(" · ")}` : "";
  }
  return "";
}
function onCategoryChange() {
  STATE.settings.lastTimerCategory = document.getElementById("ftCategory").value;
  saveState();
}
function updateTimerUI() {
  const total = TIMER_DURATIONS[timer.type];
  const pctElapsed = Math.round(((total - timer.remaining) / total) * 100);
  document.getElementById("ftRing").style.setProperty("--pct", pctElapsed);
  document.getElementById("ftTimeCollapsed").textContent = fmtClock(timer.remaining);
  document.getElementById("ftLabelCollapsed").textContent = timer.running ? (WORK_TYPES.includes(timer.type) ? "Focusing…" : "On break…") : "Focus timer";
  document.getElementById("ftBigTime").textContent = fmtClock(timer.remaining);
  document.getElementById("ftStartPause").innerHTML = timer.running ? '<i class="fa-solid fa-pause"></i> Pause' : '<i class="fa-solid fa-play"></i> Start';
  const n = todayPomodoroCount();
  document.getElementById("ftSessions").textContent = `${n} focus session${n === 1 ? "" : "s"} today${n > 0 && n % 4 === 0 ? " — long break earned" : ""}`;
  document.getElementById("ftHint").textContent = todayHintFor(timer.type);
}
function toggleTimerExpanded() {
  const el = document.getElementById("focusTimer");
  const expanding = !el.classList.contains("expanded");
  el.classList.toggle("expanded");
  document.getElementById("ftClose").style.display = expanding ? "block" : "none";
  updateTimerUI();
}
function collapseTimer(e) {
  e.stopPropagation();
  document.getElementById("focusTimer").classList.remove("expanded");
  document.getElementById("ftClose").style.display = "none";
}
function setTimerDuration(type) {
  if (timer.running) return;
  timer.type = type;
  timer.remaining = TIMER_DURATIONS[type];
  document.getElementById("ftDurQuick").classList.toggle("active", type === "quick");
  document.getElementById("ftDurDeep").classList.toggle("active", type === "deep");
  document.getElementById("ftDurBreak").classList.toggle("active", type === "break" || type === "longBreak");
  document.getElementById("ftCategoryField").style.display = WORK_TYPES.includes(type) ? "flex" : "none";
  updateTimerUI();
}
// Suggests a sensible default the moment the widget is opened, based on
// the real timetable block the current clock time falls in.
// The deep-work span now runs 19:30 through 00:15, crossing midnight — a
// naive upper-bound extension (e.g. "h < 24.25") would never fire, because
// Date().getHours() resets to 0 after midnight rather than continuing past
// 23.99. Needs an explicit OR for the post-midnight slice instead.
function suggestTimerDefault() {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  if (h >= 19.5 || h < 0.25) return "deep";     // 19:30-00:15, spans midnight — Deep Work 1/2/3
  if (h >= 9.5 && h < 18) return "quick";       // interruptible work window
  return "quick";
}
function startPauseTimer(e) {
  e.stopPropagation();
  if (timer.running) {
    clearInterval(timer.intervalId);
    timer.running = false;
  } else {
    timer.running = true;
    timer.intervalId = setInterval(() => {
      timer.remaining--;
      if (timer.remaining <= 0) {
        clearInterval(timer.intervalId);
        timer.running = false;
        if (WORK_TYPES.includes(timer.type)) {
          const count = logPomodoroSession();
          const category = document.getElementById("ftCategory").value;
          addStudyMinutes(category, TIMER_DURATIONS[timer.type] / 60);
          if (document.querySelector(".view.active")?.id === "view-studylog") renderStudyLog();
          if (document.querySelector(".view.active")?.id === "view-dashboard") renderDashboard();
          const mins = Math.round(TIMER_DURATIONS[timer.type] / 60);
          const isLongBreak = count % 4 === 0;
          notifyCompletion("Focus session done", `${mins}min logged to ${category}. ${isLongBreak ? "Long break earned." : "Short break."}`);
          toast(`${mins}min logged to ${category} — real time, not typed in.${isLongBreak ? " Long break earned." : ""}`, isLongBreak);
          setTimerDuration(isLongBreak ? "longBreak" : "break");
        } else {
          notifyCompletion("Break's over", "Back to it.");
          toast("Break's over.");
          setTimerDuration(suggestTimerDefault());
        }
      }
      updateTimerUI();
    }, 1000);
  }
  updateTimerUI();
}
function resetTimer(e) {
  e.stopPropagation();
  clearInterval(timer.intervalId);
  timer.running = false;
  timer.remaining = TIMER_DURATIONS[timer.type];
  updateTimerUI();
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function weakSkills() {
  // Gap-based (v4): a skill is weak when it's 2+ points short of its own target.
  return STATE.skills.filter(s => s.target - s.level >= 2);
}

function findCurrentWeek() {
  const day = currentPlanDay();
  for (const phase of STATE.roadmap) {
    for (const w of phase.weeks) {
      const [start, end] = w.days.split("-").map(n => parseInt(n, 10));
      if (day >= start && day <= end) return { phase, week: w, start, end };
    }
  }
  return null;
}

function findDayPlan(dayNum) {
  for (const phase of STATE.roadmap) {
    for (const w of phase.weeks) {
      if (!w.dailyPlan) continue;
      const found = w.dailyPlan.find(d => d.d === dayNum);
      if (found) return { week: w, plan: found };
    }
  }
  // No explicit day-by-day entry: fall back to the phase's weekly template
  // (indexed by weekday), so every day of the plan has a Today's Plan.
  const phase = STATE.roadmap.find(p => p.range && dayNum >= p.range[0] && dayNum <= p.range[1]);
  if (phase && phase.dayTemplate) {
    const t = phase.dayTemplate[planDayDate(dayNum).getDay()];
    if (t) {
      const week = phase.weeks.find(w => {
        const [s, e] = w.days.split("-").map(n => parseInt(n, 10));
        return dayNum >= s && dayNum <= e;
      }) || phase.weeks[0];
      return { week, plan: { d: dayNum, ...t } };
    }
  }
  return null;
}
function toggleDailyPlanSlot(day, slot) {
  STATE.dailyPlanDone = STATE.dailyPlanDone || {};
  const key = `${day}-${slot}`;
  STATE.dailyPlanDone[key] = !STATE.dailyPlanDone[key];
  saveState();
  // Same state feeds the Dashboard card and the Roadmap checklist — refresh
  // whichever one is actually on screen right now.
  const activeId = document.querySelector(".view.active")?.id;
  if (activeId === "view-dashboard") renderDashboard();
  else if (activeId === "view-roadmap") renderRoadmap();
}

function studyStreak() {
  const days = new Set(STATE.studyLog.map(l => l.date));
  let streak = 0;
  let cursor = new Date(todayISO() + "T00:00:00");
  while (true) {
    const iso = cursor.toISOString().slice(0, 10);
    if (days.has(iso)) { streak++; cursor.setDate(cursor.getDate() - 1); }
    else break;
  }
  return streak;
}

const PLAN_SLOTS = [
  { key: "morning", label: "Morning (8:30-9:30)", icon: "fa-feather", color: "var(--series-4)" },
  { key: "daytime", label: "Day block (9:30-18:00)", icon: "fa-shuffle", color: "var(--series-2)" },
  { key: "deep1", label: "Deep work 1 (19:30-21:30)", icon: "fa-bolt", color: "var(--series-1)" },
  { key: "deep2", label: "Deep work 2 (21:45-23:15)", icon: "fa-bolt", color: "var(--series-1)" },
  { key: "deep3", label: "Light block (23:30-00:15)", icon: "fa-layer-group", color: "var(--series-4)" },
  { key: "night", label: "Night (00:15-00:30)", icon: "fa-moon", color: "var(--series-7)" }
];
function renderTodayPlanCard(day, plan) {
  STATE.dailyPlanDone = STATE.dailyPlanDone || {};
  const isBufferDay = plan.daytime.includes("CATCH-UP") || plan.daytime.includes("BUFFER");
  const doneCount = PLAN_SLOTS.filter(s => plan[s.key] !== "—" && STATE.dailyPlanDone[`${day}-${s.key}`]).length;
  const activeSlots = PLAN_SLOTS.filter(s => plan[s.key] && plan[s.key] !== "—");
  return `
    <div class="card mb-16" style="border-color:var(--series-1);">
      <div class="card-title-row">
        <h3><i class="fa-solid fa-calendar-day"></i>&nbsp; Today's plan — Day ${day} · ${fmtPlanDay(day)}${isBufferDay ? " (buffer day)" : ""}</h3>
        <span class="muted">${doneCount}/${activeSlots.length} done</span>
      </div>
      ${activeSlots.map(s => {
        const key = `${day}-${s.key}`;
        const checked = !!STATE.dailyPlanDone[key];
        return `
        <label class="task-row ${checked ? "done" : ""}" style="align-items:flex-start; cursor:pointer;">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleDailyPlanSlot(${day}, '${s.key}')" style="margin-top:4px;" />
          <span>
            <span class="badge" style="background:color-mix(in srgb, ${s.color} 18%, transparent); color:${s.color}; margin-right:6px;"><i class="fa-solid ${s.icon}"></i>${s.label}</span>
            <span>${escapeHtml(plan[s.key])}</span>
          </span>
        </label>`;
      }).join("")}
    </div>
  `;
}
// Shared by the Roadmap's day-by-day view and the Dashboard's Today's Plan
// card — same PLAN_SLOTS, same STATE.dailyPlanDone keys, so checking a box
// in either place is the same action, not two separate trackers to keep in sync.
function renderDayChecklist(dp, currentDay, firstRenderThisSession) {
  STATE.dailyPlanDone = STATE.dailyPlanDone || {};
  const isToday = dp.d === currentDay;
  const isBuffer = (dp.daytime || "").includes("CATCH-UP") || (dp.daytime || "").includes("BUFFER");
  const activeSlots = PLAN_SLOTS.filter(s => dp[s.key] && dp[s.key] !== "—");
  const doneCount = activeSlots.filter(s => STATE.dailyPlanDone[`${dp.d}-${s.key}`]).length;
  const bodyId = `dayplan-${dp.d}`;
  if (firstRenderThisSession && isToday && roadmapOpenIds) roadmapOpenIds.add(bodyId);
  const isOpen = roadmapOpenIds && roadmapOpenIds.has(bodyId);
  return `
    <div class="week-block" style="margin-bottom:6px; ${isToday ? "border-color:var(--series-1);" : ""}">
      <div class="week-header" onclick="toggleWeekOpen('${bodyId}')" style="padding:9px 12px;">
        <div class="flex gap-8">
          <span class="wtitle" style="font-size:12.5px;">Day ${dp.d} · ${fmtPlanDay(dp.d)}${isBuffer ? " · buffer" : ""}</span>
          ${isToday ? '<span class="badge badge-good">today</span>' : ""}
        </div>
        <div class="flex gap-10">
          <span class="wdays">${doneCount}/${activeSlots.length}</span>
          <i class="fa-solid fa-chevron-down" style="font-size:11px;"></i>
        </div>
      </div>
      <div class="week-body ${isOpen ? "open" : ""}" id="${bodyId}" style="padding:4px 12px 10px;">
        ${activeSlots.map(s => {
          const key = `${dp.d}-${s.key}`;
          const checked = !!STATE.dailyPlanDone[key];
          return `<label class="task-row ${checked ? "done" : ""}" style="align-items:flex-start; cursor:pointer;">
            <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleDailyPlanSlot(${dp.d}, '${s.key}')" style="margin-top:4px;" />
            <span style="font-size:12.5px;"><b style="color:${s.color};">${s.label.split(" (")[0]}:</b> ${escapeHtml(dp[s.key])}</span>
          </label>`;
        }).join("")}
      </div>
    </div>
  `;
}
function renderDashboard() {
  const day = currentPlanDay();
  const pct = Math.min(100, Math.round((day / TOTAL_PLAN_DAYS) * 100));
  const cw = findCurrentWeek();
  const avgSkill = (STATE.skills.reduce((a, s) => a + s.level, 0) / STATE.skills.length).toFixed(1);
  const examHours = STATE.studyLog.reduce((a, l) => a + (l.hours.exams || 0), 0);
  const weak = weakSkills().sort((a, b) => a.level - b.level).slice(0, 3);
  const streak = studyStreak();
  const upcomingMilestone = STATE.milestones.find(m => m.status !== "passed" && m.status !== "failed" && m.dueDay >= day) || STATE.milestones[STATE.milestones.length - 1];

  const li = levelInfo();
  const loggedToday = STATE.studyLog.some(l => l.date === todayISO());
  const todayPlan = findDayPlan(day);

  const el = document.getElementById("view-dashboard");
  el.innerHTML = `
    ${todayPlan ? renderTodayPlanCard(day, todayPlan.plan) : ""}
    ${dlDashboardCard()}
    ${!loggedToday ? `
    <div class="card nudge-card mb-16">
      <div class="flex-between">
        <div>
          <b style="font-size:13.5px;">Nothing logged today yet.</b>
          <p style="font-size:12.5px; margin-top:2px;">Streak is at ${streak}. A zero today breaks it — that's the whole mechanic, no exceptions for "basically did stuff."</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="goToView('studylog')">Log now</button>
      </div>
    </div>` : ""}

    <div class="card level-card mb-16">
      <div class="level-badge">${li.level}</div>
      <div class="level-info">
        <div class="title">Level ${li.level}: ${escapeHtml(li.title)}</div>
        <div class="xp">${li.xp} XP ${li.next ? `· ${li.next - li.xp} to next level` : ""}</div>
        <div class="xp-bar"><span style="width:${li.pct}%"></span></div>
        ${STATE.achievements.length ? `<div class="badge-row">${STATE.achievements.slice(0, 4).map(a => `<span class="earned-badge"><i class="fa-solid fa-medal"></i>${escapeHtml(a.title)}</span>`).join("")}</div>` : ""}
      </div>
    </div>

    <div class="grid grid-4 mb-16">
      <div class="card stat-tile">
        <div class="value">${day} <small style="font-size:14px;color:var(--text-muted)">/ ${TOTAL_PLAN_DAYS}</small></div>
        <div class="label">Day of plan</div>
        <div class="meter mt-16"><span style="width:${pct}%"></span></div>
      </div>
      <div class="card stat-tile">
        <div class="value">${avgSkill}<small style="font-size:14px;color:var(--text-muted)">/6</small></div>
        <div class="label">Average skill level</div>
        <div class="delta flat"><i class="fa-solid fa-arrow-right"></i> across ${STATE.skills.length} tracked domains</div>
      </div>
      <div class="card stat-tile">
        <div class="value">${streak}</div>
        <div class="label">Day study streak</div>
        <div class="delta ${streak > 0 ? "good" : "flat"}"><i class="fa-solid fa-fire"></i> ${streak > 0 ? "keep it going" : "log today to start one"}</div>
      </div>
      <div class="card stat-tile">
        <div class="value">${Math.round(examHours * 10) / 10}h</div>
        <div class="label">Exam-prep hours logged</div>
        <div class="delta flat"><i class="fa-solid fa-pen-to-square"></i> GRE · IELTS · dMAT</div>
      </div>
    </div>

    <div class="grid grid-3 mb-16">
      <div class="card" style="grid-column: span 2;">
        <div class="card-title-row"><h3><i class="fa-solid fa-route"></i>&nbsp; This week</h3></div>
        ${cw ? `
          <div class="muted mb-16">${cw.phase.phase}</div>
          <h4 style="font-size:14.5px;">${cw.week.title}</h4>
          <ul style="margin:8px 0 0 18px; padding:0; font-size:13px; color:var(--text-secondary);">
            ${cw.week.tasks.slice(0, 4).map(t => `<li style="margin-bottom:6px;">${escapeHtml(t)}</li>`).join("")}
          </ul>
          <button class="btn btn-sm mt-16" onclick="goToView('roadmap')">Open full roadmap <i class="fa-solid fa-arrow-right"></i></button>
        ` : `<div class="empty-state"><i class="fa-solid fa-flag-checkered"></i>Plan window complete — check Milestones for what's next.</div>`}
      </div>
      <div class="card">
        <div class="card-title-row"><h3><i class="fa-solid fa-flag-checkered"></i>&nbsp; Next gate</h3></div>
        ${upcomingMilestone ? `
          <h4 style="font-size:14.5px;">${escapeHtml(upcomingMilestone.title)}</h4>
          <p style="font-size:12.5px;">Due Day ${upcomingMilestone.dueDay}</p>
          ${statusBadge(upcomingMilestone.status)}
          <p style="font-size:12px; margin-top:10px;">${escapeHtml(upcomingMilestone.criteria)}</p>
        ` : `<div class="empty-state">No milestones set.</div>`}
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card-title-row"><h3><i class="fa-solid fa-triangle-exclamation"></i>&nbsp; Weakness detection</h3></div>
        ${weak.length ? weak.map(s => `
          <div class="flex-between" style="padding:8px 0; border-bottom:1px solid var(--gridline);">
            <div>
              <div style="font-size:13px; font-weight:600;">${escapeHtml(s.name)}</div>
              <div class="muted">${s.level}/6 — target ${s.target}</div>
            </div>
            <span class="badge badge-critical"><i class="fa-solid fa-arrow-trend-down"></i>needs work</span>
          </div>
        `).join("") : `<div class="empty-state"><i class="fa-solid fa-thumbs-up"></i>No domain is critically behind right now.</div>`}
        <button class="btn btn-sm mt-16" onclick="goToView('skills')">Open skill trackers <i class="fa-solid fa-arrow-right"></i></button>
      </div>
      <div class="card">
        <div class="card-title-row"><h3><i class="fa-solid fa-compass"></i>&nbsp; Strategy reference</h3></div>
        <p style="font-size:12.5px;"><b>Primary:</b> ${escapeHtml(STATE.strategy.primary)}</p>
        <p style="font-size:12.5px;"><b>Secondary:</b> ${escapeHtml(STATE.strategy.secondary)}</p>
        <p style="font-size:12.5px;"><b>Aggressive parallel:</b> ${escapeHtml(STATE.strategy.aggressiveParallel)}</p>
        <p style="font-size:12.5px;"><b>Option:</b> ${escapeHtml(STATE.strategy.option)}</p>
        <p style="font-size:11.5px; margin-top:10px;">${escapeHtml(STATE.strategy.notes)}</p>
      </div>
    </div>
  `;
}

/* ============================================================
   90-DAY MASTER SHEET
   (the digital replacement for a printable master sheet — one
   consolidated view of weeks, milestones, and the skill matrix.
   A native browser print (Ctrl/Cmd+P) works fine on this page if
   a physical copy is ever wanted, no dedicated print stylesheet.)
   ============================================================ */
function renderMasterSheet() {
  const day = currentPlanDay();
  const el = document.getElementById("view-mastersheet");

  let weekRows = "";
  STATE.roadmap.forEach((phase, pIdx) => {
    phase.weeks.forEach((w, wIdx) => {
      const [start, end] = w.days.split("-").map(n => parseInt(n, 10));
      const total = w.tasks.length;
      const done = w.tasks.filter((_, tIdx) => (STATE.roadmapDone || {})[`${pIdx}-${wIdx}-${tIdx}`]).length;
      const state = done === total && total > 0 ? "done" : (day >= start && day <= end) ? "in-progress" : (day > end) ? "overdue" : "not-started";
      const badge = state === "done" ? statusBadge("completed") : state === "in-progress" ? statusBadge("in-progress") : state === "overdue" ? statusBadge("failed") : statusBadge("pending");
      weekRows += `
        <tr>
          <td class="muted">${phase.phase.split("—")[0].trim()}</td>
          <td><b>${escapeHtml(w.title)}</b></td>
          <td>${w.days} <span class="muted">(${fmtPlanDay(start)}–${fmtPlanDay(end)})</span></td>
          <td>${done}/${total}</td>
          <td>${badge}</td>
        </tr>`;
    });
  });

  const milestoneRows = STATE.milestones.map(m => `
    <tr>
      <td><b>${escapeHtml(m.title)}</b></td>
      <td>${m.dueDay}</td>
      <td>${statusBadge(m.status)}</td>
      <td class="muted" style="font-size:12px;">${escapeHtml(m.criteria)}</td>
    </tr>`).join("");

  const skillRows = STATE.skills.map(s => `
    <tr>
      <td><b>${escapeHtml(s.name)}</b></td>
      <td class="muted">${escapeHtml(s.category)}</td>
      <td>${s.level}/6</td>
      <td>${s.target}/6</td>
      <td>${s.level >= s.target ? statusBadge("completed") : s.level >= s.target - 1 ? `<span class="badge badge-warning"><i class="fa-solid fa-minus"></i>close</span>` : `<span class="badge badge-critical"><i class="fa-solid fa-arrow-down"></i>behind</span>`}</td>
    </tr>`).join("");

  const weeksTotal = STATE.roadmap.reduce((a, p) => a + p.weeks.length, 0);
  const weeksDone = STATE.roadmap.reduce((a, p) => a + p.weeks.filter((w, wIdx) => {
    const pIdx = STATE.roadmap.indexOf(p);
    return w.tasks.every((_, tIdx) => (STATE.roadmapDone || {})[`${pIdx}-${wIdx}-${tIdx}`]);
  }).length, 0);

  el.innerHTML = `
    <div class="flex-between mb-16">
      <p class="muted">Day ${day} of ${TOTAL_PLAN_DAYS} · Plan start ${fmtDate(STATE.meta.startDate)} · Generated ${fmtDate(todayISO())}</p>
      <button class="btn btn-sm" onclick="window.print()"><i class="fa-solid fa-print"></i> Print this page</button>
    </div>

    <div class="grid grid-4 mb-16">
      <div class="card stat-tile"><div class="value">${day}/${TOTAL_PLAN_DAYS}</div><div class="label">Day of plan</div></div>
      <div class="card stat-tile"><div class="value">${weeksDone}/${weeksTotal}</div><div class="label">Weeks fully complete</div></div>
      <div class="card stat-tile"><div class="value">${STATE.milestones.filter(m => m.status === "passed").length}/${STATE.milestones.length}</div><div class="label">Gates passed</div></div>
      <div class="card stat-tile"><div class="value">${(STATE.skills.reduce((a, s) => a + s.level, 0) / STATE.skills.length).toFixed(1)}/6</div><div class="label">Average skill level</div></div>
    </div>

    <div class="card mb-16">
      <div class="card-title-row"><h3><i class="fa-solid fa-route"></i>&nbsp; All plan blocks</h3></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Phase</th><th>Week</th><th>Days</th><th>Tasks</th><th>Status</th></tr></thead>
        <tbody>${weekRows}</tbody>
      </table></div>
    </div>

    <div class="card mb-16">
      <div class="card-title-row"><h3><i class="fa-solid fa-flag-checkered"></i>&nbsp; Go/No-Go gates</h3></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Gate</th><th>Due day</th><th>Status</th><th>Criteria</th></tr></thead>
        <tbody>${milestoneRows}</tbody>
      </table></div>
    </div>

    <div class="card">
      <div class="card-title-row"><h3><i class="fa-solid fa-brain"></i>&nbsp; Skill matrix snapshot</h3></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Domain</th><th>Category</th><th>Level</th><th>Target</th><th></th></tr></thead>
        <tbody>${skillRows}</tbody>
      </table></div>
    </div>
  `;
}

/* ============================================================
   ROADMAP
   ============================================================ */
function toggleTask(phaseIdx, weekIdx, taskIdx) {
  const key = `${phaseIdx}-${weekIdx}-${taskIdx}`;
  STATE.roadmapDone = STATE.roadmapDone || {};
  STATE.roadmapDone[key] = !STATE.roadmapDone[key];
  saveState();
  renderRoadmap();
}
// Tracks which week/day sections are manually expanded, independent of
// STATE (this is transient UI state, not saved progress) — so re-rendering
// after a checkbox click doesn't collapse whatever you had open. Seeded
// once per page load with sensible defaults (current week, today), then
// only actual clicks change it.
let roadmapOpenIds = null;
function toggleWeekOpen(id) {
  const el = document.getElementById(id);
  const nowOpen = !el.classList.contains("open");
  el.classList.toggle("open", nowOpen);
  if (!roadmapOpenIds) roadmapOpenIds = new Set();
  if (nowOpen) roadmapOpenIds.add(id); else roadmapOpenIds.delete(id);
}
function renderRoadmap() {
  STATE.roadmapDone = STATE.roadmapDone || {};
  const day = currentPlanDay();
  const firstRenderThisSession = roadmapOpenIds === null;
  if (firstRenderThisSession) roadmapOpenIds = new Set();
  const el = document.getElementById("view-roadmap");
  let html = "";
  STATE.roadmap.forEach((phase, pIdx) => {
    html += `<div class="section-title">${escapeHtml(phase.phase)}</div>`;
    if (phase.dayTemplate) {
      const tplId = `tpl-${pIdx}`;
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      html += `
        <div class="week-block" style="margin-bottom:8px;">
          <div class="week-header" onclick="toggleWeekOpen('${tplId}')" style="padding:9px 12px;">
            <span class="wtitle" style="font-size:12.5px;"><i class="fa-solid fa-repeat"></i>&nbsp; Typical week in this phase — feeds Today's Plan on days without a day-by-day entry</span>
            <i class="fa-solid fa-chevron-down" style="font-size:11px;"></i>
          </div>
          <div class="week-body ${roadmapOpenIds.has(tplId) ? "open" : ""}" id="${tplId}" style="padding:4px 12px 10px;">
            ${[1, 2, 3, 4, 5, 6, 0].map(i => {
              const t = phase.dayTemplate[i];
              return `<div style="font-size:12.5px; padding:6px 0; border-bottom:1px solid var(--gridline);"><b>${dayNames[i]}:</b> ${PLAN_SLOTS.filter(s => t[s.key] && t[s.key] !== "—").map(s => `<span style="color:${s.color};">${s.label.split(" (")[0]}</span> — ${escapeHtml(t[s.key])}`).join(" · ")}</div>`;
            }).join("")}
          </div>
        </div>`;
    }
    phase.weeks.forEach((w, wIdx) => {
      const [start, end] = w.days.split("-").map(n => parseInt(n, 10));
      const isCurrent = day >= start && day <= end;
      const total = w.tasks.length;
      const done = w.tasks.filter((_, tIdx) => STATE.roadmapDone[`${pIdx}-${wIdx}-${tIdx}`]).length;
      const bodyId = `week-${pIdx}-${wIdx}`;
      if (firstRenderThisSession && isCurrent) roadmapOpenIds.add(bodyId);
      html += `
        <div class="week-block" ${isCurrent ? 'style="border-color:var(--series-1)"' : ""}>
          <div class="week-header" onclick="toggleWeekOpen('${bodyId}')">
            <div>
              <span class="wtitle">${escapeHtml(w.title)}</span>
              ${isCurrent ? '<span class="badge badge-good" style="margin-left:8px;">current</span>' : ""}
            </div>
            <div class="flex gap-10">
              <span class="wdays">Days ${w.days} · ${fmtPlanDay(start)}–${fmtPlanDay(end)} · ${done}/${total}</span>
              <i class="fa-solid fa-chevron-down"></i>
            </div>
          </div>
          <div class="week-body ${roadmapOpenIds.has(bodyId) ? "open" : ""}" id="${bodyId}">
            ${w.tasks.map((t, tIdx) => {
              const key = `${pIdx}-${wIdx}-${tIdx}`;
              const checked = !!STATE.roadmapDone[key];
              return `<div class="task-row ${checked ? "done" : ""}">
                <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleTask(${pIdx},${wIdx},${tIdx})" id="t-${key}" />
                <label for="t-${key}">${escapeHtml(t)}</label>
              </div>`;
            }).join("")}
            ${w.resources && w.resources.length ? `
              <div class="muted mt-16">Resources: ${w.resources.map(rid => {
                const c = STATE.courses.find(c => c.id === rid);
                return c ? `<a href="${c.url}" target="_blank" rel="noopener">${escapeHtml(c.name)}</a>` : rid;
              }).join(", ")}</div>
            ` : ""}
            ${w.dailyPlan ? `
              <div class="mt-16">
                <div class="muted" style="font-weight:650; margin-bottom:6px;">Day-by-day — check things off here or on the Dashboard, it's the same list either way</div>
                ${w.dailyPlan.map(dp => renderDayChecklist(dp, day, firstRenderThisSession)).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      `;
    });
  });
  el.innerHTML = html;
}

/* ============================================================
   TIMETABLE & CALENDAR
   ============================================================ */
const TT_TYPE_STYLE = {
  fixed: { color: "var(--text-muted)", label: "FIXED", icon: "fa-lock" },
  light: { color: "var(--series-4)", label: "LIGHT", icon: "fa-feather" },
  flexible: { color: "var(--series-2)", label: "INTERRUPTIBLE", icon: "fa-shuffle" },
  deep: { color: "var(--series-1)", label: "DEEP WORK", icon: "fa-bolt" }
};
function renderTimetable() {
  const el = document.getElementById("view-timetable");
  const monthDays = buildCalendarMonth();
  el.innerHTML = `
    <div class="card mb-16">
      <div class="card-title-row"><h3><i class="fa-solid fa-clock"></i>&nbsp; Your actual daily structure</h3></div>
      <p class="muted mb-16">Built from your real schedule, not a generic template. Color = what kind of task belongs in each block — matching that matters more than the exact minutes.</p>
      <div class="table-wrap"><table>
        <tbody>
          ${STATE.timetable.map(b => {
            const s = TT_TYPE_STYLE[b.type] || TT_TYPE_STYLE.light;
            return `<tr style="border-left:3px solid ${s.color};">
              <td style="width:120px; color:var(--text-muted); font-variant-numeric:tabular-nums; white-space:nowrap;">${escapeHtml(b.time)}</td>
              <td style="width:130px;"><span class="badge" style="background:color-mix(in srgb, ${s.color} 18%, transparent); color:${s.color};"><i class="fa-solid ${s.icon}"></i>${s.label}</span></td>
              <td>
                <b>${escapeHtml(b.block)}</b>
                ${b.note ? `<div class="muted" style="font-size:12px; margin-top:2px;">${escapeHtml(b.note)}</div>` : ""}
              </td>
            </tr>`;
          }).join("")}
        </tbody>
      </table></div>
      <p class="muted mt-16">Use the floating focus timer for anything in an INTERRUPTIBLE block — it's built for exactly this: short, resumable, survives getting pulled away mid-session.</p>
    </div>
    <div class="card">
      <div class="card-title-row"><h3><i class="fa-solid fa-calendar-days"></i>&nbsp; This month — study days logged</h3></div>
      <div class="streak-cal" style="grid-template-columns: repeat(7, 1fr);">
        ${monthDays.map(d => `<div class="streak-day ${d.hit ? "hit" : ""}" title="${d.date}${d.hit ? " — logged" : ""}"></div>`).join("")}
      </div>
      <p class="muted mt-16">Filled = a day with a study-log entry. Log daily hours from Study &amp; Exercise Log.</p>
      <button class="btn btn-sm mt-16" onclick="goToView('studylog')">Go log today <i class="fa-solid fa-arrow-right"></i></button>
    </div>
  `;
}
function buildCalendarMonth() {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth();
  const first = new Date(y, m, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const logged = new Set(STATE.studyLog.map(l => l.date));
  const cells = [];
  for (let i = 0; i < startPad; i++) cells.push({ date: "", hit: false });
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ date: iso, hit: logged.has(iso) });
  }
  return cells;
}

/* ============================================================
   MILESTONES
   ============================================================ */
function setMilestoneStatus(id, status) {
  const m = STATE.milestones.find(m => m.id === id);
  if (!m) return;
  m.status = status;
  if (status === "passed") {
    STATE.achievements.push({ id: uid("a"), date: todayISO(), title: `Passed: ${m.title}`, description: m.criteria });
  }
  saveState();
  renderMilestones();
  toast("Milestone updated");
}
function renderMilestones() {
  const day = currentPlanDay();
  const el = document.getElementById("view-milestones");
  el.innerHTML = `
    <div class="grid grid-3">
      ${STATE.milestones.map(m => `
        <div class="card">
          <div class="card-title-row"><h3>${escapeHtml(m.title)}</h3>${statusBadge(m.status)}</div>
          <p class="muted">Due Day ${m.dueDay} ${m.dueDay <= day ? "(reached)" : `(in ${m.dueDay - day} days)`}</p>
          <p style="font-size:13px;">${escapeHtml(m.criteria)}</p>
          <div class="flex gap-8 mt-16">
            <button class="btn btn-sm" onclick="setMilestoneStatus('${m.id}','passed')"><i class="fa-solid fa-check"></i> Pass</button>
            <button class="btn btn-sm btn-danger" onclick="setMilestoneStatus('${m.id}','failed')"><i class="fa-solid fa-xmark"></i> No-Go</button>
            <button class="btn btn-sm" onclick="setMilestoneStatus('${m.id}','pending')">Reset</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* ============================================================
   NOTES
   ============================================================ */
function openNoteModal(id) {
  const n = id ? STATE.notes.find(n => n.id === id) : null;
  openModal(`
    <div class="modal-header"><h3>${n ? "Edit" : "New"} note</h3><button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="field"><label>Tags (comma separated)</label><input type="text" id="f-tags" value="${escapeHtml(n ? n.tags.join(", ") : "")}" placeholder="quant, interview, idea" /></div>
    <div class="field"><label>Content</label><textarea id="f-content" rows="6">${escapeHtml(n ? n.content : "")}</textarea></div>
    <div class="modal-actions">
      ${n ? `<button class="btn btn-danger" onclick="deleteNote('${n.id}')">Delete</button>` : ""}
      <button class="btn" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveNote('${n ? n.id : ""}')">Save</button>
    </div>
  `);
}
function saveNote(id) {
  const tags = document.getElementById("f-tags").value.split(",").map(t => t.trim()).filter(Boolean);
  const content = document.getElementById("f-content").value.trim();
  if (!content) { toast("Note can't be empty"); return; }
  if (id) {
    const n = STATE.notes.find(n => n.id === id);
    n.tags = tags; n.content = content;
  } else {
    STATE.notes.unshift({ id: uid("note"), date: todayISO(), tags, content });
  }
  saveState(); closeModal(); renderNotes(); toast("Note saved");
}
function deleteNote(id) {
  STATE.notes = STATE.notes.filter(n => n.id !== id);
  saveState(); closeModal(); renderNotes(); toast("Note deleted");
}
function renderNotes() {
  const el = document.getElementById("view-notes");
  el.innerHTML = `
    <div class="flex-between mb-16"><div></div><button class="btn btn-primary" onclick="openNoteModal()"><i class="fa-solid fa-plus"></i> New note</button></div>
    ${STATE.notes.length ? `<div class="grid grid-3">${STATE.notes.map(n => `
      <div class="card" style="cursor:pointer;" onclick="openNoteModal('${n.id}')">
        <div class="muted mb-16">${fmtDate(n.date)}</div>
        <p style="font-size:13px; color:var(--text-primary); white-space:pre-wrap;">${escapeHtml(n.content.slice(0, 220))}${n.content.length > 220 ? "…" : ""}</p>
        <div class="mt-16">${n.tags.map(t => `<span class="badge badge-neutral" style="margin-right:4px;">${escapeHtml(t)}</span>`).join("")}</div>
      </div>
    `).join("")}</div>` : `<div class="card empty-state"><i class="fa-solid fa-note-sticky"></i>No notes yet.</div>`}
  `;
}

/* ============================================================
   RESUME & PORTFOLIO
   ============================================================ */
function addPortfolioLink() {
  const url = prompt("Portfolio / GitHub / project link:");
  if (!url) return;
  STATE.resume.portfolioLinks.push({ id: uid("link"), url });
  saveState(); renderResume();
}
function removePortfolioLink(id) {
  STATE.resume.portfolioLinks = STATE.resume.portfolioLinks.filter(l => l.id !== id);
  saveState(); renderResume();
}
function renderResume() {
  const el = document.getElementById("view-resume");
  el.innerHTML = `
    <div class="card mb-16">
      <div class="card-title-row"><h3><i class="fa-solid fa-shield-halved"></i>&nbsp; Claim vs. verified level</h3></div>
      <p class="muted mb-16">Anything below level 3, or untested, does not go on the resume yet — per the rule set at the start of this whole process.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Skill</th><th>Claimed</th><th>Verified level</th><th>Defensible?</th><th>Note</th></tr></thead>
        <tbody>
          ${STATE.resume.claims.map(c => `
            <tr>
              <td><b>${escapeHtml(c.skill)}</b></td>
              <td>${escapeHtml(c.claimedLevel)}</td>
              <td>${c.verifiedLevel == null ? "untested" : c.verifiedLevel + "/6"}</td>
              <td>${c.defensible === true ? statusBadge("offer") : c.defensible === false ? statusBadge("rejected") : statusBadge("pending")}</td>
              <td class="muted">${escapeHtml(c.note)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table></div>
    </div>
    <div class="card">
      <div class="card-title-row"><h3><i class="fa-solid fa-link"></i>&nbsp; Portfolio links</h3><button class="btn btn-sm" onclick="addPortfolioLink()"><i class="fa-solid fa-plus"></i> Add</button></div>
      ${STATE.resume.portfolioLinks.length ? `<div class="link-list">${STATE.resume.portfolioLinks.map(l => `
        <div class="flex-between"><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.url)}</a><button class="icon-btn" onclick="removePortfolioLink('${l.id}')"><i class="fa-solid fa-trash"></i></button></div>
      `).join("")}</div>` : `<div class="empty-state">No links yet — add your GitHub / deployed project once Project 1 ships.</div>`}
    </div>
  `;
}

/* ============================================================
   ACHIEVEMENTS
   ============================================================ */
function renderAchievements() {
  const el = document.getElementById("view-achievements");
  const sorted = [...STATE.achievements].sort((a, b) => b.date.localeCompare(a.date));
  el.innerHTML = `
    <div class="card">
      ${sorted.length ? sorted.map(a => `
        <div class="flex gap-16" style="padding:12px 0; border-bottom:1px solid var(--gridline);">
          <div style="width:34px;height:34px;border-radius:50%;background:color-mix(in srgb, var(--status-good) 18%, transparent);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <i class="fa-solid fa-medal" style="color:var(--status-good);"></i>
          </div>
          <div>
            <div style="font-weight:650; font-size:13.5px;">${escapeHtml(a.title)}</div>
            <div class="muted">${fmtDate(a.date)}</div>
            <p style="font-size:12.5px; margin-top:4px;">${escapeHtml(a.description)}</p>
          </div>
        </div>
      `).join("") : `<div class="empty-state"><i class="fa-solid fa-medal"></i>Nothing logged yet — pass a milestone or ship a project.</div>`}
    </div>
  `;
}

/* ============================================================
   SETTINGS
   ============================================================ */
function applyTheme(mode) {
  if (mode === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", mode);
  STATE.settings.theme = mode;
  saveState();
}
function toggleThemeQuick() {
  const cur = STATE.settings.theme;
  const next = cur === "dark" ? "light" : cur === "light" ? "system" : "dark";
  applyTheme(next);
  toast("Theme: " + next);
}
function exportData() {
  const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `career-os-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast("Backup downloaded");
}
function importData(evt) {
  const file = evt.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      STATE = parsed;
      saveState();
      applyTheme(STATE.settings.theme || "system");
      toast("Backup restored");
      goToView("dashboard");
    } catch (e) { alert("That file doesn't look like a valid Career OS backup."); }
  };
  reader.readAsText(file);
  evt.target.value = "";
}
function resetAll() {
  if (!confirm(`This wipes all local data and reloads the ${TOTAL_PLAN_DAYS}-day Germany MS plan from scratch (Day 1 stays 1 Oct 2026 — the plan is calendar-anchored). Export a backup first if you want to keep anything. Continue?`)) return;
  STATE = getFreshDefaultState();
  STATE.meta.startDate = PLAN_START_DATE; // calendar-anchored: deadlines are fixed dates, so Day 1 never moves
  STATE.meta.contentVersion = CONTENT_VERSION;
  saveState();
  toast("Reset to default plan");
  goToView("dashboard");
}
function renderSettings() {
  const el = document.getElementById("view-settings");
  el.innerHTML = `
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title-row"><h3><i class="fa-solid fa-palette"></i>&nbsp; Theme</h3></div>
        <div class="form-row">
          <button class="btn ${STATE.settings.theme === "light" ? "btn-primary" : ""}" onclick="applyTheme('light'); renderSettings();">Light</button>
          <button class="btn ${STATE.settings.theme === "dark" ? "btn-primary" : ""}" onclick="applyTheme('dark'); renderSettings();">Dark</button>
          <button class="btn ${STATE.settings.theme === "system" ? "btn-primary" : ""}" onclick="applyTheme('system'); renderSettings();">Match system</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title-row"><h3><i class="fa-solid fa-database"></i>&nbsp; Data &amp; backup</h3></div>
        <p class="muted">Everything lives in this browser's localStorage only — nothing is sent anywhere. Export regularly, especially before clearing browser data.</p>
        <div class="flex gap-8 mt-16">
          <button class="btn btn-primary" onclick="exportData()"><i class="fa-solid fa-download"></i> Export backup (.json)</button>
          <label class="btn" style="cursor:pointer;">
            <i class="fa-solid fa-upload"></i> Import backup
            <input type="file" accept="application/json" style="display:none" onchange="importData(event)" />
          </label>
        </div>
        <div class="mt-16">
          <button class="btn btn-danger" onclick="resetAll()"><i class="fa-solid fa-triangle-exclamation"></i> Reset to default plan</button>
        </div>
      </div>
      <div class="card" style="grid-column: span 2;">
        <div class="card-title-row"><h3><i class="fa-solid fa-circle-info"></i>&nbsp; About this plan</h3></div>
        <p style="font-size:13px;">Plan start date: <b>${fmtDate(STATE.meta.startDate)}</b> · Last updated: <b>${fmtDate(STATE.meta.lastUpdated)}</b></p>
        <p style="font-size:12.5px;">Built from a full Phase 1-5 career strategy engagement: 2026 market research, a 10-domain forced-problem-solving diagnostic (not self-report), evidence-based path selection, a skill-gap analysis, and this ${TOTAL_PLAN_DAYS}-day plan (rebuilt 2026-10-01 around a single lane — a CS/AI master's in Germany, re-planned on 4 Nov 2026 for Winter 2028/29 — after a full research cycle on universities, scholarships, tests and the German job market; the earlier quant plan is archived in your backup data, not deleted). Edit skill levels honestly as you re-test — the whole point of this tool is that it reflects demonstrated ability, not how you feel about your progress.</p>
      </div>
    </div>
  `;
}

/* ============================================================
   INIT
   ============================================================ */
function initNav() {
  document.querySelectorAll(".nav-item[data-view]").forEach(btn => {
    btn.addEventListener("click", () => goToView(btn.dataset.view));
  });
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarScrim").classList.toggle("show");
  });
  document.getElementById("sidebarScrim").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarScrim").classList.remove("show");
  });
  document.getElementById("themeToggle").addEventListener("click", toggleThemeQuick);
}

document.addEventListener("DOMContentLoaded", () => {
  STATE = loadState();
  STATE.pomodoroLog = STATE.pomodoroLog || [];
  STATE.dailyPlanDone = STATE.dailyPlanDone || {};
  applyTheme(STATE.settings.theme || "light");
  initNav();
  const ftCat = document.getElementById("ftCategory");
  // Guard: a category saved under an older plan (e.g. "quant") may no longer be an option.
  if (STATE.settings.lastTimerCategory && [...ftCat.options].some(o => o.value === STATE.settings.lastTimerCategory)) ftCat.value = STATE.settings.lastTimerCategory;
  setTimerDuration(suggestTimerDefault());
  goToView("dashboard");
});
