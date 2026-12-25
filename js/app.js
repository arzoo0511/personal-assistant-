/* Arzoo OS */
"use strict";
Store.load();

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const link = u => /^https?:\/\//i.test(u || "") ? esc(u) : "";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date(Date.now() - 4 * 3600e3)); // late nights count: a day ends at 4 am
const shift = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const nice = (s, o) => parse(s).toLocaleDateString("en-GB", o || { weekday: "long", day: "numeric", month: "long" });
const monday = s => shift(s, -((parse(s).getDay() + 6) % 7));
const hrs = m => { const h = m / 60; return h >= 10 ? String(Math.round(h)) : String(Math.round(h * 10) / 10); };
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const startDate = () => (Store.get("set:start") || {}).date || START;

const ICON = {
  today: '<path d="M4 12l5 5L20 6"/>', skills: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>', gre: '<path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h3"/>',
  projects: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>', masters: '<path d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5"/>', progress: '<path d="M4 20V10M12 20V4M20 20v-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>', out: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12l5 5L19 7"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>', sound: '<path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 010 6"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- steps ---------- */
const STEP = {}, LANE_OF = {};
for (const [lane, l] of Object.entries(LANES)) l.skills.forEach(s => LANE_OF[s] = lane);
for (const [sid, s] of Object.entries(SKILLS)) {
  s.id = sid; s.ids = s.steps.map(([title, detail, url, links]) => {
    const id = `${sid}:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60)}`;
    STEP[id] = { id, title, detail, url, links: links || [], skill: sid, lane: LANE_OF[sid], area: LANES[LANE_OF[sid]].area }; return id;
  });
}
const BY_TITLE = {}; Object.values(STEP).forEach(s => BY_TITLE[s.title] ||= s.id);
const doneRec = id => Store.get("done:" + id);
const spKey = (date, n) => `sp:${date}:${n}`;
const isDone = (id, date) => id[0] === "@" ? !!Store.get(spKey(date, id.slice(1))) : !!doneRec(id);
const progress = s => { const n = s.ids.filter(doneRec).length; return { n, all: s.ids.length, pct: Math.round(100 * n / s.ids.length) }; };
const waitsFor = (id, skip) => { const n = NEEDS[STEP[id].title], x = n && BY_TITLE[n]; return x && !doneRec(x) && !(skip && skip.has(x)) ? n : ""; };
const laneSkills = lane => { const pin = (Store.get("pin:" + lane) || {}).skill, a = LANES[lane].skills; return pin && a.includes(pin) ? [pin, ...a.filter(x => x !== pin)] : a; };
const nextStep = (lane, skip) => {
  for (const s of laneSkills(lane)) { const id = SKILLS[s].ids.find(i => !doneRec(i) && !skip.has(i)); if (id && !waitsFor(id, skip)) return id; } // a project waiting for a lesson lets the next project go first
  return null;
};
/* the last day each lane got any time, before today */
const lastTouch = date => { const by = {}; for (const r of Store.all("done:")) { const s = STEP[r.key.slice(5)]; if (s && !r.skip && r.d < date && r.d > (by[s.lane] || "")) by[s.lane] = r.d; } for (const r of Store.all("sp:")) { const s = SPECIAL[r.key.split(":")[2]]; if (s && s.lane && r.d < date && r.d > (by[s.lane] || "")) by[s.lane] = r.d; } return by; };
const activeSkill = lane => laneSkills(lane).find(s => SKILLS[s].ids.some(id => !doneRec(id)));

/* ---------- today's list: built from whatever comes next, so nothing is ever "missed" ---------- */
/* three days away or more: the first day back is a short one */
const lastDay = date => entries().map(e => e.d).filter(d => d < date).sort().pop();
const wasAway = date => { const l = date === today() && lastDay(date); return !!l && daysBetween(l, date) > 2; };
const defaultSize = date => wasAway(date) ? "rough" : parse(date).getDay() === 0 ? "light" : "full";
function build(date, size) {
  const used = new Set(), out = [], did = {}; let lent = 0, turn = 0;
  Object.keys(Store.d).filter(k => k.startsWith("done:")).forEach(k => {
    const r = Store.d[k], st = STEP[k.slice(5)];
    if (r[0] && !r[0].skip && r[0].d === date && st) (did[st.lane] ||= []).push([r[1], st.id]);
  });
  Object.values(did).forEach(a => a.sort((x, y) => x[0] - y[0]));
  for (let lane of SIZES[size].lanes) {
    if (lane === "rot") lane = ROTATE[parse(date).getDay()][turn++ % 2];
    if (lane === "exp" && !(did.exp || []).length && (JOB_DAYS.includes(parse(date).getDay()) || (nextStep("job", used) && !nextStep("exp", used)))) lane = "job"; // small experiments and interview practice share a place
    if (lane === "stale") { const t = lastTouch(date); lane = ["ml", "apps", "data", "infra", "robot", "job"].filter(x => nextStep(x, used)).sort((x, y) => (t[x] || "").localeCompare(t[y] || ""))[0] || "job"; }
    if (lane === "say" && !SKILLS.inside.ids.some(doneRec)) lane = "idea";
    if (lane === "easy" && !SKILLS.dsa.ids.some(doneRec)) lane = "dsa";
    if (SPECIAL[lane]) { out.push("@" + lane); continue; }
    const id = did[lane] && did[lane].length ? did[lane].shift()[1] : nextStep(lane, used);
    if (id) { used.add(id); out.push(id); continue; }
    if (lane === "proj") { /* waiting for a lesson: do that lesson, once a day, after another project has had a turn */
      const w = SKILLS.nova.ids.find(i => !doneRec(i) && !used.has(i)), need = w && waitsFor(w, used), l = need && nextStep(STEP[BY_TITLE[need]].lane, used);
      if (l && lent++ === 1) { used.add(l); out.push(l); continue; }
    }
    if (["proj", "side", "exp"].includes(lane)) { const b = ["proj", "side", "exp"].map(l => nextStep(l, used)).find(Boolean); if (b) { used.add(b); out.push(b); continue; } }
    const own = { proj: ["own1", "own2", "own3"], side: ["own1", "own2", "own3"], exp: ["ownx"], dsa: ["fresh", "again"], job: ["mock"], gre: ["grep"], idea: [parse(date).getDate() % 2 ? "paper" : "explain"] }[lane];
    if (own) { const n = own.find(x => !out.includes("@" + x)); if (n) out.push("@" + n); continue; }
    /* this track is finished: borrow from the study track with the most left */
    const left = l => LANES[l].skills.reduce((a, s) => a + SKILLS[s].ids.filter(i => !doneRec(i) && !used.has(i)).length, 0);
    const other = ["dsa", "ml", "apps", "data", "infra", "robot", "job"].sort((a, b) => left(b) - left(a))[0], alt = nextStep(other, used);
    if (alt) { used.add(alt); out.push(alt); }
  }
  Object.values(did).flat().forEach(x => out.push(x[1]));
  Object.keys(SPECIAL).forEach(n => { if (Store.get(spKey(date, n)) && !out.includes("@" + n)) out.push("@" + n); });
  return { size, items: out };
}
function plan(date) {
  const p = Store.get("day:" + date);
  if (!p) return build(date, defaultSize(date));
  const extra = build(date, p.size).items.filter(id => isDone(id, date) && !p.items.includes(id));
  return { size: p.size, items: [...p.items.filter(id => id[0] === "@" ? SPECIAL[id.slice(1)] : STEP[id]), ...extra] };
}
/* What Start picks: one idea, one thing to build, the words, one coding problem, then whatever has waited longest. Four things in, the day already has a bit of everything. */
function inOrder(items, date) { // give it the whole day, then filter
  const seen = {}, t = lastTouch(date), rest = t.dsa !== shift(date, -1) /* coding is fourth after a day without it, fifth otherwise, so short days still reach everything */, made = items.filter(i => i[0] !== "@" && STEP[i].area === "proj"), build = made.find(i => isDone(i, date)) || made.find(i => !waitsFor(i)) || items.find(i => /^@own/.test(i)), lane = i => i[0] === "@" ? SPECIAL[i.slice(1)].lane || "@" : STEP[i].lane, rank = items.map((i, n) => {
    if (i === "@words") return { i, key: "1|1|1" };
    if (i === build && i[0] === "@") return { i, key: "1|1|0" }; // your own project, once the planned ones are built
    const l = lane(i), k = l === "@" ? 0 : seen[l] = (seen[l] || 0) + 1, first = l === "idea" ? 0 : i === build ? 1 : l === "dsa" && k === 1 && rest ? 2 : 3;
    return { i, key: [i[0] !== "@" && waitsFor(i) ? 9 : l === "@" ? 1 : k, l === "@" ? 3 : first, l === "@" ? "" : first < 3 ? "0" : t[l] || "0", String(n).padStart(3, "0")].join("|") };
  });
  const out = rank.sort((a, b) => a.key < b.key ? -1 : 1).map(x => x.i), d = out.findIndex(i => lane(i) === "dsa"), to = rank.findIndex(x => x.key.startsWith("1|3|")) + 1;
  if (!rest && to && d > to) out.splice(to, 0, out.splice(d, 1)[0]);
  return out;
}
const savePlan = (date, p) => Store.put("day:" + date, { size: p.size, items: p.items });
function toggle(id, date, mins) {
  const p = plan(date), size = SIZES[p.size];
  if (date >= startDate() && !Store.get("day:" + date) && p.items.includes(id)) savePlan(date, p);
  if (id[0] === "@") {
    const n = id.slice(1), k = spKey(date, n);
    Store.get(k) ? Store.del(k) : Store.put(k, { d: date, m: mins || SPECIAL[n].mins, a: SPECIAL[n].area, ...(mins ? {} : { e: 1 }) });
  } else {
    const s = STEP[id];
    const on = !doneRec(id);
    on ? Store.put("done:" + id, { d: date, m: mins || (p.items.includes(id) && size.mins ? size.mins : LANES[s.lane].mins), a: s.area, ...(mins ? {} : { e: 1 }) }) : Store.del("done:" + id); // e: a guess, because the timer wasn't used
  }
}

/* ---------- time ---------- */
const entries = () => [...Store.all("done:"), ...Store.all("mins:"), ...Store.all("sp:")].filter(e => e.d && e.m > 0);
function totals() {
  const by = {}; entries().forEach(e => { const d = by[e.d] ||= { all: 0 }; d.all += e.m; const a = AREAS[e.a] ? e.a : "other"; d[a] = (d[a] || 0) + e.m; }); return by;
}

/* ---------- targets: counted from what gets ticked, never something else to fill in ---------- */
const GROUP = {}; for (const [k, w] of Object.entries(WEEK)) w.lanes.forEach(l => GROUP[l] = k);
const OWN_GROUP = { words: "words", grep: "gre", paper: "learn", explain: "learn", say: "learn", easy: "solve", fresh: "solve", again: "solve", mock: "job", own1: "build", own2: "build", own3: "build", ownx: "build" };
function weekOf(date) {
  const wk = monday(date), to = shift(wk, 6), got = {}, add = (g, d) => { if (g && d >= wk && d <= to) got[g] = (got[g] || 0) + 1; };
  for (const r of Store.all("done:")) { const s = STEP[r.key.slice(5)]; if (s && !r.skip) add(GROUP[s.lane], r.d); }
  for (const r of Store.all("sp:")) add(OWN_GROUP[r.key.split(":")[2]], r.d);
  const gentle = !!Store.get("wk:" + wk), days = Math.max(1, Math.min(7, 7 - daysBetween(wk, startDate()))), part = days / 7 * (gentle ? .5 : 1);
  /* near the end of a track there is less left to do, so the target shrinks with it */
  const left = w => w.lanes.length ? w.lanes.flatMap(l => LANES[l].skills).reduce((a, s) => a + SKILLS[s].ids.filter(i => !doneRec(i)).length, 0) : 99;
  const rows = Object.entries(WEEK).map(([k, w]) => ({ k, name: w.name, n: got[k] || 0, of: Math.max(1, Math.round(Math.min(w.n, Math.max(w.min, left(w) + (got[k] || 0))) * part)) }));
  return { wk, gentle, rows, n: rows.reduce((a, r) => a + Math.min(r.n, r.of), 0), of: rows.reduce((a, r) => a + r.of, 0) };
}
const goalOf = ([text, sid, n]) => { const s = SKILLS[sid], of = Math.min(n || s.ids.length, s.ids.length), k = Math.min(of, progress(s).n); return { text, n: k, of, ok: k >= of }; };
function monthOf(date) {
  const key = date.slice(0, 7), at = Math.max(0, MONTHS.findLastIndex(m => m.key <= key)), m = MONTHS[at];
  return { ...m, goals: m.goals.map(goalOf), late: MONTHS.slice(0, at).flatMap(x => x.goals.map(goalOf)).filter(g => !g.ok) };
}
const goalRow = r => `<div class="tg${r.n >= r.of ? " ok" : ""}"><span>${r.name || r.text}</span><b>${r.n >= r.of ? icon("check") + `<span class="sr">Done, ${r.n} of ${r.of}</span>` : `${r.n} of ${r.of}`}</b><span class="bar thin"><i style="width:${Math.min(100, 100 * r.n / r.of)}%"></i></span></div>`;
function targetsCard(open) {
  const t = today() < startDate() ? startDate() : today(), w = weekOf(t), m = monthOf(t), md = m.goals.filter(g => g.ok).length, head = (label, n, of, part = n / of) => `<span>${label}</span><span class="sk-n">${n >= of ? "Reached" : `${n} of ${of}`}</span><span class="bar thin"><i style="width:${100 * part}%"></i></span>`;
  if (open && !openD.has("seen-tweek")) openD.add("seen-tweek").add("tweek");
  return `<section class="card targets"><h2>Targets</h2>
    ${more("tweek", head("This week", w.n, w.of), () => `${w.rows.map(goalRow).join("")}<p class="soft">${w.n >= w.of ? "Week reached. Anything more is a bonus." : "Set for about five good days, so two bad ones don't break it."}</p><button class="btn sm quiet" data-act="gentle" data-key="wk:${w.wk}">${w.gentle ? "Back to the full target" : "Hard week? Halve it"}</button>`, "sk")}
    ${more("tmonth", head(m.name, md, m.goals.length, m.goals.reduce((a, g) => a + g.n / g.of, 0) / m.goals.length), () => `<p class="goal">${m.theme}</p>${m.goals.map(goalRow).join("")}${m.late.length ? more("tlate", "Still open from before", () => `<p class="soft">Oldest first. They keep moving as you tick things off.</p>${m.late.slice(0, 4).map(goalRow).join("")}`) : ""}${area_("mon:" + m.key, "One thing I want this month", "", 2)}`, "sk")}</section>`;
}

/* a skill is finished when there's something to show for it, not when a box is ticked */
const proofOf = sid => { const k = Store.get("sk:" + sid) || {}, url = ((Store.get("pf:" + sid) || {}).text || "").trim(); return { url, built: !!(k.built || url), said: !!k.said }; };

/* ---------- small pieces ---------- */
const VIEWS = { today: "Today", skills: "AI Skills", gre: "GRE", projects: "Projects", masters: "Master's", progress: "Progress" };
let view = "today", area = "all", openD = new Set(), editing = "", flash = null;
const dot = a => `<span class="dot c${AREAS[a].slot}"></span>`;
const box = (on, act, attrs, label) => `<button class="box${on ? " on" : ""}" data-act="${act}" ${attrs} role="checkbox" aria-checked="${on}" aria-label="${esc(label)}">${on ? icon("check") : ""}</button>`;
const more = (key, title, body, cls = "") => `<details class="${cls}" data-d="${esc(key)}" ${openD.has(key) ? "open" : ""}><summary>${title}</summary><div class="d-body">${openD.has(key) ? body() : ""}</div></details>`;
const area_ = (key, label, ph, rows = 3) => `<label class="field"><span>${label}</span><textarea data-save="${esc(key)}" rows="${rows}" placeholder="${esc(ph)}">${esc((Store.get(key) || {}).text || "")}</textarea></label>`;
const empty = t => `<p class="empty">${t}</p>`;

const linkRow = s => (s.links || []).length > 1 ? `<div class="links">${s.links.map(([n, u]) => `<a class="btn sm quiet" href="${link(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join("")}</div>` : "";
/* first: the one row that shows its details. Every other row on Today is just a name until you open it. */
function stepRow(id, date, inPlan, showWhere, first) {
  const sp = id[0] === "@", s = sp ? SPECIAL[id.slice(1)] : STEP[id], on = isDone(id, date), wait = !sp && !on && waitsFor(id), skipped = !sp && on && doneRec(id).skip, key = (inPlan ? "p-" : "s-") + id, live = inPlan && !on && date === today();
  const where = sp ? (s.area === "other" ? "Light day" : AREAS[s.area].name) : SKILLS[s.skill].name, u = link(s.url || (!sp && s.area !== "proj" && SKILLS[s.skill].res[0] || [])[2]);
  const open = s.tab ? `<button class="ib" data-act="go" data-v="${s.tab}" aria-label="Open ${esc(s.title)}">${icon("out")}</button>` : u ? `<a class="ib" href="${u}" target="_blank" rel="noopener" aria-label="Open the resource for ${esc(s.title)}">${icon("out")}</a>` : "";
  return `<li class="step${on ? " did" : ""}">
    ${box(on, "toggle", `data-id="${esc(id)}"`, s.title)}
    <div class="step-main">
      ${inPlan || showWhere ? `<div class="tag">${dot(s.area)}${esc(where)}</div>` : ""}${wait ? `<p class="sub">Comes after: ${esc(wait)}</p>` : skipped ? `<p class="sub">You already knew this</p>` : ""}
      ${more(key, `<span class="t">${esc(s.title)}</span>`, () => `
        ${s.detail ? `<p>${esc(s.detail)}</p>` : ""}
        ${live ? `<div class="row"><button class="btn sm" data-act="focus" data-id="${esc(id)}">${icon("play")} Start this one</button></div>` : ""}
        ${sp ? helpBox(id) : `${linkRow(s)}${helpBox(id)}${area_("n:" + id, "In my own words", "What did I learn? What still confuses me?")}`}
        ${live ? `<div class="row"><button class="btn sm quiet" data-act="swap" data-id="${esc(id)}">Swap it for something else</button><button class="btn sm quiet" data-act="drop" data-id="${esc(id)}">Not today</button>${sp ? "" : `<button class="btn sm quiet" data-act="know" data-id="${esc(id)}">I know this already</button>`}</div>` : ""}`, "plain")}
      ${first && s.detail ? `<p class="sub">${esc(s.detail)}</p>` : ""}
    </div>
    <div class="step-side">${inPlan ? "" : open}</div></li>`;
}

/* ---------- Today ---------- */
function vToday() {
  const t = today(), st = startDate(), early = t < st, date = early ? st : t, p = plan(date), shown = p.items;
  const row = inOrder(shown, date), left = row.filter(i => !isDone(i, date)), did = row.filter(i => isDone(i, date)), n = did.length, h = new Date().getHours();
  const hello = h < 4 ? "Still up" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening", ul = (a, f) => `<ul class="steps">${a.map((i, k) => stepRow(i, date, true, false, f && !k)).join("")}</ul>`;
  const mine = Store.all("task:").filter(x => !x.done || x.done === t).sort((a, b) => a.c - b.c);
  /* three rows at a time. The rest of the day is there, folded. */
  const list = `<section class="card"><h2>${early ? "How it begins" : left.length ? "Next up" : "Today"}</h2>${left.length ? ul(left.slice(0, 3), true) : `<p>All done. The evening is yours.</p>`}
    ${left.length > 3 ? more("rest", `${left.length - 3} more after that`, () => ul(left.slice(3))) : ""}${n ? more("didtoday", `Done today (${n})`, () => ul(did)) : ""}</section>`;
  const care = early ? "" : `<ul class="steps">${[["move", "Move for an hour"], ["me", "Two hours that are just mine"]].map(([k, x]) => `<li class="step${Store.get(k + ":" + t) ? " did" : ""}">${box(!!Store.get(k + ":" + t), "flag", `data-key="${k}:${t}"`, x)}<div class="step-main"><span class="t">${x}</span></div></li>`).join("")}</ul>`;
  const own = `<section class="card"><h2>${early ? "My own list" : "Just for me"}</h2>${care}${mine.length ? `<ul class="steps">${mine.map(x => `<li class="step${x.done ? " did" : ""}">${box(!!x.done, "task", `data-key="${esc(x.key)}"`, x.text)}<div class="step-main"><span class="t">${esc(x.text)}</span></div><div class="step-side"><button class="ib" data-act="del" data-key="${esc(x.key)}" aria-label="Remove ${esc(x.text)}">${icon("x")}</button></div></li>`).join("")}</ul>` : ""}
    <form class="inline" data-form="task"><input name="text" required maxlength="200" placeholder="Anything else on your mind?" aria-label="Add something to your own list"><button class="btn">Add</button></form></section>`;

  if (early) {
    const d = daysBetween(t, st);
    return `<header class="hero"><p class="over">${nice(t)}</p><h1>${hello}, Arzoo</h1><p class="big">${plural(d, "day")} until Day 1</p>
      <p>You start on ${nice(st)}, with a full day. Nothing to do until then.</p>
      <button class="btn light" data-act="startnow">Start today instead</button></header>
      <section class="card"><h2>Get ready <small>only if you feel like it</small></h2><ul class="steps">${PREP.map(([x, u], i) => `<li class="step${Store.get("prep:" + i) ? " did" : ""}">${box(!!Store.get("prep:" + i), "flag", `data-key="prep:${i}"`, x)}<div class="step-main"><span class="t">${esc(x)}</span></div><div class="step-side">${u ? `<a class="ib" href="${link(u)}" target="_blank" rel="noopener" aria-label="Open the link for: ${esc(x)}">${icon("out")}</a>` : ""}</div></li>`).join("")}</ul></section>
      ${own}<h2 class="between">A look at Day 1</h2><div class="preview">${list}</div>`;
  }
  const warm = !n && !Store.get("recall:" + t) && dueCards().length; // one Start button: the warm-up leads straight into the first step
  const aim = Math.min(SIZES[p.size].aim, shown.length || 1), all = n === shown.length && n > 0, back = wasAway(t), got = did.map(i => i[0] === "@" ? Store.get(spKey(date, i.slice(1))) : doneRec(i)), mins = got.reduce((a, r) => a + (r.m || 0), 0);
  return `<header class="hero"><p class="over">${nice(t)} · Day ${daysBetween(st, t) + 1}</p><h1>${hello}, Arzoo</h1>
    <p class="big">${all ? "That's everything. Well done." : n ? `${n} done today` : back ? "Good to see you again" : "One thing at a time"}</p>
    <div class="bar" role="img" aria-label="${n} done, target ${aim}"><i style="width:${Math.min(100, 100 * n / aim)}%"></i></div>
    <p>${back && p.size === "rough" ? "Nothing piled up while you were away. Today is a short one." : all ? "The evening is yours." : n >= aim ? "Today's target is reached. Anything more is a bonus." : n >= 4 ? `That already counts as a good day. ${aim - n} more reaches today's target.` : n ? `Today's target is ${aim}. ${aim - n} to go.` : `Today's target is ${aim === 1 ? "one thing" : aim + " things"}.${aim > 4 ? " The first four matter most." : ""}`}</p>
    <div class="row">${left.length ? warm ? `<button class="btn light" data-act="recall">${icon("play")} Start with a warm-up</button><button class="btn ghost" data-act="startnext">Skip it</button>` : `<button class="btn light" data-act="startnext">${icon("play")} ${n ? "Start the next one" : "Start"}</button>` : ""}${back && p.size === "rough" ? `<button class="btn ghost" data-act="size" data-s="full">I'm up for more</button>` : ""}${mins ? `<span class="soft">${got.some(r => r.e) ? "About " : ""}${hrs(mins)} hours so far</span>` : ""}</div></header>
    ${more("size", `${SIZES[p.size].name}, ${SIZES[p.size].hint}. <b>Change</b>`, () => `<div class="sizes" role="radiogroup" aria-label="How much have you got today?">${Object.entries(SIZES).map(([k, s]) => `<button role="radio" aria-checked="${p.size === k}" class="${p.size === k ? "on" : ""}" data-act="size" data-s="${k}"><b>${s.name}</b><span>${s.hint}</span></button>`).join("")}</div>`, "daysize")}
    <div class="cols"><div>${warm ? "" : recallCard()}${list}${closingSoon() || backupNudge()}</div><div>${targetsCard()}${own}${treatCard()}</div></div>`;
}

/* a saved job that closes within three weeks gets one quiet line */
function closingSoon() {
  const t = today(), j = Store.all("job:").filter(x => x.status === "Saved" && x.when >= t && x.when <= shift(t, 21)).sort((a, b) => a.when.localeCompare(b.when))[0];
  return j ? `<p class="nudge">${esc(j.name)} closes on ${nice(j.when, { day: "numeric", month: "long" })}. <button class="btn sm quiet" data-act="go" data-v="projects">Open it</button></p>` : "";
}

/* ---------- Skills ---------- */
function skillBody(s) {
  const t = today(), left = s.ids.filter(i => !doneRec(i)), did = s.ids.filter(doneRec), k = Store.get("sk:" + s.id) || {}, rs = s.res.map(([kind, name, u, why]) => `<li><span class="kind">${esc(kind)}</span><a href="${link(u)}" target="_blank" rel="noopener">${esc(name)}</a>${why ? `<span class="why">${esc(why)}</span>` : ""}</li>`), pf = proofOf(s.id), lane = s.id === "gre" || SKILLS[s.id].track === "proj" ? "" : LANE_OF[s.id];
  const own = Store.all("res:").filter(r => r.skill === s.id), rows = a => `<ul class="steps">${a.map(i => stepRow(i, t, false)).join("")}</ul>`;
  return `<p class="goal"><b>You're there when:</b> ${esc(s.goal)}</p>
    <h4>Learn from</h4><ul class="res">${rs.slice(0, 3).join("")}
      ${own.map(r => `<li><span class="kind">Mine</span>${link(r.url) ? `<a href="${link(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : `<span>${esc(r.name)}</span>`}<button class="ib" data-act="del" data-key="${esc(r.key)}" aria-label="Remove ${esc(r.name)}">${icon("x")}</button></li>`).join("")}</ul>${rs.length > 3 ? more("allres-" + s.id, `${rs.length - 3} more if you want variety`, () => `<ul class="res">${rs.slice(3).join("")}</ul>`) : ""}
    ${more("addres-" + s.id, "Add a resource I found", () => `<form class="stack" data-form="res" data-skill="${s.id}"><input name="name" required maxlength="120" placeholder="Name" aria-label="Name"><input name="url" type="url" placeholder="Link (https://…)" aria-label="Link"><button class="btn">Add it</button></form>`)}
    <h4>${left.length ? "Next steps" : "All steps finished"}</h4>${rows(left.slice(0, 6))}
    ${left.length > 6 ? more("later-" + s.id, `Later (${left.length - 6})`, () => rows(left.slice(6))) : ""}
    ${did.length ? more("fin-" + s.id, `Finished (${did.length})`, () => rows(did)) : ""}
    <h4>How well do I know it?</h4><div class="levels" role="radiogroup" aria-label="My level in ${esc(s.name)}">${["New", "Heard of it", "Can follow", "Can do", "Can explain", "Can teach"].map((x, i) => `<button role="radio" aria-checked="${(k.level || 0) === i}" class="${(k.level || 0) === i ? "on" : ""}" data-act="level" data-s="${s.id}" data-n="${i}">${x}</button>`).join("")}</div>
    <div class="proof"><span>A skill is finished when:</span>${[["built", "I built something with it"], ["said", "I explained it out loud"]].map(([f, x]) => `<div class="tick">${box(pf[f], "proof", `data-s="${s.id}" data-f="${f}"`, x)}<span>${x}</span></div>`).join("")}</div>
    ${area_("skn:" + s.id, "My notes", "Ideas, questions, things to look up")}
    ${lane && left.length && activeSkill(lane) !== s.id ? `<button class="btn sm" data-act="pin" data-s="${s.id}">Put this skill next in my daily list</button>` : ""}`;
}
function skillCard(id, open) {
  const s = SKILLS[id], p = progress(s), k = proofOf(id), fin = p.n === p.all && k.built && k.said, key = "skill-" + id;
  if (open && !openD.has("seen-" + key)) { openD.add("seen-" + key); openD.add(key); }
  return `<section class="card skill">${more(key, `<span class="sk-name">${dot(LANES[LANE_OF[id]].area)}${esc(s.name)}</span><span class="sk-n">${fin ? "Finished" : p.n === p.all ? "Show it off to finish" : `${p.n} of ${p.all}`}</span><span class="bar thin c${AREAS[LANES[LANE_OF[id]].area].slot}"><i style="width:${p.pct}%"></i></span>`, () => skillBody(s), "sk")}</section>`;
}
function vSkills() {
  const tr = ["apps", "ml", "infra", "data", "dsa", "robot"], now = [...new Set(Object.keys(LANES).map(activeSkill))];
  const learnt = Object.values(SKILLS).filter(s => tr.includes(s.track)), dn = learnt.reduce((a, s) => a + progress(s).n, 0);
  return `<header class="top"><h1>AI Skills</h1><p>Six tracks. One skill at a time in each, and the next one opens when you finish. ${dn ? `<b>${plural(dn, "step")} finished.</b>` : ""}</p></header>
    <input type="search" id="find" value="${esc(query)}" placeholder="Find a topic" aria-label="Find a topic"><div id="found">${foundList()}</div>
    <div id="tracks" ${query ? "hidden" : ""}><div class="chips" role="group" aria-label="Show a track"><button class="${area === "all" ? "on" : ""}" data-act="area" data-a="all">All</button>${tr.map(a => `<button class="${area === a ? "on" : ""}" data-act="area" data-a="${a}">${dot(a)}${AREAS[a].name}</button>`).join("")}</div>
    ${tr.filter(a => area === "all" || a === area).map(a => {
      const ids = Object.entries(LANES).filter(([, l]) => l.area === a).flatMap(([l]) => laneSkills(l)), cur = ids.filter(i => now.includes(i)), rest = ids.filter(i => !now.includes(i) && progress(SKILLS[i]).pct < 100), old = ids.filter(i => progress(SKILLS[i]).pct === 100);
      return `<div class="track"><h2>${dot(a)}${AREAS[a].name}</h2>${cur.length ? `<h3>Now</h3>${cur.map(i => skillCard(i)).join("")}` : ""}${rest.length ? `<h3>Next</h3>${rest.map(i => skillCard(i)).join("")}` : ""}${old.length ? `<h3>Steps finished</h3>${old.map(i => skillCard(i)).join("")}` : ""}</div>`;
    }).join("")}</div>`;
}

/* ---------- GRE ---------- */
const WHY = ["Didn't know it", "Careless", "Too slow"];
function vGre() {
  const words = Store.all("word:").sort((a, b) => b.c - a.c), hard = words.filter(w => !w.ok), miss = Store.all("miss:").sort((a, b) => b.c - a.c), open = miss.filter(m => !m.ok), why = WHY.map(w => [w, miss.filter(m => m.why === w).length]).sort((a, b) => b[1] - a[1])[0], sc = Store.all("score:").sort((a, b) => b.d.localeCompare(a.d));
  const n = Store.all("words:").reduce((a, x) => a + (x.n || 0), 0), q = flash && hard.find(w => w.key === flash.key);
  return `<header class="top"><h1>GRE</h1><p>One block a day, and ten minutes of words. Basics first, full tests from the summer.</p></header>${skillCard("gre", true)}
    <div class="cols"><section class="card">${wordsCard(n)}
      ${more("ownwords", `My own words${hard.length ? ` (${hard.length} to learn)` : ""}`, () => `${q ? `<div class="flash"><b>${esc(q.w)}</b>${flash.show ? `<p>${esc(q.m)}</p><div class="row"><button class="btn" data-act="knew" data-key="${esc(q.key)}">I knew it</button><button class="btn quiet" data-act="quiz">Show me another</button></div>` : `<button class="btn" data-act="reveal">Show the meaning</button>`}</div>` : hard.length ? `<button class="btn" data-act="quiz">Quiz me on ${plural(hard.length, "word")}</button>` : ""}
      <form class="stack" data-form="word"><input name="w" required maxlength="60" placeholder="Word" aria-label="Word"><input name="m" required maxlength="200" placeholder="Meaning, in your own words" aria-label="Meaning"><button class="btn">Save the word</button></form>
      ${words.length ? `<ul class="plainlist">${words.map(w => `<li><b>${esc(w.w)}</b> ${esc(w.m)} <button class="ib" data-act="del" data-key="${esc(w.key)}" aria-label="Remove ${esc(w.w)}">${icon("x")}</button></li>`).join("")}</ul>` : ""}`)}</section>
    <section class="card"><h2>Mistakes to redo <small>${open.length}</small></h2>${open.length ? `<ul class="steps">${open.map(m => `<li class="step">${box(false, "fixed", `data-key="${esc(m.key)}"`, "Got it right: " + m.q)}<div class="step-main"><span class="t">${esc(m.q)}</span><p class="sub">${esc(m.why)}${m.due && m.due > today() ? `. Back on ${nice(m.due, { day: "numeric", month: "short" })}` : ""}</p></div><div class="step-side"><button class="ib" data-act="del" data-key="${esc(m.key)}" aria-label="Remove this mistake">${icon("x")}</button></div></li>`).join("")}</ul>` : empty("Got one wrong? Save it here. It comes back in your warm-up until you've got it.")}
      <form class="stack" data-form="miss"><input name="q" required maxlength="300" placeholder="The question, or where to find it" aria-label="The question, or where to find it"><div class="chips" role="group" aria-label="Why did I miss it?">${WHY.map((w, i) => `<label class="pick"><input type="radio" name="why" value="${w}" ${i ? "" : "checked"}><span>${w}</span></label>`).join("")}</div><button class="btn">Save the mistake</button></form>
      ${miss.length > 4 ? `<p class="soft">Your most common reason: <b>${why[0].toLowerCase()}</b>, ${why[1]} of ${miss.length}.</p>` : ""}
      ${miss.length > open.length ? `<p class="soft">${plural(miss.length - open.length, "mistake")} fixed so far.</p>` : ""}
      <h2>Practice scores</h2>${sc.length ? `<ul class="plainlist">${sc.map(x => `<li><b>${nice(x.d, { day: "numeric", month: "short", year: "numeric" })}</b> Maths ${esc(x.q)}, verbal ${esc(x.v)} <button class="ib" data-act="del" data-key="${esc(x.key)}" aria-label="Remove this score">${icon("x")}</button></li>`).join("")}</ul>` : empty("Leave this empty for now. Full tests come after the basics.")}
      ${more("addscore", "Add a score", () => `<form class="stack" data-form="score"><input name="d" type="date" required value="${today()}" aria-label="Date"><input name="q" type="number" min="130" max="170" required placeholder="Maths (130–170)" aria-label="Maths score"><input name="v" type="number" min="130" max="170" required placeholder="Verbal (130–170)" aria-label="Verbal score"><button class="btn">Save the score</button></form>`)}</section></div>`;
}

/* ---------- Projects ---------- */
const PF = [["name", "Name", "text", 1], ["what", "What does it do, in one sentence?", "text", 1], ["status", "Where is it?", ["Idea", "Building", "Live", "Paused"]], ["repo", "Code link", "url"], ["live", "Live link", "url"], ["how", "How does it work?", "area"], ["hard", "What was hard, and how did I fix it?", "area"], ["next", "What would I improve?", "area"]];
const CF = [["name", "College or programme", "text", 1], ["country", "Country", "text"], ["status", "How do I feel about it?", ["Curious", "Shortlist", "Applying", "No"]], ["test", "Tests it asks for", "text"], ["when", "When applications close", "text"], ["cost", "Rough cost", "text"], ["link", "Link", "url"], ["notes", "What I found out", "area"]];
const JF = [["name", "Job and company", "text", 1], ["status", "Where is it?", ["Saved", "Applied", "Interviewing", "Offer", "Closed"]], ["when", "Closes on", "date"], ["link", "Link", "url"], ["who", "Who could refer or recommend me?", "text"], ["fit", "Why me? Three reasons", "area"], ["notes", "Next step", "area"]];
function recForm(kind, F, r, btn) {
  return `<form class="stack" data-form="${kind}" ${r ? `data-key="${esc(r.key)}"` : ""}>${F.map(([n, l, t, req]) => `<label class="field"><span>${l}</span>${Array.isArray(t) ? `<select name="${n}">${t.map(o => `<option ${r && r[n] === o ? "selected" : ""}>${o}</option>`).join("")}</select>` : t === "area" ? `<textarea name="${n}" rows="2">${esc(r ? r[n] : "")}</textarea>` : `<input name="${n}" type="${t}" ${req ? "required" : ""} value="${esc(r ? r[n] : "")}">`}</label>`).join("")}<div class="row"><button class="btn">${btn}</button>${r ? `<button type="button" class="btn quiet" data-act="edit" data-key="">Cancel</button>` : ""}</div></form>`;
}
function recCard(r, F, kind) {
  if (editing === r.key) return `<div class="rec">${recForm(kind, F, r, "Save changes")}</div>`;
  return `<div class="rec"><div class="rec-h"><b>${esc(r.name)}</b><span class="pill">${esc(r.status)}</span></div>${F.filter(([n]) => !["name", "status"].includes(n) && r[n]).map(([n, l, t]) => `<p><span class="lab">${l}</span> ${t === "url" ? (link(r[n]) ? `<a href="${link(r[n])}" target="_blank" rel="noopener">Open</a>` : esc(r[n])) : t === "date" ? nice(r[n]) : esc(r[n]).replace(/\n/g, "<br>")}</p>`).join("")}<div class="row"><button class="btn sm quiet" data-act="edit" data-key="${esc(r.key)}">Edit</button><button class="btn sm quiet" data-act="del" data-key="${esc(r.key)}">Remove</button></div></div>`;
}
function vProjects() {
  const live = r => r.status !== "Closed", jb = Store.all("job:").sort((a, b) => (a.when || "9").localeCompare(b.when || "9")), pr = Store.all("proj:").sort((a, b) => b.c - a.c), lg = Store.all("log:").sort((a, b) => b.c - a.c), shown = Object.values(SKILLS).filter(s => proofOf(s.id).url);
  return `<header class="top"><h1>Projects</h1><p>Things you built and can explain. This is what you show people.</p></header><h2 class="between">Main project</h2>${skillCard("nova", true)}<h2 class="between">Also building</h2>${["films", "carlab", "tinydb", "opensource", "experiments"].map(x => skillCard(x)).join("")}${shown.length ? `<section class="card"><h2>What I can show</h2><ul class="plainlist">${shown.map(s => `<li><b>${esc(s.name)}</b> ${link(proofOf(s.id).url) ? `<a href="${link(proofOf(s.id).url)}" target="_blank" rel="noopener">Open</a>` : esc(proofOf(s.id).url)}</li>`).join("")}</ul></section>` : ""}
    <div class="cols"><section class="card"><h2>My projects</h2>${pr.length ? pr.map(r => recCard(r, PF, "proj")).join("") : empty("Add anything you've made, even if it's small. Filling in the last three boxes is interview practice.")}
      ${more("addproj", "Add a project", () => recForm("proj", PF, null, "Add project"))}</section>
    <section class="card"><h2>Jobs I want</h2>${jb.filter(live).map(r => recCard(r, JF, "job")).join("") || empty("Seen a job you like? Save it here. Only you can see this.")}
      ${jb.some(r => !live(r)) ? more("oldjobs", `Closed (${jb.filter(r => !live(r)).length})`, () => jb.filter(r => !live(r)).map(r => recCard(r, JF, "job")).join("")) : ""}${more("addjob", "Add a job", () => recForm("job", JF, null, "Add job"))}</section>
    <section class="card"><h2>Work log</h2><p class="soft">What you did at work and what changed because of it. Keep confidential details out. It's saved privately on your devices.</p>
      <form class="stack" data-form="log"><textarea name="text" rows="2" required placeholder="What did I do, and why did it matter?" aria-label="What did I do, and why did it matter?"></textarea><button class="btn">Save</button></form>
      ${lg.length ? `<ul class="plainlist">${lg.slice(0, openD.has("logall") ? 999 : 12).map(x => `<li><b>${nice(x.d, { day: "numeric", month: "short" })}</b> ${esc(x.text)} <button class="ib" data-act="del" data-key="${esc(x.key)}" aria-label="Remove this entry">${icon("x")}</button></li>`).join("")}</ul>${lg.length > 12 ? more("logall", "Show everything", () => "") : ""}` : ""}</section></div>`;
}

/* ---------- Master's ---------- */
function vMasters() {
  const c = Store.all("col:").sort((a, b) => b.c - a.c);
  return `<header class="top"><h1>Master's</h1><p>This can wait. There are no deadlines here, just a place to save what you come across.</p></header>
    <div class="cols"><section class="card"><h2>Places I'm looking at</h2>${c.length ? c.map(r => recCard(r, CF, "col")).join("") : empty("Heard of a country or college you like? Save it here before you forget it.")}
      ${more("addcol", "Add a place", () => recForm("col", CF, null, "Add place"))}</section>
    <div><section class="card"><h2>What do I want?</h2>${MASTERS_Q.map(([k, q]) => area_("mq:" + k, q, "", 2)).join("")}</section>
    <section class="card"><h2>Good to have ready</h2><ul class="steps">${COLLECT.map((x, i) => `<li class="step${Store.get("collect:" + i) ? " did" : ""}">${box(!!Store.get("collect:" + i), "flag", `data-key="collect:${i}"`, x)}<div class="step-main"><span class="t">${esc(x)}</span></div></li>`).join("")}</ul></section></div></div>`;
}

/* ---------- Progress ---------- */
function vProgress() {
  const t = today(), by = totals(), wk = monday(t), days = [...Array(7)].map((_, i) => shift(wk, i)), sum = {}; let total = 0;
  days.forEach(d => by[d] && Object.entries(by[d]).forEach(([a, m]) => a === "all" ? total += m : sum[a] = (sum[a] || 0) + m));
  const rows = Object.keys(AREAS).filter(a => sum[a]), max = Math.max(1, ...rows.map(a => sum[a])), steps = Store.all("done:").filter(x => STEP[x.key.slice(5)] && !x.skip), shown = Object.keys(by).length;
  const weeks = [...Array(8)].map((_, i) => shift(wk, -7 * (7 - i))).map(w => ({ w, m: [...Array(7)].reduce((a, _, i) => a + ((by[shift(w, i)] || {}).all || 0), 0) })), wmax = Math.max(60, ...weeks.map(x => x.m));
  const cells = [...Array(84)].map((_, i) => shift(wk, i - 77)), lv = m => !m ? 0 : m < 90 ? 1 : m < 240 ? 2 : m < 420 ? 3 : 4;
  const recent = steps.sort((a, b) => Store.d[b.key][1] - Store.d[a.key][1]).slice(0, 12), imp = Store.get("imported"), rk = "rev:" + wk, sd = d => nice(d, { day: "numeric", month: "short" });
  const notes = Store.all("note:").sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  return `<header class="top"><h1>Progress</h1><p>Look how much you've done.</p></header>
    ${targetsCard(true)}
    <div class="tiles"><div><b>${hrs(total)}</b><span>hours this week${entries().some(e => e.e && e.d >= wk) ? ", roughly" : ""}</span></div><div><b>${steps.length}</b><span>steps finished</span></div><div><b>${shown}</b><span>days you showed up</span></div><div><b>${stuck()}</b><span>things that stuck</span></div></div>
    <div class="cols"><section class="card"><h2>This week by area</h2>${rows.length ? `<div class="hb">${rows.map(a => `<div class="hb-r" tabindex="0" data-tip="${esc(AREAS[a].name)}: ${hrs(sum[a])} hours"><span>${AREAS[a].name}</span><div><i class="c${AREAS[a].slot}" style="width:${100 * sum[a] / max}%"></i></div><b>${hrs(sum[a])} h</b></div>`).join("")}</div>` : empty("Tick something off and it shows up here.")}
      ${more("addmins", "Add time I forgot to log", () => `<form class="stack" data-form="mins"><input name="d" type="date" required max="${t}" value="${t}" aria-label="Date"><select name="a" aria-label="Area">${Object.entries(AREAS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}</select><input name="m" type="number" min="5" max="900" step="5" required placeholder="Minutes" aria-label="Minutes"><button class="btn">Add time</button></form>`)}</section>
    <section class="card"><h2>Hours each week</h2><div class="vb">${weeks.map((x, i) => `<div tabindex="0" data-tip="Week of ${sd(x.w)}: ${hrs(x.m)} hours"><b>${i === 7 || (x.m && x.m === wmax) ? hrs(x.m) : ""}</b><i style="height:${x.m ? Math.max(3, 100 * x.m / wmax) : 0}%"></i><span>${i % 2 ? sd(x.w) : ""}</span></div>`).join("")}</div>
      ${more("wktable", "See it as a table", () => `<table><tr><th>Week of</th><th>Hours</th></tr>${weeks.map(x => `<tr><td>${sd(x.w)}</td><td>${hrs(x.m)}</td></tr>`).join("")}</table>`)}</section></div>
    <section class="card"><h2>Days you showed up <small>last 12 weeks</small></h2><div class="heat">${cells.map(d => d > t ? `<i class="fut"></i>` : `<i class="h${lv((by[d] || {}).all)}" data-tip="${sd(d)}: ${(by[d] || {}).all ? hrs(by[d].all) + " hours" : "a rest day"}"></i>`).join("")}</div><p class="soft key">Less ${[0, 1, 2, 3, 4].map(n => `<i class="h${n}"></i>`).join("")} More. Gaps are fine. Coming back is what counts.</p></section>
    <div class="cols"><section class="card"><h2>Look back at this week</h2>${area_(rk + ":good", "What went well?", "", 2)}${area_(rk + ":hard", "What was hard, and why?", "", 2)}${area_(rk + ":next", "One thing I want from next week", "", 2)}
      ${(() => { const old = [...new Set(Store.all("rev:").filter(x => x.text && !x.key.startsWith(rk)).map(x => x.key.split(":")[1]))].sort().reverse(); return old.length ? more("oldrev", `Earlier weeks (${old.length})`, () => old.map(w => `<div class="rec"><b>Week of ${sd(w)}</b>${[["good", "Went well"], ["hard", "Was hard"], ["next", "Wanted next"]].map(([f, l]) => { const x = Store.get(`rev:${w}:${f}`); return x && x.text ? `<p><span class="lab">${l}</span> ${esc(x.text)}</p>` : ""; }).join("")}</div>`).join("")) : ""; })()}</section>
    <section class="card"><h2>What I've learned lately</h2>${recent.length ? `<ul class="plainlist">${recent.map(x => { const s = STEP[x.key.slice(5)]; return `<li>${dot(s.area)}<b>${esc(s.title)}</b> <span class="soft">${esc(SKILLS[s.skill].name)}, ${sd(x.d)}</span></li>`; }).join("")}</ul>` : empty("Your finished steps appear here.")}</section></div>
    ${voiceCard()}<section class="card"><h2>Notes</h2><form class="stack" data-form="note"><textarea name="text" rows="2" required placeholder="A thought worth keeping" aria-label="A thought worth keeping"></textarea><button class="btn">Save note</button></form>${notes.length ? more("notes", `All notes (${notes.length})`, () => `<ul class="plainlist">${notes.map(x => `<li>${x.d ? `<b>${sd(x.d)}</b> ` : ""}${esc(x.text).replace(/\n/g, "<br>")} <button class="ib" data-act="del" data-key="${esc(x.key)}" aria-label="Remove this note">${icon("x")}</button></li>`).join("")}</ul>`) : ""}
      ${imp ? `<p class="soft">Brought over from the old site: ${plural(imp.hours, "hour")}, ${plural(imp.notes, "note")} and ${plural(imp.levels, "skill level")}.</p>` : ""}</section>`;
}

/* ---------- Settings ---------- */
const SYNC_TEXT = { off: "Off. Your data is only in this browser.", wait: "Connecting…", ok: "On. Your devices match.", offline: "You're offline. It will catch up when you're back.", error: "Couldn't sync just now. Your data is safe here, and it will try again.", full: "The site's storage is full, so this new code can't be added. Your data is safe in this browser.", setup: "Your code is saved, but the site's storage isn't connected yet. Your data is safe in this browser." };
function vSettings() {
  const code = Sync.code(), th = (Store.get("set:theme") || {}).v || "light", ol = (Store.get("oldlevels") || {}).list;
  return `<header class="top"><h1>Settings</h1></header><div class="cols"><section class="card"><h2>Phone and laptop</h2><p class="status s-${Store.status}">${SYNC_TEXT[Store.status]}</p>
    ${code ? `<p>Type this code on your other device:</p><p class="code">${code}</p><p class="soft">Treat it like a password. Anyone with it can see your data.</p><div class="row"><button class="btn sm" data-act="copy">Copy code</button><button class="btn sm" data-act="syncnow">Sync now</button><button class="btn sm quiet" data-act="codeoff">Turn off on this device</button></div>`
    : `<p>On your first device, make a code. On the second, type the same code. Everything is scrambled before it leaves your device.</p><button class="btn" data-act="newcode">Make a code</button><form class="stack" data-form="code"><label class="field"><span>I already have a code</span><input name="code" required autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX"></label><button class="btn">Use this code</button></form>`}</section>
    <section class="card"><h2>Look</h2><div class="chips">${[["light", "Light"], ["dark", "Dark"], ["auto", "Match my device"]].map(([k, x]) => `<button class="${th === k ? "on" : ""}" data-act="theme" data-t="${k}">${x}</button>`).join("")}</div>
    <h2>Start date</h2><form class="inline" data-form="start"><input name="date" type="date" required value="${startDate()}" aria-label="Start date"><button class="btn">Save</button></form>
    <h2>Backup</h2><p class="soft">Download a copy now and then, just in case. Voice recordings aren't included. They stay on the device you made them on.</p><div class="row"><button class="btn" data-act="export">Download a backup</button><label class="btn quiet">Load a backup<input type="file" accept="application/json,.json" data-file hidden></label></div>${localStorage.getItem(OLD_KEY) ? `<p class="soft">Everything from the old site is still in this browser.</p><button class="btn sm quiet" data-act="exportold">Download the old site's data</button>` : ""}
    ${ol ? more("oldlv", "My levels on the old site", () => `<ul class="plainlist">${ol.map(x => `<li><b>${esc(x.name)}</b> ${esc(x.level)} out of ${esc(x.target)}</li>`).join("")}</ul>`) : ""}</section></div>`;
}

/* ---------- drawing ---------- */
const V = { today: vToday, skills: vSkills, gre: vGre, projects: vProjects, masters: vMasters, progress: vProgress, settings: vSettings };
let drawnFor = "";
/* half-written forms survive a redraw, a change of page and a refresh */
const DKEY = "arzooOS_drafts"; let drafts = {}; try { drafts = JSON.parse(localStorage.getItem(DKEY)) || {}; } catch { }
const formKey = f => ["code", "start"].includes(f.dataset.form) ? "" : [f.dataset.form, f.dataset.key || f.dataset.skill || ""].join("|");
const saveDrafts = () => { try { Object.keys(drafts).length ? localStorage.setItem(DKEY, JSON.stringify(drafts)) : localStorage.removeItem(DKEY); } catch { } };
const refill = root => root.querySelectorAll("form[data-form]").forEach(f => { const d = drafts[formKey(f)]; if (d) for (const n in d) if (f.elements[n]) f.elements[n].value = d[n]; });
function draw() {
  const a = document.activeElement, same = a && $("#main").contains(a) && a.dataset.act ? JSON.stringify(a.dataset) : "";
  $("#main").innerHTML = V[view](); drawnFor = today(); refill($("#main"));
  if (same) { const b = [...document.querySelectorAll("#main [data-act]")].find(x => JSON.stringify(x.dataset) === same); if (b) b.focus({ preventScroll: true }); }
  document.querySelectorAll("[data-nav]").forEach(b => { const on = b.dataset.nav === view; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  $("#sync").className = "syncdot s-" + Store.status; $("#sync").title = SYNC_TEXT[Store.status];
  document.title = (VIEWS[view] || "Settings") + " · Arzoo OS";
  const th = (Store.get("set:theme") || {}).v || "light"; document.documentElement.dataset.theme = th === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : th;
}
function go(v) { view = V[v] ? v : "today"; editing = ""; if (location.hash !== "#" + view) history.pushState(null, "", "#" + view); draw(); scrollTo(0, 0); }
const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && $("#main").contains(a); };
let waiting = false;
const redraw = () => typing() ? waiting = true : draw();

let toastT;
function toast(msg, undo) {
  const el = $("#toast"); (sheet.open ? sheet : document.body).append(el); el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button class="btn sm light">Undo</button>` : ""}`; el.classList.add("show");
  if (undo) el.querySelector("button").onclick = () => { undo(); el.classList.remove("show"); paint(); };
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), undo ? 7000 : 3000);
}
const YAY = ["Nice.", "Done!", "One more behind you.", "That counts.", "Look at you go.", "Yes!"];

/* ---------- focus timer ---------- */
const FKEY = "arzooOS_focus"; let F = null, beeped = false;
try { F = JSON.parse(localStorage.getItem(FKEY)); } catch { }
const saveF = () => F ? localStorage.setItem(FKEY, JSON.stringify(F)) : localStorage.removeItem(FKEY);
const stepOf = id => id === "break" ? { title: "Break", detail: "Stand up, drink some water, look out of a window.", area: "other" } : id[0] === "@" ? SPECIAL[id.slice(1)] : STEP[id];
/* minutes really spent, without the pauses */
const runMs = () => F.left != null ? 0 : Math.max(0, Math.min(Date.now(), F.end) - F.run), spent = () => Math.max(1, Math.round(((F.acc || 0) + (F.run ? runMs() : 0)) / 60e3));
const hold = () => { F.acc = (F.acc || 0) + (F.run ? runMs() : 0); F.run = Date.now(); };
function focusOn(id, len) { F = { id, len, run: Date.now(), acc: 0, end: Date.now() + len * 60e3, date: today() >= startDate() ? today() : startDate() }; beeped = false; saveF(); S = { kind: "focus" }; drawSheet(); tick(); }
function beep() { try { const c = new AudioContext(); [0, .25, .5].forEach(t => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(.12, c.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + .2); o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + .2); }); } catch { } }
let dockSig = "";
const clock = ms => { const sec = Math.ceil(Math.max(0, ms) / 1000); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; };
const leftMs = () => F.left != null ? F.left : Math.max(0, F.end - Date.now());
function tick() {
  const el = $("#dock"), s = F && stepOf(F.id); if (F && !s) { F = null; saveF(); }
  const big = S && (S.kind === "focus"), over = F && leftMs() <= 0;
  if (F) {
    if (over && !beeped) { beeped = true; beep(); if (big) drawSheet(); }
    document.title = `${over ? "Time's up" : clock(leftMs())} · ${s.title}`;
    document.querySelectorAll("[data-clock]").forEach(x => x.textContent = clock(leftMs()));
  }
  const sig = F && !big ? [F.id, F.left != null, over].join() : "";
  if (sig === dockSig) return;
  dockSig = sig; el.hidden = !sig; document.body.classList.toggle("docked", !!sig);
  el.innerHTML = sig ? `<div class="dk-t"><b>${esc(s.title)}</b><span>${over ? "Time's up" : F.left != null ? "Paused" : F.id === "break" ? "Enjoy it" : "Just this one thing"}</span></div><time data-clock>${clock(leftMs())}</time><div class="row"><button class="btn sm light" data-act="fopen">Open</button><button class="btn sm ghost" data-act="fpause">${F.left != null ? "Carry on" : "Pause"}</button><button class="ib" data-act="fstop" aria-label="Close the timer">${icon("x")}</button></div>` : "";
}
setInterval(() => { tick(); Voice.tick(); if (drawnFor && drawnFor !== today()) redraw(); }, 1000);

/* ---------- actions ---------- */
const planEdit = f => { const t = today(), p = plan(t); f(p); savePlan(t, p); };
const ACT = {
  go: b => go(b.dataset.v),
  toggle(b) { const id = b.dataset.id, t = today(), was = isDone(id, t); if (view === "today" && t < startDate()) return toast(`These open on ${nice(startDate(), { day: "numeric", month: "long" })}.`); toggle(id, t, !was && F && F.id === id ? spent() : 0); if (!was) { if (F && F.id === id) { F = null; saveF(); tick(); } toast(YAY[Math.floor(Math.random() * YAY.length)], () => { if (isDone(id, t)) toggle(id, t); }); } },
  know(b) {
    const id = b.dataset.id, t = today(), old = plan(t); Store.put("done:" + id, { d: t, m: 0, a: STEP[id].area, skip: true });
    const p = { size: old.size, items: [...old.items] }, nx = nextStep(STEP[id].lane, new Set(p.items)), at = p.items.indexOf(id); if (at >= 0) nx ? p.items[at] = nx : p.items.splice(at, 1); savePlan(t, p);
    toast("Good. Here's the next one.", () => { Store.del("done:" + id); savePlan(t, old); });
  },
  task(b) { const k = b.dataset.key, v = Store.get(k); if (v) Store.put(k, { ...v, done: v.done ? "" : today() }); },
  gentle(b) { const k = b.dataset.key; Store.get(k) ? Store.del(k) : Store.put(k, { gentle: true }); },
  flag(b) { const k = b.dataset.key; Store.get(k) ? Store.del(k) : Store.put(k, { done: true }); },
  size(b) { const t = today(), p = build(t, b.dataset.s); savePlan(t, p); openD.delete("size"); },
  swap(b) { const id = b.dataset.id; planEdit(p => { const skip = new Set(p.items), mine = STEP[id] ? STEP[id].lane : "", c = Object.keys(LANES).filter(l => l !== mine).map(l => nextStep(l, skip)).filter(Boolean); if (c.length) p.items[p.items.indexOf(id)] = c[Math.floor(Math.random() * c.length)]; }); },
  drop(b) { const t = today(), old = plan(t); planEdit(p => { p.items = p.items.filter(i => i !== b.dataset.id); }); toast("Off today's list. It'll come back another day.", () => savePlan(t, old)); },
  startnow() { const old = startDate(); Store.put("set:start", { date: today() }); toast("Day 1 is today. Let's go.", () => Store.put("set:start", { date: old })); },
  focus(b) { begin(b.dataset.id); return S && S.kind === "focus"; },
  area: b => { area = b.dataset.a; },
  level(b) { const k = "sk:" + b.dataset.s; Store.put(k, { ...(Store.get(k) || {}), level: +b.dataset.n }); },
  proof(b) { const k = "sk:" + b.dataset.s, f = b.dataset.f; if (f === "built" && proofOf(b.dataset.s).url) return toast("Your link is the proof. Clear the link to undo this."); const v = Store.get(k) || {}; Store.put(k, { ...v, [f]: !v[f] }); },
  pin(b) { const s = b.dataset.s; Store.put("pin:" + LANE_OF[s], { skill: s }); toast(`${SKILLS[s].name} is next. You'll see it in new daily lists.`); },
  del(b) { const k = b.dataset.key, v = Store.get(k); Store.del(k); toast("Removed.", () => Store.put(k, v)); },
  edit: b => { if (!b.dataset.key) { delete drafts[["proj", editing].join("|")]; delete drafts[["col", editing].join("|")]; delete drafts[["job", editing].join("|")]; saveDrafts(); } editing = b.dataset.key; },
  quiz() { const h = Store.all("word:").filter(w => !w.ok), o = h.filter(w => !flash || w.key !== flash.key), l = o.length ? o : h; flash = l.length ? { key: l[Math.floor(Math.random() * l.length)].key } : null; },
  reveal: () => { flash.show = true; },
  knew(b) { const v = Store.get(b.dataset.key); Store.put(b.dataset.key, { ...v, ok: true }); flash = null; },
  fixed(b) { const k = b.dataset.key, v = Store.get(k); gradeMiss(k, true); const r = Store.get(k); toast(r.ok ? "Fixed. That one's yours now." : `Good. It comes back on ${nice(r.due, { day: "numeric", month: "long" })}.`, () => Store.put(k, v)); },
  theme: b => Store.put("set:theme", { v: b.dataset.t }),
  newcode: () => Sync.setCode(Sync.newCode()),
  codeoff: () => { Sync.setCode(""); toast("Sync is off here. Your data is still on this device."); },
  syncnow: () => { Sync.run(); toast("Checking your other devices…"); },
  copy() { navigator.clipboard.writeText(Sync.code()).then(() => toast("Copied."), () => toast("Couldn't copy. Type it instead.")); return true; },
  export: () => { localStorage.setItem(BACKUP, Date.now()); setTimeout(paint); download(`arzoo-os-${today()}.json`, JSON.stringify({ app: "arzoo-os", v: 9, data: Store.d })); return true; },
  exportold: () => { download("arzoo-os-old-site.json", localStorage.getItem(OLD_KEY)); return true; }
};
function download(name, text) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

const FORM = {
  task: f => Store.put("task:" + uid(), { text: f.text, c: Date.now(), done: "" }),
  res: (f, el) => Store.put("res:" + uid(), { name: f.name, url: f.url, skill: el.dataset.skill }),
  word: f => Store.put("word:" + uid(), { w: f.w, m: f.m, c: Date.now() }),
  miss: f => Store.put("miss:" + uid(), { q: f.q, why: f.why, c: Date.now() }),
  score: f => Store.put("score:" + uid(), { d: f.d, q: +f.q, v: +f.v }),
  mins: f => Store.put("mins:" + uid(), { d: f.d, a: f.a, m: +f.m }),
  log: f => Store.put("log:" + uid(), { d: today(), text: f.text, c: Date.now() }),
  note: f => Store.put("note:" + uid(), { d: today(), text: f.text }),
  start: f => { Store.put("set:start", { date: f.date }); toast("Start date saved."); },
  code: f => { const c = Sync.clean(f.code); c ? Sync.setCode(c) : toast("That code doesn't look right. It's 20 letters and numbers."); }
};
["proj", "col", "job"].forEach(k => FORM[k] = (f, el) => { const key = el.dataset.key || `${k}:${uid()}`; Store.put(key, { ...f, c: (Store.get(key) || {}).c || Date.now() }); editing = ""; });

document.addEventListener("click", e => {
  const n = e.target.closest("[data-nav]"); if (n) return go(n.dataset.nav);
  const b = e.target.closest("[data-act]"); if (!b) return;
  flush(); if (ACT[b.dataset.act](b) !== true && b.dataset.act !== "go") paint();
});
document.addEventListener("submit", e => {
  const el = e.target.closest("[data-form]"); if (!el) return; e.preventDefault(); flush(); const dk = formKey(el);
  const f = Object.fromEntries([...new FormData(el)].map(([k, v]) => [k, String(v).trim()]));
  if ([...el.querySelectorAll("[required]")].some(i => !i.value.trim())) return toast("Fill in the empty box first.");
  FORM[el.dataset.form](f, el); const kind = el.dataset.form; delete drafts[dk]; saveDrafts(); el.reset(); paint();
  const again = ["task", "word", "miss"].includes(kind) && $(`[data-form="${kind}"] input`); if (again) again.focus();
});
/* open sections keep their place, and only draw their contents when opened */
document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.d; if (!k || e.target.open === openD.has(k)) return; e.target.open ? openD.add(k) : openD.delete(k); if (e.target.open || k === "logall") paint(); }, true);

let pend = {}, pendT;
function flush() { clearTimeout(pendT); for (const k in pend) { const v = pend[k]; if (((Store.get(k) || {}).text || "") !== v) Store.put(k, { text: v }); } pend = {}; }
document.addEventListener("input", e => { const f = e.target.closest("form[data-form]"), dk = f && e.target.name && formKey(f); if (dk) { (drafts[dk] ||= {})[e.target.name] = e.target.value; saveDrafts(); } const k = e.target.dataset.save; if (k) { pend[k] = e.target.value; clearTimeout(pendT); pendT = setTimeout(flush, 500); } });
document.addEventListener("focusout", () => { flush(); setTimeout(() => { if (waiting && !typing()) { waiting = false; draw(); } }, 150); });
addEventListener("pagehide", flush);
document.addEventListener("change", async e => {
  if (!e.target.matches("[data-file]")) return;
  try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== "arzoo-os" || !j.data || typeof j.data !== "object" || Array.isArray(j.data)) throw 0; Store.merge(j.data); Sync.soon(); draw(); toast("Backup loaded. Anything newer on this device was kept."); } catch { toast("That file isn't an Arzoo OS backup."); }
});
/* tooltips */
const tip = $("#tip"), showTip = e => { const el = e.target.closest && e.target.closest("[data-tip]"); if (!el) { tip.hidden = true; return; } tip.textContent = el.dataset.tip; tip.hidden = false; const r = el.getBoundingClientRect(), w = tip.offsetWidth; tip.style.left = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + "px"; };
["pointerover", "focusin", "click"].forEach(t => document.addEventListener(t, showTip)); addEventListener("scroll", () => { tip.hidden = true; }, { passive: true });
/* the same site open in two tabs */
addEventListener("storage", e => { if (e.key === KEY && e.newValue) { try { if (Store.merge(JSON.parse(e.newValue))) redraw(); } catch { } } if (e.key === FKEY) { try { F = JSON.parse(e.newValue); } catch { F = null; } paint(); } });
addEventListener("popstate", () => { view = V[location.hash.slice(1)] ? location.hash.slice(1) : "today"; draw(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redraw);
