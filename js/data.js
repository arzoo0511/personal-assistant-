/* =========================================================================
   data.js — Default seed data for the Career OS dashboard.
   This is the REAL output of an ongoing career strategy engagement. It is
   only used to initialize localStorage the FIRST time the app runs — after
   that, everything the user edits lives in localStorage and this file is
   never read again except for the version-gated content migration in
   app.js's loadState()/migrateContent().

   PIVOT LOG:
   - 2026-08-30: AI-Engineer-primary -> Quant/Algorithmic-Trading-primary
     (CONTENT_VERSION 2 -> 3).
   - 2026-10-01: Quant-primary -> Germany MS (CS/AI, Winter 2027/28) as the
     single primary lane (CONTENT_VERSION 3 -> 4). The quant plan is parked,
     not deleted — app.js's v4 migration moves the quant skills, courses,
     projects and progress into STATE.archive.quant.
   - 2026-10-06: GATE dropped (v5), then the lean re-plan (v6): GRE parked,
     shortlist = TU Berlin / TU Darmstadt / TU Dortmund DS / FU Berlin DS (+ checks),
     APS timing risk, German B1 by Aug–Sep 2027. See the v5/v6 migrations in app.js.
   - 2026-11-04: intake moved to Sept 2028 (Winter 2028/29) because the WS 2027/28
     deadlines were unworkable (CONTENT_VERSION 7 -> 8). The plan stretches from
     355 to 721 days; APS/IELTS/dMAT move to 2027; TU Berlin becomes conditional,
     TUHH is dropped, KIT is a GRE-gated stretch. See the v8 migration in app.js.

   Unlike earlier versions, this plan is CALENDAR-ANCHORED: admission and
   exam deadlines are fixed dates, so Day 1 is always 2026-10-01 and
   Day N always maps to the same date (see PLAN_START_DATE).
   ========================================================================= */

const PLAN_START_DATE = "2026-10-01";

/* Weekly template helper. Index = JS Date.getDay() (0 = Sun ... 6 = Sat).
   `overrides` lets a specific weekday differ from the standard weekday
   (e.g. { 2: { deep2: "AWA essay" } } changes Tuesday's deep2 only). */
function weekTemplate(weekday, sat, sun, overrides) {
  const arr = [sun, weekday, weekday, weekday, weekday, weekday, sat];
  Object.entries(overrides || {}).forEach(([k, v]) => { arr[k] = { ...weekday, ...v }; });
  return arr;
}

const BUFFER_SUNDAY = {
  morning: "—",
  daytime: "CATCH-UP & BUFFER — no new material, finish what slipped",
  deep1: "Weekly review in Career OS — re-rate skills honestly, tick roadmap tasks",
  deep2: "Plan next week + check d-mat.de for new sitting dates and the APS news page; program pages in the Nov/Mar passes",
  deep3: "—",
  night: "Rest"
};

const DEFAULT_STATE = {
  meta: {
    startDate: PLAN_START_DATE,
    createdAt: "2026-08-15",
    lastUpdated: PLAN_START_DATE,
    schemaVersion: 1
  },

  /* -----------------------------------------------------------------
     STRATEGY — read-only reference, shown on Dashboard / Roadmap
     ----------------------------------------------------------------- */
  strategy: {
    primary: "Germany MS in CS/AI/Data Science, Winter 2028/29 (arrive Sept 2028; Summer 2029 is the fallback) — tuition-free public universities in job cities. Core: TU Darmstadt, TU Dortmund Data Science, Passau AI Engineering (after a maths pre-check), Göttingen Applied CS and FU Berlin Data Science (a reach). TU Berlin only if semester-8 electives patch its theory-CS credits; KIT CS-INT is the one stretch, gated by a GRE. TUHH is out. Apply to 5–6.",
    secondary: "Funding is a bonus, not a lane. DAAD's all-discipline master's scholarship is closed to India (checked 4 Nov 2026) and KfW Studienkredit is not open to you. The schemes you can actually apply to are loan scholarships — JN Tata (forms Jan–Mar), Narotam Sekhsaria (~Mar) and K.C. Mahindra (~30 Apr) — all in Jan–Apr 2028, before you hold an admission letter. Deutschlandstipendium only after enrolment.",
    aggressiveParallel: "None. German runs inside this plan: A1 exam Dec 2026 → A2 course Jan–Jun 2027 → B1 course Jul–Nov 2027 → B1 exam Dec 2027–Jan 2028. The work year (a campus PPO if you get one, otherwise another job) is a job, not a second lane — it is also what builds the money for the blocked account.",
    option: "Quant / algo-trading plan — PARKED (archived in Settings data, nothing deleted). Reopen only by an explicit decision, never by drift. Contingency: no offer by August 2028 → Summer 2029 (windows Oct 2028–Feb 2029) with the same APS, dMAT, IELTS and degree papers. Summer 2028 (apply Oct 2027–Feb 2028) is an optional accelerator decided on 1 Oct 2027; the default is to stay with Sept 2028.",
    deprioritized: "GATE (skipped). GRE only as the gate for KIT (decide after a free diagnostic in July 2027). Off the list: TUM (EUR 4,600–6,800 per semester from WS 2027/28 and GRE Q≥164), RWTH (GRE Q≥167), Stuttgart (requirements could not be verified), TUHH (needs 30 CP of named maths; you have ~24), Saarland, Tübingen, FAU. Also: Erasmus Mundus, US programs, telc German certificates, the Goethe A2 exam (no legal value).",
    notes: "Re-planned 4 Nov 2026 after you moved the intake from Winter 2027/28 to Sept 2028 (research: research_notes/Sept 2028 intake/). Day 1 = 1 Oct 2026, Day 721 = 20 Sep 2028. What this changes: (1) CALENDAR — the APS-before-graduation squeeze is gone: graduate in June 2027, collect the final documents, sit the dMAT, file APS in Oct–Nov 2027 (latest 15 Jan 2028; APS now advises filing after you graduate). (2) CREDITS — the official pages are stricter than the 6 Oct audit: TU Berlin excludes 'design and analysis of algorithms' from theoretical CS (you have ~6 of the 12 CP), Dortmund needs 16 CP maths and 8 CP statistics separately, Passau counts '35 ECTS maths incl. theoretical CS'. Use semester-8 electives to patch theory CS (~6 CP), statistics (3–4) and numerics — worth more than any exam. (3) LANGUAGE — one IELTS Academic (target 7.0, no band under 6.5) between 1 Aug and 31 Oct 2027: the visa wants proof under a year old and APS asks for a certificate copy; several universities accept a medium-of-instruction letter but the visa and APS do not. (4) MONEY — year 1 costs about ₹15.7–20.1 L with tuition at EUR 0; the blocked account needs about EUR 13,300 in 2028 (EUR 11,904 in 2026). Only a 22 LPA salary saves enough to cover it alone, so plan loan quotes and the Jan–Apr 2028 scholarships. (5) GERMAN — B1 is not an admission requirement, but it shortens settlement from 27 to 21 months and opens Werkstudent jobs. CGPA is 7.80; semester 8 can lift it to ~8.2 at best."
  },

  /* -----------------------------------------------------------------
     SKILLS — 0-6 scale. 0 none · 1 aware · 2 basics with help ·
     3 independent on standard problems · 4 at the exam/admission
     threshold · 5 consistently above threshold · 6 could teach it.
     Levels marked PROVISIONAL are estimates until the Day 1-21
     diagnostics (IELTS mock, POWERPREP Test 1 cold, NPTEL quiz)
     replace them with real numbers.
     ----------------------------------------------------------------- */
  skills: [
    { id: "german", name: "German (CEFR)", category: "German", level: 0, target: 4,
      note: "4/6 = Goethe B1 passed, all 4 modules (Modellsatz ≥60% per module before booking). True zero baseline on 1 Oct 2026. A1 exam 8/9 Dec 2026, A2 course Jan–Jun 2027, B1 course Jul–Nov 2027, B1 exam Dec 2027–Jan 2028. ~350–450 hours to B1 → about 6–8 h/week on average over 14 months.",
      history: [{ date: PLAN_START_DATE, level: 0, note: "Starting from zero" }] },
    { id: "english_test", name: "IELTS Academic", category: "Exams", level: 3.5, target: 5,
      note: "5/6 = 7.0 overall, no band below 6.5 (TU Darmstadt asks 7.0, TU Berlin and Göttingen 6.5; APS and the visa need an approved certificate — medium-of-instruction letters are not accepted there). Sit ONE computer-delivered test between 1 Aug and 31 Oct 2027 (the result must be under a year old at the visa; November is the retake slot) — a free practice test before then is only a diagnostic.",
      history: [{ date: PLAN_START_DATE, level: 3.5, note: "Provisional estimate" }] },
    { id: "dmat", name: "dMAT Core speed", category: "Exams", level: 2.5, target: 4,
      note: "Core Module = figure sequences, mathematical equations, Latin squares — 20 items / 25 min each, NO note-taking. That's a working-memory load: practise exactly that format, and consider requesting ADHD accommodations (≥10 weeks before the test). Eligibility confirmed 4 Nov 2026: APS requires the dMAT for all B.Tech/B.Eng degrees. Sittings published: 16 Jan and 13 Mar 2027 (EUR 150, valid indefinitely, unlimited retakes); later 2027 dates are not announced yet — backstop: certificate in hand by 15 Jan 2028.",
      history: [{ date: PLAN_START_DATE, level: 2.5, note: "Provisional estimate" }] },
    { id: "toc", name: "Theory of Computation", category: "CS Foundations", level: 1, target: 4,
      note: "Feeds the TU Darmstadt entrance exam, Göttingen's aptitude test and admission interviews. Check = NPTEL weekly assignments ≥70%. MOOCs do NOT add ECTS — this is for tests/interviews, not credit matching.",
      history: [{ date: PLAN_START_DATE, level: 1, note: "Provisional estimate" }] },
    { id: "probstat", name: "Discrete Maths & Probability", category: "CS Foundations", level: 1.7, target: 4,
      note: "Your thinnest credit area (~24 ECTS-equivalent) + the TU Darmstadt exam. MIT 6.042J problem sets as the check.",
      history: [{ date: "2026-08-15", level: 1.7, note: "Initial diagnostic (Batch 3 — Probability & Statistics)" }] },
    { id: "linalg", name: "Linear Algebra & Analysis", category: "CS Foundations", level: 3.7, target: 4,
      note: "Already close — maintain via dMAT practice, no dedicated block.",
      history: [{ date: "2026-08-15", level: 3.7, note: "Initial diagnostic (Batch 4, corrected)" }] },
    { id: "db_arch", name: "Databases & Computer Architecture", category: "CS Foundations", level: 2.5, target: 4,
      note: "TU Darmstadt exam (DBMS / computer architecture) + the TU Dresden/Berlin credit tables. Databases are a real-project strength (Postgres EXCLUDE constraints, locking); architecture is the gap.",
      history: [{ date: PLAN_START_DATE, level: 2.5, note: "Provisional estimate" }] },
    { id: "dsa", name: "DSA Fundamentals", category: "Career", level: 1.6, target: 4,
      note: "Werkstudent online assessments are LeetCode easy–medium (SAP, Zalando). NeetCode 150 from Phase 4. Diagnostic score kept as the honest baseline even though LeetCode rating is 1655 — re-test before claiming more.",
      history: [{ date: "2026-08-15", level: 1.6, note: "Initial diagnostic (Batch 2)" }] },
    { id: "dlai", name: "Applied AI / MLOps", category: "Career", level: 2, target: 5,
      note: "5/6 = one deployed project with CI, tests and monitoring that you can defend end to end in a German Werkstudent interview. Made With ML is the spine.",
      history: [{ date: "2026-08-15", level: 2, note: "Initial diagnostic (Batch 6 — Deep Learning / AI Engineering)" }] },
    { id: "app_docs", name: "Application documents", category: "Applications", level: 1, target: 5,
      note: "5/6 = motivation letters + credit-mapping tables + tabular CV reviewed by two humans (not AI) and mapped to each program's modules. Write every letter yourself, no AI.",
      history: [{ date: PLAN_START_DATE, level: 1, note: "Starting point" }] },
    { id: "interview", name: "Admission interview readiness", category: "Applications", level: 1.5, target: 4,
      note: "4/6 = can explain your own projects and your motivation for 10 minutes without notes (admission interviews, aptitude tests). Two recorded mock orals before June.",
      history: [{ date: PLAN_START_DATE, level: 1.5, note: "Provisional estimate" }] }
  ],

  /* -----------------------------------------------------------------
     ROADMAP — 7 phases, Day 1 = 1 Oct 2026 → Day 721 = 20 Sep 2028.
     Explicit day-by-day plans for Days 1–21; every other day falls back
     to its phase's weekly template (dayTemplate, indexed by weekday).
     ----------------------------------------------------------------- */
  roadmap: [
    { phase: "Phase 0 — Lock-in (1–14 Oct 2026)", range: [1, 14], weeks: [
      { title: "Week 1 (1–7 Oct): Lock the exam plan, ask APS, request Bennett documents", days: "1-7", tasks: [
        "Open the DAAD portal, select India and read the exact deadline — apply only if it still fits (decide by 10 Oct; skipping is the default)",
        "Lock the exam plan: dMAT + IELTS only — no GATE, GRE parked until the 15 Jan decision",
        "IELTS is NOT this month: prepare from 31 Oct (after the NPTEL exams), sit in mid-December, retake in late January if needed. This week only check Goethe A1 evening/weekend batches (code GDW4D26 valid to 14 Oct)",
        "Email Bennett: syllabi with contact hours, a '168 credits = 240 ECTS' letter, grading scale + pass mark, CGPA→%, medium-of-instruction letter, official transcript — and ask 2 professors for recommendation letters (only DAAD/HPI need them; cheap to do once)",
        "Send the dMAT question to g.a.s.t. (done 6 Oct — they replied that eligibility is APS India's call) and run the APS requirements quiz"
      ], resources: ["daad-scholarship", "dmat-faq", "ielts-idp", "aps-dmat"],
      dailyPlan: [
        { d: 1, morning: "Open DAAD portal → select India → note the exact deadline; email DAAD New Delhi", daytime: "Emails: 2 professors (LORs) + Bennett registrar (syllabi, CGPA→% rule, grading scale + pass mark, 168 = 240 ECTS letter, medium-of-instruction letter)", deep1: "Lock the exam plan: dMAT + IELTS only (GATE skipped, GRE parked until 15 Jan)", deep2: "Note the IELTS plan (prep from 31 Oct, sit mid-December) and check Goethe A1 batches", deep3: "Install Anki, add the Goethe A1 deck", night: "Recap today in 2 sentences + log hours" },
        { d: 2, morning: "DW Nicos Weg A1 — episode 1", daytime: "Outline your general motivation letter in bullets (read the DAAD letter guide only if you will apply — the same story serves every program)", deep1: "German: Nicos Weg ep 2–3 + Anki (no IELTS yet)", deep2: "Motivation letter draft v1 (your own words — no AI); it feeds DAAD and every program", deep3: "Anki 10 min", night: "Recap + log" },
        { d: 3, morning: "—", daytime: "Anki + one Nicos Weg episode; Bennett document chase", deep1: "Tabular CV — ≤3 pages, month/year dates (used by DAAD and several programs)", deep2: "German: Nicos Weg episodes 2–3", deep3: "—", night: "Rest" },
        { d: 4, morning: "—", daytime: "CATCH-UP & BUFFER — finish anything from Days 1–3", deep1: "Write down the IELTS plan (prep from 31 Oct, sit mid-December) and the Goethe A1 batch decision", deep2: "Weekly review: self-rate every skill 0–6 in Skill Trackers", deep3: "—", night: "Rest" },
        { d: 5, morning: "Nicos Weg ep 4 + Anki", daytime: "Motivation letter bullets (your own words)", deep1: "German: Nicos Weg ep 4–5", deep2: "Motivation letter v2", deep3: "Anki", night: "Recap + log" },
        { d: 6, morning: "Nicos Weg ep 5 + Anki", daytime: "Collect APS documents: Class X/XII marksheets, passport, Aadhaar (linked mobile), semester 1–7 marksheets", deep1: "Tabular CV polish", deep2: "Motivation letter v2", deep3: "Anki", night: "Recap + log" },
        { d: 7, morning: "Nicos Weg ep 6 + Anki", daytime: "Email APS India (info@aps-india.de): can a 7-of-8-semester student sit the dMAT and file APS before graduating? Then run the APS requirements quiz", deep1: "NPTEL GenAI — Wk 1–2 + assignment review (NPTEL tracker plan)", deep2: "Email Passau the maths pre-check question (stats/ML/algorithms as 'mathematics'?)", deep3: "30-min Career OS block: start the credit-audit table", night: "Recap + log" }
      ]},
      { title: "Week 2 (8–14 Oct): APS answer, Passau pre-check, NPTEL first, Gate 0", days: "8-14", tasks: [
        "Email APS India the final-year question (info@aps-india.de, or the contact form on aps-india.de/contact-us/) — and write down what the quiz said",
        "Email Passau: do Probability & Statistics, Discrete Mathematical Structures, Statistical ML and Algorithms count as mathematics modules? (they need ≥35 ECTS; you have ~24–30)",
        "Collect the APS paperwork: Class X/XII marksheets, passport, Aadhaar with linked mobile, semester 1–7 marksheets",
        "Decide DAAD (skip by default); the NPTEL GenAI exam on 16 Oct is this week's priority — nothing IELTS until 31 Oct",
        "Gate 0 review on Day 14"
      ], resources: ["aps-dmat", "aps-leaflet", "ielts-idp"],
      dailyPlan: [
        { d: 8, morning: "Anki only", daytime: "LOR requests to 2 professors (short email + CV + program list) — if not sent yet", deep1: "NPTEL GenAI Wk 3–4 (NPTEL tracker)", deep2: "NPTEL GenAI: 20 MCQs + recall", deep3: "30-min Career OS block: credit audit — map each Bennett course to an area", night: "Recap + log" },
        { d: 9, morning: "Nicos Weg + Anki", daytime: "DAAD decision: if the real India deadline fits and you want it, start; otherwise note 'skipped' in Applications", deep1: "NPTEL GenAI Wk 5–6", deep2: "NPTEL GenAI quiz", deep3: "30-min Career OS block: list the APS documents you still lack", night: "Recap + log" },
        { d: 10, morning: "Nicos Weg + Anki", daytime: "Nothing IELTS this week — it starts on 31 Oct. Use the slot for Bennett/APS follow-ups", deep1: "NPTEL GenAI Wk 7–8", deep2: "NPTEL GenAI mixed quiz (timed)", deep3: "Anki", night: "Recap + log" },
        { d: 11, morning: "—", daytime: "CATCH-UP & BUFFER — finish what slipped", deep1: "Weekly review in Career OS — re-rate skills honestly", deep2: "Plan next week + check d-mat.de (Q1 2027 date) and the APS news page", deep3: "—", night: "Rest" },
        { d: 12, morning: "Anki only", daytime: "Check for the APS and Passau replies; chase Bennett if nothing arrived", deep1: "NPTEL GenAI mock 1 (timed)", deep2: "NPTEL error analysis", deep3: "30-min Career OS block: update the credit-audit table with any syllabi received", night: "Recap + log" },
        { d: 13, morning: "Anki only", daytime: "If the APS reply arrived: write the checklist in Notes and update the dMAT/APS timeline here", deep1: "NPTEL GenAI repair", deep2: "NPTEL code-tracing drills", deep3: "—", night: "Recap + log" },
        { d: 14, morning: "—", daytime: "Gate 0 (G0) — check every criterion in Milestones", deep1: "NPTEL GenAI mock 2", deep2: "Plan Phase 1 around the 25 Oct NPTEL exam (Career OS = 30 min/day until then)", deep3: "—", night: "—" }
      ]}
    ]},

    { phase: "Phase 1 — NPTEL, placements & German A1 (15 Oct – 1 Dec 2026)", range: [15, 62],
      dayTemplate: weekTemplate(
        { morning: "German: Anki A1 + Nicos Weg (the Day-by-Day Plan page has the exact lessons)", daytime: "Work-window micro-slots: Anki, GD/case practice, NPTEL recall (until 25 Oct)", deep1: "Placement-prep block (GD programme / cases) — or NPTEL until 25 Oct", deep2: "German deep block: grammar, workbook, writing", deep3: "Light: Anki + plan tomorrow", night: "2-sentence recap + log hours" },
        { morning: "—", daytime: "Mocks (placement or Goethe A1 sets) + an hour outside", deep1: "Full mock + debrief", deep2: "German tutor session (speaking)", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY,
        {}
      ),
      weeks: [
      { title: "Days 15–21 (15–21 Oct): NPTEL exams first, credit audit in 30-minute slices", days: "15-21", tasks: [
        "NPTEL GenAI exam on 16 Oct, then Innovation prep for 25 Oct — Career OS gets 30 minutes a day until the 25th",
        "Chase Bennett documents on 21 Oct if nothing has arrived; write down what you received",
        "Credit-audit table (course → area → credits → syllabus) for TU Berlin, FU Berlin, Dortmund and Darmstadt, from your Bennett transcript",
        "Act on the APS reply (or follow up) and put the dMAT window and the mid-December IELTS plan in your calendar"
      ], resources: ["aps-dmat", "ielts-idp", "dw-nicos"],
      dailyPlan: [
        { d: 15, morning: "Nicos Weg + Anki", daytime: "Check APS and Passau replies (10 min)", deep1: "NPTEL GenAI final 24h: light sheet review only", deep2: "—", deep3: "—", night: "Sleep early" },
        { d: 16, morning: "—", daytime: "NPTEL GenAI EXAM DAY", deep1: "Rest — no study after the exam", deep2: "—", deep3: "—", night: "Rest" },
        { d: 17, morning: "—", daytime: "NPTEL Innovation: diagnostic + weak map", deep1: "NPTEL Innovation Wk 1–2", deep2: "—", deep3: "30-min Career OS block: credit audit — area totals", night: "Rest" },
        { d: 18, morning: "—", daytime: "CATCH-UP & BUFFER — Innovation Wk 1–3 if nothing slipped", deep1: "NPTEL Innovation Wk 3", deep2: "Weekly review in Career OS", deep3: "—", night: "Rest" },
        { d: 19, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "NPTEL Innovation Wk 4–6", deep2: "NPTEL recall + MCQs", deep3: "30-min Career OS block: Bennett documents status", night: "Recap + log" },
        { d: 20, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "NPTEL Innovation Wk 7–8", deep2: "NPTEL mixed quiz (timed)", deep3: "30-min Career OS block: motivation letter bullets", night: "Recap + log" },
        { d: 21, morning: "Nicos Weg + Anki", daytime: "Chase Bennett documents if not received", deep1: "NPTEL Innovation mock 1", deep2: "NPTEL error analysis", deep3: "—", night: "Recap + log" }
      ]},
      { title: "Days 22–35 (22 Oct – 4 Nov): NPTEL done, credit audit finished", days: "22-35", tasks: [
        "NPTEL Innovation exam on 25 Oct — then rest on the 26th",
        "Credit-audit table finished for the five programs with syllabus PDFs attached (use reports/bennett-credit-audit-2026-10-06.md)",
        "From 31 Oct: IELTS prep starts — one timed diagnostic mock first, then about 1 hour on weekdays and one timed section at weekends",
        "German: Nicos Weg A1 units 1–6; decide on a Goethe A1 batch"
      ], resources: ["ielts-idp", "dw-nicos", "goethe-delhi-courses"],
      dailyPlan: [
        { d: 22, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "NPTEL Innovation repair", deep2: "NPTEL easily-confused-terms drill", deep3: "—", night: "Recap + log" },
        { d: 23, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki", deep1: "NPTEL Innovation mock 2", deep2: "NPTEL error analysis + do-not-forget sheet", deep3: "—", night: "Recap + log" },
        { d: 24, morning: "—", daytime: "NPTEL Innovation final 24h: light sheet review only", deep1: "Prep ID + route to the exam centre", deep2: "—", deep3: "—", night: "Sleep early" },
        { d: 25, morning: "—", daytime: "NPTEL INNOVATION EXAM DAY", deep1: "Rest", deep2: "—", deep3: "—", night: "Rest" },
        { d: 26, morning: "—", daytime: "Rest — nothing new", deep1: "Anki only (German)", deep2: "—", deep3: "—", night: "Rest" },
        { d: 27, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "Credit audit: finish the five-program table", deep2: "German: Nicos Weg ×2", deep3: "Anki", night: "Recap + log" },
        { d: 28, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "Motivation letter v3 (own words)", deep2: "German: Nicos Weg + one grammar video", deep3: "Anki", night: "Recap + log" },
        { d: 29, morning: "Nicos Weg + Anki", daytime: "Chase Bennett documents; check the APS and Passau replies", deep1: "Tabular CV final", deep2: "German: Nicos Weg", deep3: "Anki", night: "Recap + log" },
        { d: 30, morning: "Nicos Weg + Anki", daytime: "Micro-slots: Anki (German)", deep1: "APS documents: scan and name every file in checklist order", deep2: "German: Nicos Weg", deep3: "Anki", night: "Recap + log" },
        { d: 31, morning: "—", daytime: "IELTS DIAGNOSTIC: one full timed mock (about 3h) — just to see where you are; no pressure", deep1: "Review the mock; write down your two weakest areas", deep2: "German long session: Nicos Weg ×3", deep3: "—", night: "Rest" }
      ]},
      { title: "Days 36–49 (5–18 Nov): German A1 push, placement prep, semester-8 electives", days: "36-49", tasks: [
        "Choose semester-8 electives that patch your credits: ~6 CP of theory CS (formal languages, computability, complexity or logic), 3–4 of statistics and a numerics/linear-algebra course if offered — ask Bennett's registrar this week; this decides TU Berlin, Dortmund and Passau",
        "Email Bennett for: syllabi with contact hours, a '168 credits = 240 ECTS' letter, grading scale + pass mark, CGPA→%, a medium-of-instruction letter, and when a provisional and the original degree certificate will be issued",
        "Email Passau your course list: do Algorithms and Automata count in the '35 ECTS maths incl. theoretical CS'? (they offer no pre-assessment)",
        "Follow the Day-by-Day Plan page: Goethe A1 mocks, tutor sessions, GD/interview preparation for placements"
      ], resources: ["dw-nicos", "goethe-a1-practice", "italki"] },
      { title: "Days 50–62 (19 Nov – 1 Dec): A1 booked and rehearsed, Deloitte reference, Gate 1", days: "50-62", tasks: [
        "Confirm the Goethe A1 booking for 8 or 9 Dec (booking closes 20 Nov; passport is the only accepted ID)",
        "German: finish the Nicos Weg content phase, take the free A1 final test on 22 Nov, then exam-only practice from 23 Nov",
        "Deloitte ends 1 Dec: ask for the internship certificate and one recommendation letter before you log off",
        "Gate 1: electives chosen, Bennett documents requested, Passau question sent, A1 exam booked"
      ], resources: ["dw-nicos", "goethe-a1-practice"] }
    ]},

    { phase: "Phase 2 — A1 exam, final semester & placements (2 Dec 2026 – 31 May 2027)", range: [63, 243],
      dayTemplate: weekTemplate(
        { morning: "German: Anki + Nicos Weg A2 / Deutschtrainer", daytime: "College or internship — micro-slots: Anki, one listening item", deep1: "Internship / project work, or dMAT drills before the March sitting", deep2: "German: A2 homework + one tutor-corrected text", deep3: "Light: Anki + plan tomorrow", night: "Recap + log" },
        { morning: "—", daytime: "Goethe A2 class (weekend batch, 08:00–13:30)", deep1: "dMAT timed mock (if you are sitting it) or placement mock", deep2: "German speaking practice", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY
      ),
      weeks: [
      { title: "Days 63–92 (2–31 Dec): A1 exam, semester-7 results, placement outcome", days: "63-92", tasks: [
        "Sit the Goethe A1 exam on 8 or 9 Dec (New Delhi, computer-based; passport + booking confirmation); the result appears on MeinGoethe on the date shown at registration",
        "Semester 7 results in: update the credit table (theory CS, statistics, maths) and confirm your semester-8 electives are registered",
        "Placements: follow the GD/interview rounds — if an offer comes, read the notice period, bond and start date before accepting; they decide when you can leave in 2028",
        "Write down Passau's reply: do algorithms/automata count as maths/theory CS? (it decides whether Passau stays core)"
      ], resources: ["goethe-a1-practice", "aps-dmat", "uni-assist-checklist"] },
      { title: "Days 93–152 (1 Jan – 1 Mar 2027): A2 course, final semester, dMAT decision", days: "93-152", tasks: [
        "Start the A2 course (Goethe New Delhi weekend batch, 9 Jan) — skip the A2 exam (no legal value)",
        "dMAT: decide by 15 Feb whether to sit on 13 Mar 2027 (register by 1 Mar, EUR 150, credit card; results 5 Apr). It is valid indefinitely and no later 2027 date is published yet — if you skip it, the backstop is a certificate in hand by 15 Jan 2028",
        "Final semester: keep a one-page note per theory/statistics course (topics, hours, assessment) — you will need it for the module descriptions",
        "Keep the German habit alive through the internship start: 20 minutes a day is the minimum"
      ], resources: ["goethe-delhi-courses", "dmat-prep", "dmat-faq"] },
      { title: "Days 153–213 (2 Mar – 30 Apr 2027): dMAT sitting, application plan", days: "153-213", tasks: [
        "dMAT on 13 Mar 2027 if you registered; otherwise check d-mat.de in April for the first H2-2027 date",
        "Write the one-page application plan: 5 core programs plus the two gates (TU Berlin theory CP, KIT GRE) — update the Applications tracker",
        "A2 course continues; do not book B1 yet",
        "Note your job's expected start date and notice period against a Sept 2028 departure"
      ], resources: ["dmat-prep", "aps-dmat"] },
      { title: "Days 214–243 (1–31 May 2027): graduation preparation, Gate 2", days: "214-243", tasks: [
        "Request final marksheets (semesters 1–8), the provisional certificate and the official transcript; ask when the original degree certificate will be issued",
        "Collect a syllabus booklet with contact hours, the 168 = 240 ECTS letter, the grading scale/pass mark and the medium-of-instruction letter",
        "Ask one referee (manager or professor) for a letter while it is fresh — no core program requires one",
        "Gate 2 review on Day 243"
      ], resources: ["aps-leaflet", "uni-assist-checklist"] }
    ]},

    { phase: "Phase 3 — Graduate, work, GRE gate & IELTS (1 Jun – 31 Oct 2027)", range: [244, 396],
      dayTemplate: weekTemplate(
        { morning: "German: Anki B1 + one Nicos Weg B1 / course homework", daytime: "Work (or job search) — micro-slots: Anki, a listening item", deep1: "Evening block 1: this month's admin item (documents / IELTS prep / GRE diagnostic)", deep2: "German B1 course homework + one written text for correction", deep3: "Light: Anki + plan tomorrow", night: "Recap + log" },
        { morning: "—", daytime: "IELTS full timed mock (from August) or B1 mock", deep1: "Review the mock; write down the two weakest areas", deep2: "German speaking practice (B1 speaking is in pairs)", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY
      ),
      weeks: [
      { title: "Days 244–273 (1–30 Jun 2027): graduation and documents", days: "244-273", tasks: [
        "Graduate: collect the final transcript, provisional and original degree certificates, the thesis/capstone report and certified copies",
        "Start the B1 course (Goethe online live or Delhi evening batch, July start) — book your seat now",
        "Job: read your contract — notice period and bond — and write down your latest possible departure date for Sept 2028",
        "Create the application folder: one subfolder per program (highlighted module descriptions, transcript, certificates)"
      ], resources: ["goethe-delhi-courses", "uni-assist-checklist"] },
      { title: "Days 274–335 (1 Jul – 31 Aug 2027): GRE gate and IELTS booking", days: "274-335", tasks: [
        "KIT gate (early July): take a free ETS PowerPrep diagnostic — GO only if Quant is ≥ ~163 cold and AWA 4.0 looks plausible; NO-GO ends the KIT idea and you add nothing else",
        "Book IELTS Academic (computer, INR 19,000) for Sep–Oct and start about six weeks of preparation on 1 Aug after a free practice test",
        "B1 course in progress: 4–6 hours a week outside class",
        "If you have not sat the dMAT: register for the first published H2-2027 sitting"
      ], resources: ["ielts-idp", "powerprep", "dmat-faq"] },
      { title: "Days 336–396 (1 Sep – 31 Oct 2027): IELTS sat, dMAT, APS file, Gate 3", days: "336-396", tasks: [
        "Sit IELTS Academic by 31 Oct (target 7.0, no band under 6.5); keep November as the retake slot",
        "dMAT certificate in hand (or a sitting booked) — APS cannot issue without it",
        "Assemble the APS file with the COMPLETE final documents (marksheets 1–8, degree or provisional certificate under a year old, IELTS copy, A1 certificate) — nothing can be added later for the same APS procedure",
        "1 Oct decision gate: Summer 2028 (apply Oct 2027–Feb 2028, needs APS by ~Nov) or stay with Sept 2028 — default: stay. Gate 3 review on Day 396"
      ], resources: ["aps-leaflet", "ielts-idp"] }
    ]},

    { phase: "Phase 4 — APS, B1 & the shortlist (1 Nov 2027 – 31 Jan 2028)", range: [397, 488],
      dayTemplate: weekTemplate(
        { morning: "German: Anki B1 + DW slow news", daytime: "Work — micro-slots: Anki, a listening item", deep1: "Evening block 1: this month's admin item (APS, letters, GRE prep)", deep2: "German B1 exam prep — timed module practice", deep3: "Light: Anki + plan tomorrow", night: "Recap + log" },
        { morning: "—", daytime: "B1 full mock or GRE practice test", deep1: "Letters: one program at a time", deep2: "German speaking practice", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY
      ),
      weeks: [
      { title: "Days 397–440 (1 Nov – 14 Dec 2027): APS filed, B1 booked", days: "397-440", tasks: [
        "File APS (INR 18,000) in Oct–Nov — the latest safe date is 15 Jan 2028; the certificate then lands in Feb–Mar (plan about ten weeks)",
        "Email APS (info@aps-india.de): confirm that the certificate is valid indefinitely and whether the language-certificate copy (checklist item 12) is mandatory",
        "Re-verify every program's WS 2028/29 page (dates, language, credits, state tuition news) and edit the dates in the Applications tracker",
        "Book the Goethe B1 modules (dates open about 2–2.5 months ahead); retake IELTS only if one band is short"
      ], resources: ["aps-india", "goethe-b1-practice", "uni-assist-checklist"] },
      { title: "Days 441–488 (15 Dec 2027 – 31 Jan 2028): B1, GRE (if GO), letters, Gate 4", days: "441-488", tasks: [
        "Sit the Goethe B1 modules (Dec–Jan; backstop 30 Apr 2028) — B1 is not needed for admission",
        "If the GRE gate was GO: sit the GRE by 31 Jan (target V≥155, Q≥166, AWA≥4.0; it also exempts you from the Darmstadt exam); retake buffer Feb–Mar",
        "Draft the motivation letter (≤300 words for Göttingen), the tabular CV, the Dortmund statistical report and the Passau abstract; two human reviews, no AI",
        "JN Tata forms open around 5 Jan: start the scholarship applications. Gate 4 review on Day 488: APS filed, shortlist frozen, funding plan written down"
      ], resources: ["goethe-b1-practice", "jntata", "sbi-edvantage"] }
    ]},

    { phase: "Phase 5 — Applications & scholarships (1 Feb – 15 Jul 2028)", range: [489, 654],
      dayTemplate: weekTemplate(
        { morning: "German: Anki B1 + DW slow news", daytime: "Work — micro-slots: Anki, a listening item", deep1: "Applications: one program at a time end to end (documents, portal, uni-assist)", deep2: "German B1/B2 practice (optional after the B1 exam)", deep3: "Light: Anki + plan tomorrow", night: "Recap + log" },
        { morning: "—", daytime: "Göttingen aptitude-test prep (April) or interview practice", deep1: "Documents: review and polish", deep2: "Scholarship / loan paperwork", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY
      ),
      weeks: [
      { title: "Days 489–548 (1 Feb – 31 Mar 2028): APS certificate, VPDs, loan scholarships", days: "489-548", tasks: [
        "APS certificate issued (or its written status in hand)",
        "Request uni-assist VPDs at least 8 weeks before each deadline: FU Berlin and Passau (31 May) by 5 Apr, Dortmund (15 Jun) by 20 Apr",
        "Apply to JN Tata (forms about 5 Jan–29 Mar) and Narotam Sekhsaria (~23 Mar); K.C. Mahindra by ~30 Apr — none needs an admission letter",
        "Get education-loan quotes (SBI Global Ed-Vantage, Credila) and ask whether the sanction letter can name the blocked account"
      ], resources: ["uni-assist-checklist", "jntata", "sbi-edvantage", "credila"] },
      { title: "Days 549–609 (1 Apr – 31 May 2028): Göttingen, Dortmund, Passau, FU Berlin", days: "549-609", tasks: [
        "Göttingen by Fri 14 Apr (15 Apr is a Saturday); a 60-minute online aptitude test follows",
        "Dortmund (window 15 Mar–15 Jun, via uni-assist): statistical report and self-disclosure — submit as soon as APS is in",
        "Passau (1 Apr–31 May) and FU Berlin (31 May): submit by about 24 May",
        "HPI (1 Jun) and KIT (15 Jun) only if you kept them"
      ], resources: ["uni-assist-checklist"] },
      { title: "Days 610–654 (1 Jun – 15 Jul 2028): TU Darmstadt, TU Berlin, Gate 5", days: "610-654", tasks: [
        "TU Darmstadt opens 1 Jun: courier the paper documents by about 3 Jul so they ARRIVE before 15 Jul",
        "TU Berlin (1 Jun–31 Aug) only if the theory credits were patched — one master's application per semester",
        "Give notice at work per your contract; open the blocked account when the first offer lands (plan about EUR 13,300; re-check the Embassy page)",
        "Gate 5 review on Day 654: every planned application submitted"
      ], resources: ["visa-faq", "goethe-b1-practice"] }
    ]},

    { phase: "Phase 6 — Admits, visa & departure (16 Jul – 20 Sep 2028)", range: [655, 721],
      dayTemplate: weekTemplate(
        { morning: "German: Anki B1 + DW news", daytime: "Logistics block — one task a day: visa / blocked account / insurance / housing / Anmeldung booking", deep1: "German B1/B2 practice — timed module practice", deep2: "Werkstudent prep: CV + saved searches + 5 LinkedIn connections", deep3: "Light: Anki + plan tomorrow", night: "Recap + log" },
        { morning: "—", daytime: "Packing + document copies, or TU Darmstadt exam prep if invited and not exempt", deep1: "German speaking practice", deep2: "Portfolio polish", deep3: "—", night: "Rest" },
        BUFFER_SUNDAY
      ),
      weeks: [
      { title: "Days 655–701 (16 Jul – 31 Aug 2028): admits → visa appointment the same day", days: "655-701", tasks: [
        "The day an admission letter arrives: book the VFS visa appointment, buy health insurance and apply to the Studierendenwerk",
        "Blocked account funded; loan sanction in place; first-year budget checked (about ₹15.7–20.1 L with tuition at EUR 0)",
        "TU Darmstadt entrance exam (first week of September) only if invited and not GRE-exempt — it conflicts with the visa timeline",
        "TU Berlin by 31 Aug if you kept it. Gate 6 review on Day 701"
      ], resources: ["visa-faq", "daad-registering"] },
      { title: "Days 702–721 (1–20 Sep 2028): fly, land, register", days: "702-721", tasks: [
        "Visa in hand; flights and the first two weeks of housing settled",
        "Fly; book the Anmeldung appointment for within two weeks of moving in",
        "Enrol; open a bank account; start the Deutschlandstipendium winter round (Aug–Oct) and the Werkstudent search",
        "FINAL: on campus, enrolled, registered — Day 721"
      ], resources: ["daad-registering", "arbeitnow", "germantechjobs"] }
    ]}
  ],

  /* -----------------------------------------------------------------
     COURSES / RESOURCE LIBRARY — verified 1 Oct 2026 (free first)
     ----------------------------------------------------------------- */
  courses: [
    { id: "powerprep", name: "ETS POWERPREP tests 1 & 2 (+ PLUS, $44.95 each)", url: "https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html", category: "Exams — GRE", cost: "Free (2 tests)", status: "not-started", notes: "OPTIONAL: only for the KIT gate (free diagnostic in July 2027). If you add it, Test 1 cold = diagnostic. Save Test 2 for the final 3 weeks. Buy 1–2 PLUS tests." },
    { id: "gregmat", name: "GregMat+", url: "https://www.gregmat.com/", category: "Exams — GRE", cost: "$11.99/month", status: "not-started", notes: "OPTIONAL (only if the July 2027 KIT gate is a GO). The most-recommended course on r/GRE (community consensus). Follow one study plan, don't hop." },
    { id: "ielts-idp", name: "IELTS Academic — IDP India booking", url: "https://ieltsidpindia.com/information/ielts-test-fee", category: "Exams — English", cost: "₹19,000", status: "not-started", notes: "Computer-delivered: results in 1–2 days. Target 7.0, no band below 6.5." },
    { id: "dmat-faq", name: "dMAT India FAQ (sittings 16 Jan and 13 Mar 2027; check d-mat.de each quarter)", url: "https://www.d-mat.de/en/faq-graduate-students-india/", category: "Exams — dMAT", cost: "€150 test", status: "not-started", notes: "Register via g.a.s.t. the day it opens. Accommodation requests ≥10 weeks before the test." },
    { id: "dmat-prep", name: "dMAT official prep PDF (Core + General Academic)", url: "https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf", category: "Exams — dMAT", cost: "Free", status: "not-started", notes: "Plus 5 official tutorial videos and a portal demo on d-mat.de. Practise without notes — the real test allows none." },
    { id: "aps-india", name: "APS India — registration & checklist", url: "https://aps-india.de/", category: "Applications", cost: "₹18,000", status: "not-started", notes: "Courier the dossier by 31 Oct. Certificate issues only after the dMAT certificate is checked." },
    { id: "tum-sample-test", name: "TUM MSc Informatics sample written test", url: "https://www.cit.tum.de/fileadmin/w00byx/cit/Studium/Studiengaenge/Master_Informatik/sample-test_Master_application1.pdf", category: "Exams — University tests", cost: "Free", status: "not-started", notes: "2023 sample, 3 problems. Real test: 90 min, logic / maths / theory / DB-architecture-Java." },
    { id: "tud-examples", name: "TU Darmstadt entrance-exam example questions", url: "https://www.informatik.tu-darmstadt.de/media/informatik/fb20_studium/studiengaenge/sonstige_pdfs/Examples.pdf", category: "Exams — University tests", cost: "Free", status: "not-started", notes: "Dijkstra, LL(1) parsing, neural-network forward pass. Exempt with GRE V155/Q165/AWA3.5." },
    { id: "nptel-toc", name: "NPTEL Theory of Computation (Prof. Tewari, IIT Kanpur)", url: "https://nptel.ac.in/courses/106104148", category: "CS Foundations", cost: "Free", status: "not-started", notes: "8 weeks, automata → decidability. Check = weekly assignments ≥70%." },
    { id: "mit-6042", name: "MIT 6.042J Mathematics for Computer Science", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/", category: "CS Foundations", cost: "Free", status: "not-started", notes: "Discrete maths + probability (TUM test area b)." },
    { id: "mit-1806", name: "MIT 18.06 Linear Algebra (Strang)", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", category: "CS Foundations", cost: "Free", status: "not-started", notes: "Maintenance only — already 3.7/6." },
    { id: "dw-nicos", name: "DW Nicos Weg (A1–B1, free certificate per level)", url: "https://learngerman.dw.com/en/nicos-weg/c-36519789", category: "German", cost: "Free", status: "not-started", notes: "The core spine. ~2-min episodes suit ADHD short sessions." },
    { id: "dw-hub", name: "DW Learn German hub (Deutschtrainer, Artikeltrainer, Kurz und leicht)", url: "https://learngerman.dw.com/en/learn-german/s-9528", category: "German", cost: "Free", status: "not-started", notes: "" },
    { id: "anki-a1", name: "Anki deck — Goethe A1 word list", url: "https://ankiweb.net/shared/info/293204297", category: "German", cost: "Free", status: "not-started", notes: "Use instead of generic frequency decks." },
    { id: "anki-b1", name: "Anki deck — Goethe B1 Wortliste", url: "https://ankiweb.net/shared/info/1586166030", category: "German", cost: "Free", status: "not-started", notes: "From July 2027 (B1 course); exam Dec 2027–Jan 2028." },
    { id: "goethe-a1-practice", name: "Goethe A1 model & practice exams", url: "https://www.goethe.de/en/spr/prf/ueb/pa1.html", category: "German", cost: "Free", status: "not-started", notes: "Timed practice from December." },
    { id: "goethe-b1-practice", name: "Goethe B1 model & practice exams", url: "https://www.goethe.de/ins/mm/en/m/spr/prf/gzb1/ueb.html", category: "German", cost: "Free", status: "not-started", notes: "≥60% per module before booking." },
    { id: "goethe-delhi-courses", name: "Goethe-Institut New Delhi — course dates (Intensive 160)", url: "https://www.goethe.de/ins/in/en/sta/del/kur/tup.cfm", category: "German", cost: "₹28,500 per level", status: "not-started", notes: "A2: weekend 9 Jan–1 May (Sat/Sun 08:00–13:30) or weekday 11 Jan–7 Apr (17:30). Fixed class times = the ADHD scaffold. Book only on goethe.de." },
    { id: "easy-german", name: "Easy German / Super Easy German", url: "https://www.easygerman.org/", category: "German", cost: "Free", status: "not-started", notes: "Listening; good for the commute slot." },
    { id: "schubert", name: "Schubert Verlag online grammar exercises", url: "https://www.schubert-verlag.de/aufgaben/uebungen_a1/a1_uebungen_index.htm", category: "German", cost: "Free", status: "not-started", notes: "" },
    { id: "italki", name: "italki community tutors", url: "https://www.italki.com/", category: "German", cost: "~$5–15/hour", status: "not-started", notes: "Speaking + writing correction, 2×/week from December." },
    { id: "tum-style-guide", name: "TUM application style guide", url: "https://www.tum.de/en/studies/application/application-info-portal/document-requirements/tum-style-guide", category: "Applications", cost: "Free", status: "not-started", notes: "Use as the universal template: PDF, A4, 12pt, 1.5 spacing. AI-written applications are excluded." },
    { id: "daad-letter-guide", name: "DAAD letter-of-motivation guide", url: "https://www2.daad.de/medien/letter_of_motivation_nawam.pdf", category: "Applications", cost: "Free", status: "not-started", notes: "" },
    { id: "daad-scholarship", name: "DAAD Study Scholarship — Master's, all disciplines", url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50026200", category: "Applications", cost: "Free (€992/month if awarded)", status: "not-started", notes: "Select India for the exact deadline. 1 LOR from a professor, CV ≤3 pages, letter 1–3 pages." },
    { id: "uni-assist-checklist", name: "uni-assist checklist (VPD)", url: "https://www.uni-assist.de/fileadmin/Downloads/Tools/Checklisten/EN/UA-Checkliste-Standard-Verfahren-EN.pdf", category: "Applications", cost: "€75 + €30 per extra program", status: "not-started", notes: "6–7 weeks for Asia; file ≥8 weeks before the deadline." },
    { id: "erasmus-catalogue", name: "Erasmus Mundus catalogue", url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en", category: "Applications", cost: "Free", status: "not-started", notes: "Max 2–3 AI/data programs. See scholarships.md for each program's link and deadline." },
    { id: "neetcode", name: "NeetCode 150", url: "https://neetcode.io/practice", category: "Career", cost: "Free", status: "not-started", notes: "Werkstudent online-assessment baseline (LeetCode easy–medium). From Phase 4." },
    { id: "made-with-ml", name: "Made With ML (MLOps)", url: "https://madewithml.com/courses/mlops/", category: "Career", cost: "Free", status: "not-started", notes: "Spine for the deployed portfolio project." },
    { id: "hf-learn", name: "Hugging Face Learn", url: "https://huggingface.co/learn", category: "Career", cost: "Free", status: "not-started", notes: "Applied LLM / RAG depth." },
    { id: "sdp", name: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", category: "Career", cost: "Free", status: "not-started", notes: "Zalando recommends Alex Xu's book for its system-design round." },
    { id: "pramp", name: "Pramp (Exponent)", url: "https://www.pramp.com/", category: "Career", cost: "Free (5 credits/month)", status: "not-started", notes: "Mock interviews from Phase 4/5." },
    { id: "arbeitnow", name: "Arbeitnow — English-speaking jobs in Germany", url: "https://www.arbeitnow.com/english-speaking-jobs", category: "Career", cost: "Free", status: "not-started", notes: "Saved searches from mid-2028, once the applications are in." },
    { id: "germantechjobs", name: "GermanTechJobs", url: "https://germantechjobs.de", category: "Career", cost: "Free", status: "not-started", notes: "" },
    { id: "visa-faq", name: "German Missions India — student visa FAQ", url: "https://india.diplo.de/in-en/service/2546328-2546328", category: "Logistics", cost: "Free", status: "not-started", notes: "Book VFS the week you're admitted." },
    { id: "daad-registering", name: "DAAD — registering in Germany (Anmeldung)", url: "https://www.daad.de/en/studying-in-germany/living-in-germany/registering/", category: "Logistics", cost: "Free", status: "not-started", notes: "Anmeldung within 2 weeks of moving in." },
    { id: "aps-dmat", name: "APS India — dMAT page (who needs it, timing)", url: "https://aps-india.de/dmat/", category: "Exams — dMAT", cost: "Free", status: "not-started", notes: "Exempts bachelor students who have not completed 7 semesters of a 4-year program; the APS certificate issues only after the dMAT certificate is checked. Contact: info@aps-india.de (g.a.s.t. only runs the test and sent a boilerplate reply on 6 Oct)." },
    { id: "aps-leaflet", name: "APS India application leaflet for bachelor graduates (June 2026)", url: "https://aps-india.de/wp-content/uploads/2026/06/Leaflet_BA_Graduates_English_dMAT_June2026.pdf", category: "Applications", cost: "Free", status: "not-started", notes: "Checklist: marksheets of all semesters, degree or provisional certificate (<1 year old), language certificate. For the visa only approved certificates (IELTS, Goethe) count — NOT medium-of-instruction letters." },
    { id: "jntata", name: "JN Tata Endowment — loan scholarship for overseas study", url: "https://jntataendowment.org/", category: "Funding", cost: "Free to apply", status: "not-started", notes: "Apply Jan–Mar 2028 — no admission letter needed. 2026 cycle: forms 5 Jan–29 Mar, test late Apr, interviews May–Jun, result mid-Jul. ≥60% average, age ≤45, merit only." },
    { id: "sekhsaria", name: "Narotam Sekhsaria Foundation — PG scholarship (interest-free loan)", url: "https://pg.nsfoundation.co.in/final-call/", category: "Funding", cost: "Free to apply", status: "not-started", notes: "2026 deadline was 23 Mar; age under 30 on 31 Jan; resident in India; 'top ranking institutions' — Germany is not named, so check eligibility first." },
    { id: "kcmahindra", name: "K.C. Mahindra Education Trust — overseas study loan scholarship", url: "https://www.kcmet.org/what-we-do-scholarship-grants.aspx", category: "Funding", cost: "Free to apply", status: "not-started", notes: "2026 deadline 30 Apr, 6 pm. First-class degree; ₹5 L typical, up to ₹10 L for the top 3." },
    { id: "sbi-edvantage", name: "SBI Global Ed-Vantage (education loan)", url: "https://sbi.bank.in/web/personal-banking/loans/education-loans/global-ed-vantage-scheme", category: "Funding", cost: "Rates from 9.15–9.65%", status: "not-started", notes: "With collateral 9.65% (girls −0.5%). Collateral-free only at 'select institutions'. Ask whether the sanction letter can name the blocked account." },
    { id: "credila", name: "Credila — education loan for Germany", url: "https://www.credila.com/study-abroad/education-loan-for-germany", category: "Funding", cost: "From 9.95%", status: "not-started", notes: "Co-applicant generally required; fee about 1.25% + GST; up to 15 years." },
    { id: "kit-cs", name: "KIT — MSc Computer Science (admission requirements)", url: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php", category: "Applications", cost: "Free", status: "not-started", notes: "Only if the July 2027 GRE diagnostic is a GO: GRE V≥151, Q≥164, AWA≥4.0; EUR 1,500 per semester." }
  ],

  /* -----------------------------------------------------------------
     PROJECTS
     ----------------------------------------------------------------- */
  projects: [
    { id: "proj-dossier", name: "Germany application dossier (Winter 2028/29)", status: "in-progress", progress: 0,
      description: "Everything the universities actually score: transcript credit mapping against each program's required areas, motivation letters, tabular CV, APS certificate, uni-assist VPDs (LORs only for DAAD/HPI). Credit match against each program's required areas is the first gate — this dossier, not the CGPA, is what decides admits.",
      milestones: [
        { title: "Bennett documents received: syllabi with contact hours, 168 = 240 ECTS letter, grading scale + pass mark, CGPA→%, medium-of-instruction letter", done: false, dueWeek: 3 },
        { title: "DAAD submitted — or consciously skipped (default: skip)", done: false, dueWeek: 2 },
        { title: "APS dossier assembled and couriered once APS confirms the checklist", done: false, dueWeek: 5 },
        { title: "Credit-mapping table done for TU Berlin, FU Berlin, Dortmund, Darmstadt (+ Passau after the pre-check)", done: false, dueWeek: 7 },
        { title: "Master motivation letter reviewed by two humans", done: false, dueWeek: 9 },
        { title: "Motivation letters final for each shortlisted program", done: false, dueWeek: 26 },
        { title: "uni-assist VPDs filed (TU Berlin, FU Berlin, Passau as applicable)", done: false, dueWeek: 26 },
        { title: "All 4–6 applications submitted", done: false, dueWeek: 41 }
      ],
      links: { repo: "", demo: "" } },
    { id: "proj-mlops", name: "Werkstudent-ready applied-AI project (deployed)", status: "planned", progress: 0,
      description: "One applied-AI system with CI, tests, deployment and monitoring that you can defend end to end in a German Werkstudent interview. Build on an existing strength (Nomly / the Dino request cascade) rather than starting cold. Real hours only from Phase 4.",
      milestones: [
        { title: "Problem + scope chosen, repo with README skeleton", done: false, dueWeek: 27 },
        { title: "Tests + CI pipeline green", done: false, dueWeek: 32 },
        { title: "Deployed with basic monitoring", done: false, dueWeek: 37 },
        { title: "Methodology-first README + 2-minute walkthrough you can give cold", done: false, dueWeek: 45 }
      ],
      links: { repo: "", demo: "" } }
  ],

  /* -----------------------------------------------------------------
     APPLICATIONS — pre-seeded with the target list (status "planned").
     Deadlines are last cycle's pattern unless confirmed — re-check each
     program page in November.
     ----------------------------------------------------------------- */
  applications: [
    { id: "app-daad", company: "DAAD", role: "Study Scholarship — Master's (all disciplines)", dateApplied: "", deadline: "", status: "skipped", link: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/", notes: "CLOSED TO YOU: India is not on the eligible-country list (checked 4 Nov 2026 in the DAAD database). EPOS needs 2 years of work experience and has no CS/AI/data course. Nothing to do." },
    { id: "app-tud", company: "TU Darmstadt", role: "MSc Computer Science", dateApplied: "", deadline: "2028-07-15", status: "planned", link: "https://www.informatik.tu-darmstadt.de/studium_fb20/vor_dem_studium/bewerbung_1/bewerbung_2.en.jsp", notes: "CORE. Window expected 1 Jun–15 Jul 2028 (15 Jul is a Saturday: courier by ~3 Jul). Direct application, paper documents must ARRIVE. IELTS 7.0 / TOEFL 95 OR an official confirmation that English was the medium for the whole bachelor. ≥60 ECTS matching the core; otherwise a 90-minute on-campus exam in the first week of September (conflicts with the visa timeline) — a GRE V≥155/Q≥165/AWA≥3.5 exempts you. No tuition; semester fee ≈ EUR 403." },
    { id: "app-dortmund", company: "TU Dortmund", role: "MSc Data Science", dateApplied: "", deadline: "2028-06-15", status: "planned", link: "https://statistik.tu-dortmund.de/en/prospective-students/application-enrollment/master-data-science/", notes: "CORE, safest (not admission-restricted: meet all four criteria and the place is guaranteed). Window expected 15 Mar–15 Jun 2028 via uni-assist. Needs ≥16 CP maths AND ≥8 CP statistics separately ('no exceptions') — your statistics is ~7.1 ECTS, so add one statistics course in semester 8. B2 English (an English-medium degree is accepted). Watch NRW tuition news." },
    { id: "app-passau", company: "Uni Passau", role: "MSc AI Engineering", dateApplied: "", deadline: "2028-05-31", status: "planned", link: "https://www.uni-passau.de/en/msc-ai-eng", notes: "CORE after the pre-check. WS window expected 1 Apr (uni-assist) / 15 Apr (direct) – 31 May 2028. Needs ≥35 ECTS 'mathematics including theoretical CS' and ≥40 CS: you are borderline (maths ≈24 + theory ≈16 if Algorithms count). Email Passau your course list. B2 English unless English-medium; A1 German by the end of year 1; no tuition." },
    { id: "app-goe", company: "Uni Göttingen", role: "MSc Applied Computer Science", dateApplied: "", deadline: "2028-04-14", status: "planned", link: "https://www.uni-goettingen.de/en/applied+computer+science+m.+sc./619499.html", notes: "BACKUP with the earliest deadline: 15 Apr is a Saturday, file by Fri 14 Apr. C1 English (IELTS 6.5 / TOEFL 95) or a ≥2-year English-only degree; ≥90 ECTS (60 CS); a 60-minute online aptitude test for all non-EU applicants plus an interview for the shortlist. No tuition (~EUR 500 semester contribution)." },
    { id: "app-fub", company: "Freie Universität Berlin", role: "MSc Data Science", dateApplied: "", deadline: "2028-05-31", status: "planned", link: "https://www.fu-berlin.de/en/studium/studienangebot/master/data-science/index.html", notes: "REACH. 20 places, ranked out of 100: grade up to 60 (German 2.1–2.3 ≈ 34–38), coursework up to 20, and up to 20 for ≥450 hours of research-based data-science work — a research-style role in your work year could earn those points. WS only; deadline 31 May every year; VPD from uni-assist first. C1 English unless the degree was English-taught." },
    { id: "app-tub", company: "TU Berlin", role: "MSc Computer Science", dateApplied: "", deadline: "2028-08-31", status: "planned", link: "https://www.tu.berlin/en/eecs/academics-teaching/study-offer/masters-programs/msc-computer-science-informatik/msc-cs-in-application-admission", notes: "CONDITIONAL. Open admission 1 Jun–31 Aug (identical in 2026 and 2027). The page says 'design and analysis of algorithms' is NOT theoretical CS: you have ~5–6 of the 12 CP, so apply only if semester-8 electives close the gap (under 5% of applicants meet the requirements). IELTS 6.5 needed (a medium-of-instruction letter is not accepted for India); VPD from uni-assist specifically for TU Berlin, valid 1 year. No tuition." },
    { id: "app-hpi", company: "Hasso Plattner Institute (Uni Potsdam)", role: "MSc Computer Science / Data Engineering", dateApplied: "", deadline: "2028-06-01", status: "planned", link: "https://www.hpi.de/en/studies/before-your-studies/application.html", notes: "OPTIONAL REACH. ~85 places a year; ranking 51% grade, 15% GRE Quant (none = lowest score), 34% achievements. APS + VPD required by the deadline; C1 English; no tuition. Email studinfo@hpi.de first." },
    { id: "app-kit", company: "KIT (Karlsruhe)", role: "MSc Computer Science (CS-INT, English)", dateApplied: "", deadline: "2028-06-15", status: "planned", link: "https://www.sle.kit.edu/english/vorstudium/master-computer-science.php", notes: "GATED STRETCH. Only if the free GRE diagnostic in July 2027 gives Quant ≥ ~163 and you sit a GRE by 31 Jan 2028 (needs V≥151, Q≥164, AWA≥4.0; V≥155/Q≥166 would also exempt you from the Darmstadt exam). EUR 1,500 per semester (Baden-Württemberg) = EUR 6,000–7,500 more than the free states. If the gate fails, drop KIT and add nothing else." },
    { id: "app-jntata", company: "JN Tata Endowment", role: "Loan scholarship for overseas study", dateApplied: "", deadline: "2028-03-29", status: "planned", link: "https://jntataendowment.org/", notes: "APPLY JAN–MAR 2028 — before you hold an admission letter. 2026 cycle: forms 5 Jan–29 Mar, test late Apr, interviews May–Jun, result mid-Jul. Indian citizen, ≥60% average, age ≤45; merit only." },
    { id: "app-sekhsaria", company: "Narotam Sekhsaria Foundation", role: "PG scholarship (interest-free loan)", dateApplied: "", deadline: "2028-03-23", status: "planned", link: "https://pg.nsfoundation.co.in/final-call/", notes: "2026 deadline was 23 Mar. Age under 30 on 31 Jan; resident in India; 'top ranking institutions' — Germany is not named, so check eligibility first." },
    { id: "app-kcm", company: "K.C. Mahindra Education Trust", role: "Interest-free loan scholarship (overseas study)", dateApplied: "", deadline: "2028-04-30", status: "planned", link: "https://www.kcmet.org/what-we-do-scholarship-grants.aspx", notes: "2026 deadline 30 Apr, 6 pm. First-class degree; ₹5 L typical, up to ₹10 L for the top 3." }
  ],
  interviews: [],
  competitions: [
    { id: "comp-kaggle-1", name: "First Kaggle competition (beginner-friendly, well-documented)", platform: "Kaggle", status: "not-started", url: "https://www.kaggle.com/competitions", notes: "Optional — only after every application is in (Phase 5). Goal if pursued: finish and document end to end, not win." }
  ],

  /* -----------------------------------------------------------------
     STUDY / EXERCISE LOGS — empty, user fills daily
     ----------------------------------------------------------------- */
  studyLog: [],
  exerciseLog: [],
  pomodoroLog: [],
  dailyPlanDone: {},

  /* -----------------------------------------------------------------
     TIMETABLE — same real schedule; the content of each block changed.
     ----------------------------------------------------------------- */
  timetable: [
    { time: "05:30–07:30", block: "Gym", type: "fixed", note: "Non-negotiable, set by you — not up for redesign." },
    { time: "07:30–08:30", block: "Breakfast & bath", type: "fixed", note: "Non-negotiable. German audio (Coffee Break German, Easy German) fits here." },
    { time: "08:30–09:30", block: "Buffer / commute — light warm-up", type: "light", note: "German: 1 Nicos Weg episode + 10 min Anki. Nothing new or hard here, it's transition time." },
    { time: "09:30–18:00", block: "WORK WINDOW → DAY BLOCK", type: "flexible", note: "Until 1 Dec: Deloitte — interruptible, ~2 real work hours scattered. Use 25-min Quick sessions for resumable tasks only: Anki (German), listening items, GD/case recall. From 2 Dec: free day block (German + placement preparation). From January: Bennett's final semester, then work — German stays a daily habit." },
    { time: "18:00–18:45", block: "Decompress / dinner prep", type: "light" },
    { time: "18:45–19:30", block: "Dinner", type: "fixed" },
    { time: "19:30–21:30", block: "DEEP WORK 1 — hardest task of the day", type: "deep", note: "Your best focus window. NPTEL exams (to 25 Oct) → placement rounds + German A1 (Nov–Dec) → dMAT prep (Jan–Mar 2027) → IELTS prep (Aug–Oct 2027) → APS file + GRE gate (2027) → letters and applications (Jan–Jun 2028) → visa and departure (Jul–Sep 2028)." },
    { time: "21:30–21:45", block: "Break", type: "light" },
    { time: "21:45–23:15", block: "DEEP WORK 2 — second-hardest", type: "deep", note: "German A1 (Oct–Dec 2026) → German A2 (Jan–Jun 2027) → German B1 (Jul 2027–Jan 2028) → documents and letters (2027–28) → Werkstudent prep (2028)." },
    { time: "23:15–23:30", block: "Break", type: "light" },
    { time: "23:30–00:15", block: "LIGHT BLOCK — Anki / flashcards / plan tomorrow", type: "light", note: "Was 'Quant Lab'. Low-load only, never new theory. This is the FIRST block to cut: dropping it moves sleep to 23:30 (6h). At minimum, cut it in the 7 days before IELTS, dMAT and B1 (and NPTEL exams)." },
    { time: "00:15–00:30", block: "Quick review + plan tomorrow", type: "light" },
    { time: "00:30", block: "Sleep (~5h to 05:30 wake)", type: "fixed", note: "Your call — kept as you set it. Research says ≤6h is inadequate for adults (AASM/Sleep Research Society) and sleep is when new vocabulary consolidates — which is exactly what German and IELTS vocabulary depend on. Chronic slippage past 00:30 should trigger a renegotiation at the next gate, not a silent further cut." }
  ],

  /* -----------------------------------------------------------------
     REVIEWS — weekly/monthly entries, start empty
     ----------------------------------------------------------------- */
  reviews: { weekly: [], monthly: [] },

  /* -----------------------------------------------------------------
     MILESTONES — Go/No-Go gates. Each criterion is a yes/no check;
     the fail action is what you do instead of renegotiating the plan.
     ----------------------------------------------------------------- */
  milestones: [
    { id: "g0", title: "G0 — Lock-in (14 Oct 2026)", dueDay: 14, status: "pending",
      criteria: "Exam plan locked, the APS question sent, Bennett documents requested. (Superseded on 4 Nov 2026: the intake moved to Sept 2028, so IELTS, APS and the dMAT are now 2027 tasks.)" },
    { id: "g1", title: "G1 — A1 booked & credits plan (1 Dec 2026)", dueDay: 62, status: "pending",
      criteria: "Goethe A1 exam booked for 8/9 Dec and rehearsed with the mocks. Semester-8 electives chosen to patch theory CS (~6 CP), statistics (3–4 CP) and numerics. Bennett documents requested (syllabi with contact hours, 168 = 240 ECTS letter, grading scale, medium-of-instruction letter, degree-certificate dates). Passau question sent. Deloitte certificate/reference requested. FAIL ACTION: if the electives are already fixed, ask Bennett in writing for a credit note and plan the Darmstadt exam or a GRE exemption instead of TU Berlin." },
    { id: "g2", title: "G2 — Final semester, A2 & documents (31 May 2027)", dueDay: 243, status: "pending",
      criteria: "A1 passed (or a retake booked); A2 course running; semester 7–8 results in; dMAT sat on 13 Mar or the next sitting booked; graduation documents requested; job terms (notice period, bond, start date) written down. FAIL ACTION: no dMAT date by September — check d-mat.de monthly; the backstop is a certificate in hand by 15 Jan 2028." },
    { id: "g3", title: "G3 — IELTS, dMAT & APS file (31 Oct 2027)", dueDay: 396, status: "pending",
      criteria: "IELTS sat (7.0, no band under 6.5) or the retake booked for November; dMAT certificate in hand; APS file complete with the final degree documents; GRE gate decided in July; B1 course running. FAIL ACTION: IELTS short → One Skill Retake in November; APS file incomplete by 15 Jan → keep the late-deadline programs and plan Summer 2029 for the rest." },
    { id: "g4", title: "G4 — APS filed, B1 & shortlist (31 Jan 2028)", dueDay: 488, status: "pending",
      criteria: "APS filed (certificate expected Feb–Mar); B1 modules sat or booked before 30 Apr; GRE sat if the gate was GO; final list of 5–6 programs with deadlines in the tracker; letters drafted and reviewed by two humans; scholarship and loan plan written down. FAIL ACTION: no APS filed by 15 Jan → apply only to Darmstadt and TU Berlin windows and plan Summer 2029." },
    { id: "g5", title: "G5 — Applications in (15 Jul 2028)", dueDay: 654, status: "pending",
      criteria: "All planned applications submitted (the Darmstadt papers ARRIVED by 15 Jul); JN Tata, Sekhsaria and K.C. Mahindra applied; a loan quote in hand; blocked-account money ready (about EUR 13,300); notice given at work. FAIL ACTION: submit TU Berlin immediately; prepare Summer 2029." },
    { id: "g6", title: "G6 — Visa & departure-ready (31 Aug 2028)", dueDay: 701, status: "pending",
      criteria: "Admission accepted; visa filed or granted; health insurance; housing (Studierendenwerk or a scam-checked contract); Anmeldung appointment booked; flights; B1 certificate (or a retake booked). FAIL ACTION: no offer by August → Summer 2029 with the same documents." },
    { id: "g7", title: "FINAL — On campus (20 Sep 2028)", dueDay: 721, status: "pending",
      criteria: "Landed, enrolled, Anmeldung done, bank account + health insurance active, B1 certificate (or a retake date). Honest retrospective: what is verifiably true now vs. 1 Oct 2026. Then: Deutschlandstipendium in semester 1 and the first Werkstudent applications." }
  ],

  /* -----------------------------------------------------------------
     NOTES / RESUME / ACHIEVEMENTS
     ----------------------------------------------------------------- */
  notes: [],

  resume: {
    claims: [
      { skill: "Python", claimedLevel: "Strong understanding", verifiedLevel: 1, defensible: false, note: "Do not claim above level 3 until re-tested and holding up." },
      { skill: "SQL", claimedLevel: "Comfortable", verifiedLevel: 1.6, defensible: false, note: "JOINs are a real gap — fix before claiming this." },
      { skill: "NumPy/Pandas", claimedLevel: "Comfortable", verifiedLevel: null, defensible: null, note: "Untested by the diagnostic — verify before relying on the claim." },
      { skill: "Git/GitHub", claimedLevel: "Comfortable", verifiedLevel: null, defensible: null, note: "Untested by the diagnostic." },
      { skill: "German", claimedLevel: "Elementary (A1 in progress)", verifiedLevel: 0, defensible: true, note: "Claim only the level you've actually certified (Goethe A1 → B1). 'In progress' is honest and helps on LinkedIn." }
    ],
    portfolioLinks: []
  },

  achievements: [
    { id: "a1", date: "2026-08-15", title: "Diagnostic complete", description: "Finished the full 10-domain skill diagnostic — the real baseline this whole plan is built on." },
    { id: "a3", date: PLAN_START_DATE, title: "One lane: Germany MS", description: "Chose a single primary lane after researching ~60 programs in 15 countries, scholarships, tests and the German job market — and parked the quant plan explicitly instead of running five plans at once." }
  ],

  settings: { theme: "light" }
};

/* Deep clone helper so the DEFAULT_STATE object is never mutated in place */
function getFreshDefaultState() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}
