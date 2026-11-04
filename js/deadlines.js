/* =========================================================================
   deadlines.js — Germany deadline tracker: every date that can cost you an
   admission, in one place. Self-contained like nptel.js: state lives in
   STATE.deadlines (created lazily), so no CONTENT_VERSION migration.

   Three row sources are merged into one timeline:
     1. STATE.applications — the Applications tracker stays the source of
        truth for university deadlines, so a date edited there (e.g. after the
        November re-check) flows straight into this view.
     2. DL_ITEMS below — tests, documents and logistics on the critical path.
     3. STATE.deadlines.custom — anything you add yourself.

   Provenance (re-planned 4 Nov 2026 for a Sept 2028 start / WS 2028/29): the
   requirements, dMAT sittings, APS rules, IELTS/visa language rules, scholarship
   eligibility and costs were read on official pages on 2026-11-04 (research in
   research_notes/Sept 2028 intake/). WS 2028/29 deadlines are NOT published yet —
   every university date is the latest published cycle's pattern and stays flagged
   "re-check" until the Nov 2027 and Mar 2028 passes.
   ========================================================================= */

const DL_LEVEL = {
  hard:   { label: "Hard cutoff",   badge: "badge-critical", icon: "fa-ban" },
  chain:  { label: "Critical path", badge: "badge-serious",  icon: "fa-link" },
  target: { label: "Target",        badge: "badge-neutral",  icon: "fa-bullseye" },
  check:  { label: "Re-check",      badge: "badge-warning",  icon: "fa-magnifying-glass" }
};

/* ---- non-application items. level: hard = external fixed date · chain = prerequisite on the
        dMAT → APS → VPD → submit path · target = self-set date · check = re-verify a source ---- */
const DL_ITEMS = [
  { id: "bennett-docs", date: "2026-12-15", cat: "Documents", level: "chain",
    title: "Bennett documents: syllabi with contact hours, 168 = 240 ECTS letter, grading scale + pass mark, CGPA→%, medium-of-instruction letter, transcript, and when the degree certificates will be issued",
    miss: "Universities decide credits from syllabus content and workload. Without these you can't finish the credit audit that decides TU Berlin, Dortmund, Passau and KIT.",
    note: "Details: reports/bennett-credit-audit-2026-10-06.md." },
  { id: "electives", date: "2026-12-15", cat: "Applications", level: "chain",
    title: "Choose semester-8 electives that patch your credits: theory CS (~6 CP), statistics (3–4 CP), numerics / linear algebra if offered",
    miss: "TU Berlin's 12 CP of theoretical CS is a likely fail today (algorithms are explicitly excluded; you have ~5–6 CP), Dortmund needs 8 CP statistics separately, and Passau is borderline. Semester 8 (~19 credits) is your last chance to add credits — after June 2027 nothing can be added.",
    note: "See research_notes/Sept 2028 intake/01-admissions-ws2028.md §3." },
  { id: "passau-check", date: "2026-12-15", cat: "Applications", level: "target",
    title: "Email Passau: do Algorithms and Automata count in the '35 ECTS maths incl. theoretical CS'?",
    miss: "You are borderline (maths ≈24 ECTS + theory ≈16 if algorithms count). Applying without asking wastes a uni-assist fee and a letter.",
    note: "Send your course list; Passau offers no pre-assessment." },
  { id: "deloitte-ref", date: "2026-12-01", cat: "Documents", level: "target",
    title: "Deloitte ends: ask for the internship certificate and one recommendation letter",
    miss: "A letter from a manager who has just seen your work is easier now than a year from now. No core program requires one, but HPI and scholarships may." },
  { id: "a1-done", date: "2026-12-09", cat: "German", level: "chain",
    title: "Goethe A1 exam — New Delhi, 8 or 9 Dec (computer-based; passport + booking confirmation)",
    miss: "Fees are non-refundable and dates can't be changed; the A2 course in January builds on A1.",
    link: "https://www.goethe.de/ins/in/en/spr/prf/gzsd1.cfm" },
  { id: "a2-start", date: "2027-01-09", cat: "German", level: "target",
    title: "Start the A2 course (Goethe New Delhi weekend batch)",
    miss: "The fixed class time is your scaffold; B1 by Dec 2027–Jan 2028 depends on A2 finishing in June.",
    link: "https://www.goethe.de/ins/in/en/sta/del/kur/tup.cfm" },
  { id: "dmat-reg", date: "2027-03-01", cat: "Test", level: "chain",
    title: "dMAT: register for the 13 Mar 2027 sitting (EUR 150, credit card) — registration closes 1 Mar",
    miss: "It is the only published sitting you can plan around; no H2-2027 or 2028 dates are announced yet and APS cannot issue without a dMAT certificate. Backstop: a certificate in hand by 15 Jan 2028.",
    note: "Valid indefinitely; unlimited retakes; no pass mark for APS. Skip only if you will take a later published sitting.",
    link: "https://www.d-mat.de/en/faq-graduate-students-india/" },
  { id: "dmat-sit", date: "2027-03-13", cat: "Test", level: "chain",
    title: "dMAT sitting (results 5 Apr 2027)",
    miss: "A missed sitting pushes the certificate — and so APS and the VPDs — onto an unpublished date.",
    note: "Confirmed 4 Nov 2026: APS requires the dMAT for ALL B.Tech/B.Eng degrees." },
  { id: "job-terms", date: "2027-05-31", cat: "Career", level: "target",
    title: "Job / PPO: write down the notice period, bond and start date before you sign",
    miss: "They decide the latest day you can leave for Germany (Sept 2028). A long notice period or a bond is a planning fact, not something to discover in June 2028." },
  { id: "grad-docs", date: "2027-06-30", when: "June 2027", approx: true, cat: "Documents", level: "chain",
    title: "Graduate: request final marksheets 1–8, provisional + original degree certificate, full transcript, syllabus booklet",
    miss: "APS needs the complete final set in one submission (nothing can be added later), and Bennett gets harder to reach after you leave." },
  { id: "gre-gate", date: "2027-07-15", cat: "Test", level: "target", optional: true,
    title: "KIT gate: free GRE diagnostic (ETS PowerPrep) — GO only if Quant ≥ ~163 cold",
    miss: "KIT needs GRE V≥151, Q≥164, AWA≥4.0 and costs EUR 1,500/semester. NO-GO ends the KIT idea; add no other stretch.",
    link: "https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html" },
  { id: "ielts-book", date: "2027-08-01", cat: "Test", level: "target",
    title: "Book IELTS Academic (computer) for Sep–Oct and start ~6 weeks of prep after a free practice test",
    miss: "Popular dates fill up; a first attempt after 31 Oct leaves no room for a November retake.",
    link: "https://ieltsidpindia.com/information/ielts-test-fee" },
  { id: "aps-ask", date: "2027-10-15", cat: "Documents", level: "target",
    title: "Email APS (info@aps-india.de): confirm the certificate is valid indefinitely and whether the language-certificate copy (checklist item 12) is mandatory",
    miss: "The 'valid indefinitely' rule comes from the Sept 2024 manual; blogs say 3 years. Confirm before you build the timeline on it.",
    link: "https://aps-india.de/faqs/" },
  { id: "summer28-gate", date: "2027-10-01", cat: "Applications", level: "target", optional: true,
    title: "Decision gate: Summer 2028 start (apply Oct 2027–Feb 2028) or stay with Sept 2028",
    miss: "Summer 2028 needs APS by ~Nov 2027 and shortens your work year. Default: stay with Sept 2028 and keep Summer 2029 as the fallback." },
  { id: "ielts-sit", date: "2027-10-31", cat: "Test", level: "chain",
    title: "Sit IELTS Academic (target 7.0 overall, no band under 6.5) — first attempt by 31 Oct 2027",
    miss: "The visa wants language proof less than a year old and APS asks for a certificate copy; a Dec 2026 result would be too old for a Jul 2028 visa. November is the retake slot. Several universities accept a medium-of-instruction letter, but the visa and APS do not.",
    note: "TU Berlin needs 6.5; Darmstadt 7.0 (or an English-medium confirmation); FU Berlin C1 unless English-taught.",
    link: "https://ieltsidpindia.com/information/ielts-test-fee" },
  { id: "b1-book", date: "2027-11-01", approx: true, cat: "German", level: "target",
    title: "Book the Goethe B1 modules (dates open ~2–2.5 months ahead)",
    miss: "Late booking means retaking modules in Germany. B1 shortens Blue Card settlement from 27 to 21 months.",
    link: "https://www.goethe.de/ins/mm/en/m/spr/prf/gzb1/ueb.html" },
  { id: "aps-file", date: "2027-11-30", cat: "Documents", level: "chain",
    title: "File APS (INR 18,000) with the COMPLETE final documents — latest safe date 15 Jan 2028",
    miss: "APS gives no fixed processing time (plan ~10 weeks; slower Feb–Apr), and the certificate must exist before the uni-assist VPDs go in (by 5 Apr 2028). APS now advises filing after you graduate; a later re-evaluation costs INR 18,000 again.",
    note: "Degree or provisional certificate must be under a year old; photocopies only; dMAT certificate and IELTS copy attached.",
    link: "https://aps-india.de/wp-content/uploads/2026/06/Leaflet_BA_Graduates_English_dMAT_June2026.pdf" },
  { id: "reverify", date: "2027-11-15", cat: "Applications", level: "check",
    title: "Re-verify every program's WS 2028/29 page: dates, language, credits (and each state's tuition news)",
    miss: "All 2028 dates in this tracker are last cycle's pattern. A moved deadline or a new requirement is the quiet way to lose an application.",
    note: "Edit any date in the Applications tracker and it updates here." },
  { id: "dmat-backstop", date: "2028-01-15", cat: "Test", level: "chain",
    title: "Backstop: dMAT certificate in hand (needed for the APS file)",
    miss: "Without it APS can't issue, the VPDs can't be filed, and the spring deadlines are missed — Summer 2029 becomes the realistic start." },
  { id: "b1-done", date: "2028-01-31", cat: "German", level: "target",
    title: "Goethe B1 — all four modules passed (backstop 30 Apr 2028)",
    miss: "B1 is not an admission requirement, but it shortens settlement from 27 to 21 months and opens Werkstudent jobs." },
  { id: "gre-sit", date: "2028-01-31", cat: "Test", level: "target", optional: true,
    title: "GRE sat (only if the July 2027 gate was GO): target V≥155, Q≥166, AWA≥4.0",
    miss: "Needed for KIT; the same score also exempts you from the Darmstadt on-campus exam and counts for HPI. Leaves a Feb–Mar retake buffer." },
  { id: "loan-quotes", date: "2028-02-28", cat: "Funding", level: "target",
    title: "Get education-loan quotes (SBI Global Ed-Vantage, Credila) and ask whether the sanction letter can name the blocked account",
    miss: "Year 1 costs about ₹15.7–20.1 L even with tuition at EUR 0, and only a 22 LPA salary saves enough to cover the blocked account alone.",
    link: "https://sbi.bank.in/web/personal-banking/loans/education-loans/global-ed-vantage-scheme" },
  { id: "reverify2", date: "2028-03-01", cat: "Applications", level: "check",
    title: "Second re-check of every program page before the windows open",
    miss: "Windows start 15 Mar (Dortmund) and 1 Apr (Passau, HPI)." },
  { id: "aps-cert", date: "2028-03-31", cat: "Documents", level: "chain",
    title: "APS certificate issued (or APS's written status)",
    miss: "The visa needs it, HPI needs it by its deadline, and it must exist before the VPDs are filed." },
  { id: "vpd", date: "2028-04-05", cat: "Documents", level: "chain",
    title: "File uni-assist VPDs for FU Berlin and Passau (31 May deadlines)",
    miss: "uni-assist takes 4–6 weeks (3–5 officially); file at least 8 weeks before the deadline. TU Berlin needs a TU-Berlin-specific VPD (valid 1 year); TU Darmstadt applies directly.",
    link: "https://www.uni-assist.de/fileadmin/Downloads/Tools/Checklisten/EN/UA-Checkliste-Standard-Verfahren-EN.pdf" },
  { id: "vpd-dortmund", date: "2028-04-20", cat: "Documents", level: "chain",
    title: "File the uni-assist application for Dortmund (window 15 Mar–15 Jun)",
    miss: "Dortmund runs through uni-assist; file at least 8 weeks before 15 Jun." },
  { id: "blocked", date: "2028-06-15", cat: "Visa & logistics", level: "chain",
    title: "Blocked account: open and fund it once the first admit lands — plan about EUR 13,300 (2026 figure EUR 11,904; re-check the Embassy page)",
    miss: "The visa application needs proof of funds, and the visa appointment can't be moved earlier once booked.",
    note: "The amount follows the BAföG maximum; the 2028 figure is not published yet." },
  { id: "darmstadt-courier", date: "2028-07-03", cat: "Documents", level: "hard",
    title: "Courier the TU Darmstadt paper documents so they ARRIVE before 15 Jul",
    miss: "Submitting online alone is not enough; 15 Jul 2028 is a Saturday, so the practical date is Friday 14 Jul or earlier." },
  { id: "visa-file", date: "2028-07-15", cat: "Visa & logistics", level: "chain",
    title: "Visa filing target — documents ready by 30 Jun (APS, admission letter naming the language of instruction, blocked account, IELTS under a year old, CV, signed SoP, health insurance)",
    miss: "The Embassy says 'several months'; the 2024 checklist says 6–8 weeks; VFS waits are 4–12 weeks (blogs). Book the VFS appointment the day an admission letter arrives.",
    link: "https://india.diplo.de/in-en/service/2546328-2546328" },
  { id: "tub-deadline", date: "2028-08-31", cat: "Applications", level: "hard", optional: true,
    title: "TU Berlin late window closes (only if you patched the theory credits)",
    miss: "Your late-deadline anchor; open admission, one master's application per semester." },
  { id: "tud-exam", date: "2028-09-01", when: "first week of Sep", approx: true, cat: "Test", level: "hard", optional: true,
    title: "TU Darmstadt entrance exam (on campus) — unless you are exempt",
    miss: "A 90-minute exam if your documents can't prove the required content; it conflicts with the national-visa timeline, so a GRE exemption (V≥155/Q≥165/AWA≥3.5) is the cleaner route." },
  { id: "deutschlandstip", date: "2028-09-15", cat: "Funding", level: "target", optional: true,
    title: "Deutschlandstipendium winter round (Aug–Oct; each university sets its own dates)",
    miss: "A bonus after enrolment, not a plan: EUR 300/month, merit-based." },
  { id: "arrival", date: "2028-09-20", cat: "Visa & logistics", level: "target",
    title: "On campus, enrolled; Anmeldung booked within 2 weeks of moving in",
    miss: "Day 721 of the plan.",
    link: "https://www.daad.de/en/studying-in-germany/living-in-germany/registering/" }
];

/* ---- date still unknown: check on a schedule instead of waiting ---- */
const DL_FLOATING = [
  { id: "fl-dmat", cat: "Test", level: "chain", title: "dMAT sittings after 13 Mar 2027 — dates not published",
    miss: "APS can't issue without a dMAT certificate; the backstop is a certificate in hand by 15 Jan 2028.",
    note: "Check d-mat.de / the g.a.s.t. portal each quarter. Register the day a sitting opens; accommodation requests need ≥10 weeks' notice.",
    link: "https://www.d-mat.de/en/faq-graduate-students-india/" },
  { id: "fl-vfs", cat: "Visa & logistics", level: "chain", title: "VFS visa appointment — the day you get an admission letter",
    miss: "Appointments can't be moved earlier, so booking on the day you're admitted decides your arrival date.",
    link: "https://india.diplo.de/in-en/service/2546328-2546328" },
  { id: "fl-tuition", cat: "Applications", level: "check", title: "State tuition news (NRW for Dortmund, Bavaria, Saxony) — re-check in Jan 2028 and Jun 2028",
    miss: "NRW fees have been discussed since 2024 and no bill was found; a new non-EU fee would change Dortmund's cost.",
    note: "Berlin, Hesse, Lower Saxony and Potsdam are fee-free today; Baden-Württemberg (KIT) charges EUR 1,500 per semester." },
  { id: "fl-blocked", cat: "Visa & logistics", level: "check", title: "Blocked-account amount and visa checklist for 2028 — Embassy New Delhi page",
    miss: "The 2026 figure is EUR 11,904; the 2028 amount follows the BAföG maximum and is not published.",
    link: "https://india.diplo.de/in-en/service/2756350-2756350" }
];

/* ---- per-application consequence + conditions (keyed by STATE.applications ids) ---- */
const DL_APP_NOTES = {
  "app-daad": { level: "hard", optional: true,
    miss: "Nothing to lose: India is not on the eligible-country list for this scholarship.",
    check: "Checked in the DAAD database on 4 Nov 2026." },
  "app-tub": { level: "hard", optional: true, verified: "2026-11-04",
    miss: "TU Berlin's open-admission window closes (~31 Aug) — only relevant if the theory credits were patched.",
    check: "12 CP theory, 12 CP computer engineering, 12 CP methodological, 18 CP maths; 'design and analysis of algorithms' does NOT count as theory. Under 5% of applicants meet the requirements." },
  "app-tud": { level: "hard", verified: "2026-11-04",
    miss: "Out of TU Darmstadt. Paper documents go by post/courier and must ARRIVE by 15 Jul.",
    check: "IELTS 7.0 / TOEFL 95 or an English-medium confirmation; exam in the first week of September unless GRE-exempt." },
  "app-dortmund": { level: "hard", verified: "2026-11-04",
    miss: "Out of Dortmund — your safest program once the statistics and maths credits are met.",
    check: "Window 15 Mar–15 Jun via uni-assist; watch NRW tuition news." },
  "app-fub": { level: "hard", verified: "2026-11-04",
    miss: "Out of FU Berlin — a 20-seat reach, WS only; no summer intake.",
    check: "31 May every year; VPD first; the 450-hour research route is worth up to 20 of 100 points." },
  "app-passau": { level: "hard", verified: "2026-11-04",
    miss: "Out of Passau — but check the maths definition first (≥35 ECTS incl. theoretical CS).",
    check: "uni-assist window 1 Apr–31 May; direct 15 Apr–31 May." },
  "app-goe": { level: "hard", optional: true, verified: "2026-11-04",
    miss: "Out of Göttingen — a backup with the earliest deadline.",
    check: "15 Apr is a Saturday: file by Friday 14 Apr. Includes a ~60-minute online aptitude test." },
  "app-hpi": { level: "hard", optional: true, verified: "2026-11-04",
    miss: "Out of HPI — an optional reach (admission-restricted).",
    check: "APS + VPD required by the deadline; GRE Quant counts 15% of the ranking." },
  "app-kit": { level: "hard", optional: true, verified: "2026-11-04",
    miss: "Out of KIT — a stretch that exists only if the July 2027 GRE gate is a GO.",
    check: "GRE V≥151, Q≥164, AWA≥4.0 must be received by the deadline; EUR 1,500 per semester." },
  "app-jntata": { level: "hard", verified: "2026-11-04",
    miss: "Loan scholarship round lost — the next one is a year away and you will not have an admission letter yet.",
    check: "2026 forms ran 5 Jan–29 Mar; confirm the 2028 dates on the site." },
  "app-sekhsaria": { level: "hard", optional: true, verified: "2026-11-04",
    miss: "Round lost — apply only if the eligibility check (age under 30, 'top ranking institutions') passes.",
    check: "2026 deadline was 23 Mar; confirm that Germany/your program is eligible." },
  "app-kcm": { level: "hard", verified: "2026-11-04",
    miss: "Round lost — one of the few loan scholarships you clearly qualify for.",
    check: "2026 deadline was 30 Apr, 6 pm." }
};

/* ---- state + helpers ---- */
function dlState() {
  if (!STATE.deadlines) STATE.deadlines = { done: {}, checked: {}, custom: [], view: "open" };
  const s = STATE.deadlines;
  s.done = s.done || {}; s.checked = s.checked || {}; s.custom = s.custom || []; s.view = s.view || "open";
  return s;
}

// Local calendar date — todayISO() is UTC, which reads a day behind between 00:00 and 05:30 IST.
function dlToday() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function dlSafeUrl(u) { return /^https?:\/\//i.test(u || "") ? escapeHtml(u) : ""; }

// All dated rows, soonest first. Application rows are derived, never copied.
function dlRows() {
  const s = dlState();
  const rows = [];

  (STATE.applications || []).forEach(a => {
    if (!a.deadline) return;
    const n = DL_APP_NOTES[a.id] || {};
    rows.push({
      id: "app:" + a.id, src: "app", date: a.deadline, cat: "Application", level: n.level || "hard",
      title: a.company + " — " + a.role, miss: n.miss || "", note: [a.notes, n.check].filter(Boolean).join(" · "),
      link: a.link, optional: !!n.optional, verified: n.verified || "", status: a.status,
      done: a.status && a.status !== "planned"
    });
  });
  DL_ITEMS.forEach(i => rows.push({ ...i, src: "item", done: !!s.done[i.id] }));
  s.custom.forEach(c => rows.push({
    id: c.id, src: "custom", date: c.date, cat: "Custom", level: c.level || "target",
    title: c.title, miss: "", note: c.note || "", done: !!s.done[c.id]
  }));

  return rows.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
}

function dlDays(date) { return daysBetween(dlToday(), date); }

// Anything still pending that should nag: not done, not conditional ("optional"), not already-applied.
function dlPending() { return dlRows().filter(r => !r.done && !r.optional); }

function dlChip(r) {
  if (r.done) return `<span class="badge badge-good"><i class="fa-solid fa-check"></i>${r.src === "app" ? escapeHtml(r.status) : "done"}</span>`;
  const n = dlDays(r.date);
  if (n < 0) return `<span class="badge badge-critical">${-n}d ${r.src === "app" ? "passed" : "overdue"}</span>`;
  if (n === 0) return `<span class="badge badge-critical">TODAY</span>`;
  const cls = n <= 3 ? "badge-critical" : n <= 14 ? "badge-serious" : n <= 45 ? "badge-warning" : "badge-neutral";
  return `<span class="badge ${cls}">${n} day${n === 1 ? "" : "s"}</span>`;
}

function dlFmt(r) {
  const base = r.when ? escapeHtml(r.when) : fmtDate(r.date).replace(/, \d{4}$/, "");
  const yr = new Date(r.date + "T00:00:00").getFullYear();
  return (r.approx && !r.when ? "~" : "") + base + (r.when ? "" : ", " + yr);
}

/* ---- actions ---- */
function dlToggle(id) {
  const s = dlState();
  s.done[id] = !s.done[id];
  saveState(); renderDeadlines(); renderStakesBanner();
}
function dlSetView(v) { dlState().view = v; saveState(); renderDeadlines(); }
function dlChecked(id) {
  dlState().checked[id] = dlToday();
  saveState(); renderDeadlines(); toast("Marked as checked today");
}
function dlAddCustom() {
  const title = document.getElementById("dl-new-title").value.trim();
  const date = document.getElementById("dl-new-date").value;
  if (!title || !date) { toast("Title and date required"); return; }
  dlState().custom.push({
    id: uid("d"), date, title,
    note: document.getElementById("dl-new-note").value.trim(),
    level: document.getElementById("dl-new-level").value
  });
  saveState(); renderDeadlines(); renderStakesBanner(); toast("Deadline added");
}
function dlDelCustom(id) {
  const s = dlState();
  s.custom = s.custom.filter(c => c.id !== id);
  delete s.done[id];
  saveState(); renderDeadlines(); renderStakesBanner();
}

/* ---- pieces reused by the dashboard and the banner ---- */
function dlBannerText() {
  const next = dlPending().find(r => r.level !== "check" || dlDays(r.date) <= 7);
  if (!next) return "";
  const n = dlDays(next.date);
  const when = n < 0 ? `${-n}d overdue` : n === 0 ? "TODAY" : `in ${n}d`;
  return `next deadline: ${escapeHtml(next.title.split(" — ")[0].split(" (")[0])} ${when}`;
}

function dlDashboardCard() {
  const rows = dlPending().slice(0, 4);
  return `<div class="card mb-16">
    <div class="card-title-row"><h3><i class="fa-solid fa-calendar-xmark"></i>&nbsp; Next deadlines</h3>
      <button class="btn btn-sm" onclick="goToView('deadlines')">All deadlines <i class="fa-solid fa-arrow-right"></i></button></div>
    ${rows.length ? rows.map(r => `<div class="flex-between" style="padding:7px 0; border-bottom:1px solid var(--gridline); gap:12px;">
      <div style="font-size:13px; min-width:0;"><b>${escapeHtml(r.title)}</b><div class="muted">${dlFmt(r)} · ${DL_LEVEL[r.level].label}</div></div>
      ${dlChip(r)}
    </div>`).join("") : `<div class="empty-state"><i class="fa-solid fa-circle-check"></i>Nothing pending.</div>`}
  </div>`;
}

/* ---- decisions already made (shown on the page so they are not reopened by drift) ---- */
const DL_DECISIONS = [
  { when: "4 Nov 2026", title: "Intake moved to Sept 2028 (Winter 2028/29)", body: "The WS 2027/28 deadlines were unworkable. The extra ten months go on: patching credits in semester 8, graduating with every document in hand, one IELTS and one dMAT in 2027, APS after graduation, and a work year that also builds the money. Fallback if there is no offer: Summer 2029 with the same papers." },
  { when: "4 Nov 2026", title: "One IELTS, in Aug–Oct 2027 — not December 2026", body: "The visa wants language proof under a year old and APS asks for a certificate copy; medium-of-instruction letters are refused there (several universities do accept them). Target 7.0 overall, no band under 6.5; November is the retake slot." },
  { when: "4 Nov 2026", title: "No GATE; GRE only as a gate for KIT", body: "No lean-list program requires either. A free GRE diagnostic in July 2027 decides whether KIT (V≥151, Q≥164, AWA≥4.0; EUR 1,500/semester) becomes the one stretch. If the gate fails, add nothing else." },
  { when: "4 Nov 2026", title: "A lean list of 5–6", body: "Core: TU Darmstadt, TU Dortmund Data Science, Passau (after the maths pre-check), Göttingen (backup), FU Berlin (a reach). TU Berlin only if the theory credits are patched. TUHH is out (needs 30 CP of named maths). TUM, RWTH and Stuttgart stay off." },
  { when: "4 Nov 2026", title: "DAAD is closed to India; loan scholarships are the real funding", body: "DAAD's all-discipline master's scholarship does not list India; KfW Studienkredit is not open to you. JN Tata, Narotam Sekhsaria and K.C. Mahindra close Jan–Apr 2028, before any admission letter exists." },
  { when: "4 Nov 2026", title: "German: A1 Dec 2026 → B1 by Jan 2028", body: "A2 course Jan–Jun 2027, B1 course Jul–Nov 2027, B1 exam Dec 2027–Jan 2028. B1 is not needed for admission; it shortens settlement and opens Werkstudent jobs. B2 is optional." }
];

/* ---- render ---- */
function renderDeadlines() {
  const el = document.getElementById("view-deadlines");
  const s = dlState();
  const today = dlToday();
  const all = dlRows();
  const pending = all.filter(r => !r.done && !r.optional);
  const view = s.view;

  const shown = all.filter(r => {
    if (view === "all") return true;
    if (view === "hard") return !r.done && (r.level === "hard" || r.level === "chain");
    return !r.done; // open
  });

  const nextHard = pending.find(r => r.level === "hard" && dlDays(r.date) >= 0);
  const soon = pending.filter(r => dlDays(r.date) <= 14);
  const overdue = pending.filter(r => dlDays(r.date) < 0);
  const doneCount = all.filter(r => r.done).length;

  const tiles = `<div class="grid grid-4 mb-16">
    <div class="card stat-tile">
      <div class="value">${nextHard ? dlDays(nextHard.date) : "–"}<span style="font-size:14px"> days</span></div>
      <div class="label">Next hard cutoff</div>
      <div class="delta muted">${nextHard ? escapeHtml(nextHard.title.split(" — ")[0]) + " · " + dlFmt(nextHard) : "none pending"}</div>
    </div>
    <div class="card stat-tile">
      <div class="value">${soon.length}</div>
      <div class="label">Due within 14 days</div>
      <div class="delta muted">includes anything overdue</div>
    </div>
    <div class="card stat-tile">
      <div class="value" style="${overdue.length ? "color:var(--status-critical);-webkit-text-fill-color:var(--status-critical);" : ""}">${overdue.length}</div>
      <div class="label">Overdue</div>
      <div class="delta ${overdue.length ? "" : "good"}">${overdue.length ? "decide today: do it or drop it" : "none — keep it that way"}</div>
    </div>
    <div class="card stat-tile">
      <div class="value">${doneCount}<span style="font-size:14px"> / ${all.length}</span></div>
      <div class="label">Done or submitted</div>
    </div>
  </div>`;

  const rowCheck = r => r.src === "app"
    ? `<a class="icon-btn" title="Update status in the Applications tracker" onclick="goToView('applications')"><i class="fa-solid fa-paper-plane"></i></a>`
    : `<input type="checkbox" ${r.done ? "checked" : ""} onchange="dlToggle('${r.id}')" />`;

  const levelBadge = r => `<span class="badge ${DL_LEVEL[r.level].badge}"><i class="fa-solid ${DL_LEVEL[r.level].icon}"></i>${DL_LEVEL[r.level].label}</span>`;

  const detail = r => `
    <div><b>${escapeHtml(r.title)}</b>${r.optional ? ` <span class="badge badge-neutral">conditional</span>` : ""}${r.verified ? ` <span class="badge badge-good" title="Checked against the official page">verified ${fmtDate(r.verified)}</span>` : ""}</div>
    ${r.note ? `<div class="muted" style="margin-top:2px;">${escapeHtml(r.note)}</div>` : ""}
    ${dlSafeUrl(r.link) ? `<div style="margin-top:2px;"><a href="${dlSafeUrl(r.link)}" target="_blank" rel="noopener" style="font-size:12px;">Source / page <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>` : ""}`;

  /* do-now: due within 14 days or overdue */
  const doNow = `<div class="card mb-16" style="border-left:4px solid var(--status-serious);">
    <div class="card-title-row"><h3><i class="fa-solid fa-bolt"></i>&nbsp; Do now — due within 14 days or overdue</h3></div>
    ${soon.length ? soon.map(r => `<div class="flex" style="gap:12px; align-items:flex-start; padding:9px 0; border-bottom:1px solid var(--gridline);">
      <div style="padding-top:2px;">${rowCheck(r)}</div>
      <div style="flex:1; min-width:0; font-size:13px;">${detail(r)}
        ${r.miss ? `<div style="margin-top:4px; font-size:12.5px; color:var(--text-secondary);"><b>If you miss it:</b> ${escapeHtml(r.miss)}</div>` : ""}</div>
      <div style="text-align:right; white-space:nowrap;">${dlChip(r)}<div class="muted" style="margin-top:4px;">${dlFmt(r)}</div></div>
    </div>`).join("") : `<p class="muted">Nothing due in the next 14 days.</p>`}
  </div>`;

  /* the dMAT → APS → VPD → submit chain */
  const chain = [
    { date: "2027-03-13", label: "dMAT sat", sub: "13 Mar 2027 (results 5 Apr); backstop: certificate by 15 Jan 2028" },
    { date: "2027-06-30", label: "Graduate + final documents", sub: "marksheets 1–8, degree certificates, syllabi" },
    { date: "2027-10-31", label: "IELTS sat", sub: "target 7.0, no band under 6.5; November = retake" },
    { date: "2027-11-30", label: "APS filed", sub: "latest safe date 15 Jan 2028" },
    { date: "2028-04-05", label: "APS issued → VPDs filed", sub: "FU Berlin and Passau (31 May); Dortmund by 20 Apr" },
    { date: "2028-05-31", label: "Applications go in", sub: "Göttingen 14 Apr · Dortmund 15 Jun · Darmstadt 15 Jul (papers ARRIVE) · TU Berlin 31 Aug" }
  ];
  const chainCard = `<div class="card mb-16">
    <div class="card-title-row"><h3><i class="fa-solid fa-link"></i>&nbsp; The critical path — this, not your CGPA, is what can sink the cycle</h3></div>
    <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:stretch;">
      ${chain.map((c, i) => `${i ? `<div style="align-self:center; color:var(--text-muted);"><i class="fa-solid fa-arrow-right"></i></div>` : ""}
        <div style="flex:1; min-width:150px; border:1px solid var(--border); border-radius:var(--radius-s); padding:10px 12px; background:var(--page-plane);">
          <div style="font-size:12px; color:var(--text-muted); font-weight:600;">${i + 1}. ~${fmtDate(c.date).replace(/, \d{4}$/, "")}</div>
          <div style="font-weight:700; font-size:13px;">${escapeHtml(c.label)}</div>
          <div class="muted">${escapeHtml(c.sub)}</div>
          <div style="margin-top:6px;"><span class="badge ${dlDays(c.date) <= 45 ? "badge-serious" : "badge-neutral"}">${dlDays(c.date)} days left</span></div>
        </div>`).join("")}
    </div>
    <p class="muted" style="margin-top:10px;">Every step waits on the one before it. With the move to a Sept 2028 start the old squeeze (APS before graduation) is gone; what can still sink the cycle is the credit gate (TU Berlin theory CS, Dortmund statistics, Passau maths — patch them in semester 8) and a late APS: APS cannot issue without the dMAT, and the VPDs need the APS certificate. If APS isn't filed by 15 Jan 2028, keep the late-deadline programs (Darmstadt 15 Jul, TU Berlin 31 Aug) and plan Summer 2029 for the rest.</p>
  </div>`;

  /* timeline, grouped by month */
  let lastMonth = "";
  const body = shown.map(r => {
    const month = new Date(r.date + "T00:00:00").toLocaleDateString(undefined, { month: "long", year: "numeric" });
    const head = month !== lastMonth ? `<tr><td colspan="5" style="background:var(--page-plane); font-weight:700; font-size:12.5px; color:var(--text-secondary); padding:8px 12px;">${month}</td></tr>` : "";
    lastMonth = month;
    const past = !r.done && dlDays(r.date) < 0;
    return head + `<tr style="${r.done ? "opacity:.55;" : ""}${past ? "background: color-mix(in srgb, var(--status-critical) 8%, transparent);" : ""}">
      <td style="width:34px;">${rowCheck(r)}</td>
      <td style="white-space:nowrap;"><b>${dlFmt(r)}</b><div style="margin-top:3px;">${dlChip(r)}</div></td>
      <td style="min-width:260px; font-size:13px;">${detail(r)}</td>
      <td style="white-space:nowrap;">${levelBadge(r)}<div class="muted" style="margin-top:3px;">${escapeHtml(r.cat)}</div></td>
      <td style="min-width:220px; font-size:12.5px; color:var(--text-secondary);">${escapeHtml(r.miss)}
        ${r.src === "custom" ? `<div><button class="icon-btn" title="Delete" onclick="dlDelCustom('${r.id}')"><i class="fa-solid fa-trash"></i></button></div>` : ""}</td>
    </tr>`;
  }).join("");

  const timeline = `<div class="card mb-16">
    <div class="card-title-row"><h3><i class="fa-solid fa-timeline"></i>&nbsp; Full timeline</h3>
      <select onchange="dlSetView(this.value)" style="font-size:12.5px; padding:5px 8px;">
        <option value="open" ${view === "open" ? "selected" : ""}>Open items</option>
        <option value="hard" ${view === "hard" ? "selected" : ""}>Hard cutoffs + critical path only</option>
        <option value="all" ${view === "all" ? "selected" : ""}>Everything incl. done</option>
      </select></div>
    <p class="muted" style="margin-bottom:10px;">Requirements, APS/dMAT rules, language rules, scholarship eligibility and costs were read on official pages on 4 Nov 2026 (research in research_notes/Sept 2028 intake/). WS 2028/29 deadlines are not published yet, so university dates are the latest published cycle's pattern — treat them as <b>re-check</b> until the Nov 2027 and Mar 2028 passes. University deadlines come from the Applications tracker, so edit them there.</p>
    ${shown.length ? `<div class="table-wrap"><table>
      <thead><tr><th></th><th>When</th><th>What</th><th>Type</th><th>If you miss it</th></tr></thead><tbody>${body}</tbody></table></div>`
      : `<div class="empty-state"><i class="fa-solid fa-circle-check"></i>Nothing to show in this view.</div>`}
  </div>`;

  /* dates not announced yet */
  const floating = `<div class="card mb-16">
    <div class="card-title-row"><h3><i class="fa-solid fa-hourglass-half"></i>&nbsp; Date not announced yet — check on a schedule</h3></div>
    ${DL_FLOATING.map(f => {
      const last = s.checked[f.id];
      const age = last ? daysBetween(last, today) : null;
      const stale = age == null || age > 7;
      return `<div class="flex" style="gap:12px; align-items:flex-start; padding:9px 0; border-bottom:1px solid var(--gridline);">
        <div style="flex:1; min-width:0; font-size:13px;">
          <div><b>${escapeHtml(f.title)}</b> <span class="badge ${DL_LEVEL[f.level].badge}">${DL_LEVEL[f.level].label}</span></div>
          <div class="muted" style="margin-top:2px;">${escapeHtml(f.note || "")}</div>
          <div style="margin-top:4px; font-size:12.5px; color:var(--text-secondary);"><b>If you miss it:</b> ${escapeHtml(f.miss)}</div>
          ${dlSafeUrl(f.link) ? `<div style="margin-top:2px;"><a href="${dlSafeUrl(f.link)}" target="_blank" rel="noopener" style="font-size:12px;">Open page <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>` : ""}
        </div>
        <div style="text-align:right;">
          <span class="badge ${stale ? "badge-warning" : "badge-good"}">${last ? (age === 0 ? "checked today" : "checked " + age + "d ago") : "never checked"}</span>
          <div style="margin-top:6px;"><button class="btn btn-sm" onclick="dlChecked('${f.id}')">Checked today</button></div>
        </div>
      </div>`;
    }).join("")}
    <p class="muted" style="margin-top:8px;">The Sunday buffer block in your weekly template already says "check d-mat.de" — this just records that you did.</p>
  </div>`;

  /* locked decisions */
  const decisions = `<div class="card mb-16">
    <div class="card-title-row"><h3><i class="fa-solid fa-lock"></i>&nbsp; Decisions already made — don't reopen by drift</h3></div>
    ${DL_DECISIONS.map(d => `<div style="font-size:13px; padding:7px 0; border-bottom:1px solid var(--gridline);"><b>${escapeHtml(d.when)} — ${escapeHtml(d.title)}.</b> ${escapeHtml(d.body)}</div>`).join("")}
  </div>`;

  /* add your own */
  const customForm = `<div class="card">
    <div class="card-title-row"><h3><i class="fa-solid fa-plus"></i>&nbsp; Add your own deadline</h3></div>
    <div class="form-row">
      <div class="field"><label>What</label><input type="text" id="dl-new-title" placeholder="e.g. Send LOR reminder to Prof. X" /></div>
      <div class="field"><label>Date</label><input type="date" id="dl-new-date" /></div>
      <div class="field"><label>Type</label><select id="dl-new-level"><option value="hard">Hard cutoff</option><option value="chain">Critical path</option><option value="target" selected>Target</option><option value="check">Re-check</option></select></div>
    </div>
    <div class="field"><label>Note (optional)</label><input type="text" id="dl-new-note" /></div>
    <button class="btn btn-primary btn-sm" onclick="dlAddCustom()"><i class="fa-solid fa-plus"></i> Add</button>
  </div>`;

  el.innerHTML = tiles + doNow + chainCard + timeline + floating + decisions + customForm;
}
