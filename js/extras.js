/* The full-screen parts: focus, quick recall, words. Also voice recordings, treats and search. */
const sheet = $("#sheet"), BACKUP = "arzooOS_backup", slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 70);
let S = null, query = "";
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- help on a step ---------- */
const HB = { "Arrays and hashing": "hash-table", "Two pointers": "array", "Sliding window": "array", "Prefix sums": "array", "Stack": "stack", "Binary search": "sorting-searching", "Linked lists": "linked-list", "Trees": "tree", "Heaps": "heap", "Backtracking": "recursion", "Tries": "trie", "Graphs": "graph", "1-D dynamic programming": "dynamic-programming", "Intervals and greedy": "interval", "Advanced graphs": "graph", "2-D dynamic programming": "dynamic-programming", "Maths and bits": "binary" };
Object.values(STEP).forEach(s => { const m = s.title.match(/^New pattern: (.+)/); if (m && HB[m[1]]) s.url = `https://www.techinterviewhandbook.org/algorithms/${HB[m[1]]}/`; });
const probsOf = s => s.skill !== "dsa" ? [] : s.title.startsWith("Read the arrays") ? ["Contains Duplicate"] : s.title === "Solve Valid Anagram and Two Sum" ? ["Valid Anagram", "Two Sum"] : [s.title.replace(/^Solve /, "")].filter(n => PROBLEMS[n]);
const patternOf = n => (DSA.find(([, l]) => l.split("|").includes(n)) || ["Arrays and hashing"])[0];
const speaks = s => SKILLS[s.skill].say || /out loud|explain|record|^Prove it|in (two|three) minutes|^Story \d|^Introduce yourself|^Defend your|^Say the cost/i.test(s.title);
const proofRow = s => { const k = proofOf(s.id); return `<div class="proof">${[["built", "I built something with it"], ["said", "I explained it out loud"]].map(([f, x]) => `<div class="tick">${box(!!k[f], "proof", `data-s="${s.id}" data-f="${f}"`, x)}<span>${x}</span></div>`).join("")}</div>`; };
const linksTo = l => `<div class="links">${l.map(n => `<a class="btn sm quiet" href="${link(PROBLEMS[n][0])}" target="_blank" rel="noopener">${esc(n)}</a>`).join("")}</div>`;
const notHard = p => (p === "Arrays and hashing" ? ["Contains Duplicate", "Valid Anagram", "Two Sum"] : []).concat(DSA.find(d => d[0] === p)[1].split("|")).filter(n => PROBLEMS[n][2] !== "Hard");
function helpBox(id) {
  if (id === "@words") return "";
  if (id === "@easy") return linksTo(Object.keys(PROBLEMS).filter(n => PROBLEMS[n][2] !== "Hard" && Object.values(STEP).some(s => s.skill === "dsa" && doneRec(s.id) && probsOf(s).includes(n))).slice(-6));
  if (id === "@say") { const l = SKILLS.inside.ids.filter(doneRec).slice(-3); return `<ul class="pts">${l.map(i => `<li>${esc(STEP[i].title)}</li>`).join("")}</ul>`; }
  const s = STEP[id]; if (!s) return "";
  const pr = probsOf(s), cue = (s.title.match(/^New pattern: (.+)/) || [])[1], redo = (s.title.match(/^Redo two from (.+)/) || [])[1], at = DSA.findIndex(d => d[0] === redo);
  return `${pr.map(n => more("pat-" + n, pr.length > 1 ? `Which pattern is ${esc(n)}?` : "Hint 1: which pattern is it?", () => `<p><b>${esc(patternOf(n))}.</b> Clue: ${esc(CUES[patternOf(n)][0])}</p>`) + more("hint-" + n, pr.length > 1 ? `Stuck on ${esc(n)}?` : "Hint 2: how to do it", () => `<p>${esc(PROBLEMS[n][3])}</p><a class="btn sm quiet" href="${yt(PROBLEMS[n][1])}" target="_blank" rel="noopener">Still stuck? Watch the video</a>`)).join("")}
    ${cue ? `<div class="cue"><p><b>Use it when you see:</b> ${esc(CUES[cue][0])}</p><p><b>Reach for:</b> ${esc(CUES[cue][1])}</p></div>` : ""}
    ${redo ? more("redo-" + redo, "Choose from these", () => at < 1 ? linksTo(notHard(redo)) : `<p class="soft">One of these</p>${linksTo(notHard(redo))}<p class="soft">And one from earlier</p>${linksTo(DSA.slice(0, at).map(([p], i) => { const l = notHard(p); return l[(at + i) % l.length]; }).slice(-5))}`) : ""}
    ${s.title.startsWith("Prove it: ") ? `<p><b>You're there when:</b> ${esc(SKILLS[s.skill].goal)}</p><label class="field"><span>Link to what I built</span><input data-save="pf:${s.skill}" maxlength="300" placeholder="GitHub, Colab, anywhere" value="${esc(proofOf(s.skill).url)}"></label>${proofRow(SKILLS[s.skill])}<p class="soft">Both, and the skill is finished.</p>` : ""}
    ${speaks(s) ? voiceBox(s) : ""}`;
}

/* ---------- voice recordings: kept in this browser only ---------- */
const Voice = {
  db: null, list: [], rec: null, step: "", from: 0, audio: null, playing: "",
  ok: () => !!(navigator.mediaDevices && window.MediaRecorder && window.indexedDB),
  open() {
    return new Promise(done => {
      if (!window.indexedDB) return done();
      const q = indexedDB.open("arzooOS_voice", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("clips", { keyPath: "id" });
      q.onerror = () => done();
      q.onsuccess = () => { this.db = q.result; const g = this.db.transaction("clips").objectStore("clips").getAll(); g.onsuccess = () => { this.list = g.result.sort((a, b) => a.at - b.at); done(); }; g.onerror = () => done(); };
    });
  },
  write(f) { return new Promise((ok, no) => { if (!this.db) return no(new Error("no storage")); const t = this.db.transaction("clips", "readwrite"); f(t.objectStore("clips")); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); },
  busy: false,
  async start(step) {
    if (this.busy) return; this.busy = true; this.hush(); let stream;
    if (this.rec) { const old = this.rec; await new Promise(ok => { this.after = ok; old.stop(); }); }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { this.busy = false; return toast(e.name === "NotFoundError" ? "I can't find a microphone on this device." : "The microphone is blocked. Allow it for this site, then try again."); }
    const rec = new MediaRecorder(stream), bits = [], from = Date.now();
    rec.ondataavailable = e => e.data.size && bits.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop()); this.rec = null;
      const secs = Math.round((Date.now() - from) / 1000), clip = { id: uid(), step, at: from, d: today(), secs, blob: new Blob(bits, { type: rec.mimeType }) };
      if (!clip.blob.size || secs < 1) { toast("That was too short to save."); if (this.after) { this.after(); this.after = null; } return paint(); }
      try { await this.write(s => s.put(clip)); this.list.push(clip); const pv = STEP[step]; if (pv && pv.title.startsWith("Prove it: ")) Store.put("sk:" + pv.skill, { ...(Store.get("sk:" + pv.skill) || {}), said: true }); toast("Saved. Listen back when you're ready."); } catch { toast("There's no room to save that recording."); }
      if (this.after) { this.after(); this.after = null; }
      paint();
    };
    this.rec = rec; this.step = step; this.from = from; this.busy = false; rec.start(); paint();
  },
  stop() { if (this.rec && this.rec.state !== "inactive") this.rec.stop(); },
  tick() { if (!this.rec) return; const ms = Date.now() - this.from; document.querySelectorAll("[data-rec]").forEach(x => x.textContent = clock(ms)); if (ms > 5 * 60e3) this.stop(); },
  hush() { if (this.audio) { this.audio.pause(); URL.revokeObjectURL(this.audio.src); } this.audio = null; this.playing = ""; },
  play(id) {
    const was = this.playing; this.hush(); if (was === id) return;
    const c = this.list.find(x => x.id === id); if (!c) return;
    this.audio = new Audio(URL.createObjectURL(c.blob)); this.playing = id;
    this.audio.onended = () => { this.hush(); paint(); }; this.audio.play().catch(() => { this.hush(); toast("This recording won't play here."); paint(); });
  }
};
const recBtn = (id, label) => { const on = Voice.rec && Voice.step === id; return `<button class="btn ${on ? "rec" : "quiet"}" data-act="${on ? "vstop" : "vrec"}" data-id="${esc(id)}">${icon(on ? "stop" : "mic")} ${on ? `Stop <span data-rec>${clock(Date.now() - Voice.from)}</span>` : label}</button>`; };
const clipRow = (c, label) => `<li class="clip"><button class="btn sm quiet" data-act="vplay" data-id="${c.id}">${icon(Voice.playing === c.id ? "stop" : "play")} ${Voice.playing === c.id ? "Stop" : "Play"}</button><span>${label ? `<b>${esc(label)}</b> ` : ""}${nice(c.d, { day: "numeric", month: "short" })}, ${clock(c.secs * 1000)}</span><button class="ib" data-act="vdel" data-id="${c.id}" aria-label="Delete this recording">${icon("x")}</button></li>`;
function voiceBox(s) {
  const mine = Voice.list.filter(c => c.step === s.id), on = Voice.rec && Voice.step === s.id, first = s.title === "What is an LLM? Record it again" ? Voice.list.find(c => c.step === BY_TITLE["What is an LLM?"]) : null, pts = POINTS[s.title];
  return `<div class="voice">${Voice.ok() ? `<div class="row"><button class="btn ${on ? "rec" : ""}" data-act="${on ? "vstop" : "vrec"}" data-id="${esc(s.id)}">${icon(on ? "stop" : "mic")} ${on ? `Stop <span data-rec>${clock(Date.now() - Voice.from)}</span>` : mine.length ? "Record it again" : "Record my answer"}</button><span class="soft">${on ? "Keep going. Two minutes is plenty." : "Two minutes, no notes. Only saved on this device."}</span></div>` : ""}
    ${mine.length || first ? `<ul class="clips">${first ? clipRow(first, "Your first try") : ""}${mine.map(c => clipRow(c)).join("")}</ul>` : ""}
    ${pts ? more("pts-" + s.id, "What a good answer mentions", () => `<ul class="pts">${pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`) : ""}</div>`;
}
function voiceCard() {
  const l = Voice.list; if (!l.length) return "";
  const name = c => STEP[c.step] ? STEP[c.step].title : "Recording";
  return `<section class="card"><h2>Hear yourself improve</h2><ul class="clips">${l.length > 1 ? clipRow(l[0], "First: " + name(l[0])) + clipRow(l[l.length - 1], "Latest: " + name(l[l.length - 1])) : clipRow(l[0], name(l[0]))}</ul>${l.length > 2 ? more("allclips", `All recordings (${l.length})`, () => `<ul class="clips">${[...l].reverse().map(c => clipRow(c, name(c))).join("")}</ul>`) : ""}</section>`;
}

/* ---------- quick recall: things you finished come back, further apart each time ---------- */
const GAP = [1, 4, 12, 35, 90];
const CARDS = [
  ...QUIZ.map(q => ({ ...q, id: "rc:m:" + slug(q.q), kind: "pick", step: BY_TITLE[q.step], wait: 1 })),
  ...Object.values(STEP).filter(s => !["gre", "proj"].includes(SKILLS[s.skill].track)).flatMap(s => {
    const p = s.title.startsWith("Solve ") ? probsOf(s) : [];
    if (s.skill === "dsa") return p.map(n => ({ id: "rc:c:" + slug(n), kind: "code", step: s.id, wait: 3, q: n }));
    if (s.title.endsWith("Record it again") || s.title.startsWith("Prove it: ")) return [];
    return [{ id: "rc:s:" + s.id, kind: "say", step: s.id, wait: 2, q: s.title }];
  })
];
const stuck = () => Store.all("rc:").filter(r => r.b >= 2).length + Store.all("gw:").filter(r => r.b >= 2).length;
const noteOf = id => ((Store.get("n:" + id) || {}).text || "").trim();
function dueCards() {
  const t = today(), seen = [], fresh = [];
  for (const c of CARDS) {
    const d = doneRec(c.step), r = Store.get(c.id); if (!d || d.skip) continue;
    if (c.kind === "say" && !POINTS[c.q] && noteOf(c.step).length < 15) continue; // only ask when there's an answer to check against
    if (r) { if (r.due <= t) seen.push([r.due, c]); } else if (daysBetween(d.d, t) >= c.wait) fresh.push([d.d, c]);
  }
  const by = (a, b) => a[0].localeCompare(b[0]), n = { code: 0, say: 0, pick: 0 }, max = { code: 2, say: 2, pick: 6 }, fit = c => n[c.kind]++ < max[c.kind];
  const old = seen.sort(by).map(x => x[1]), nw = mix(fresh).sort(by).map(x => x[1]), a = nw.filter(fit).slice(0, Math.max(3, 6 - old.length));
  Object.assign(n, { code: 0, say: 0, pick: 0 }); a.forEach(c => n[c.kind]++);
  const miss = Store.all("miss:").filter(m => !m.ok && (m.due || shift(iso(new Date(m.c)), 1)) <= t).sort((x, y) => (x.due || "").localeCompare(y.due || "")).slice(0, 2).map(m => ({ id: m.key, kind: "miss", q: m.q, why: m.why }));
  return [...old.filter(fit).slice(0, 6 - a.length), ...miss, ...a];
}
function recallCard() {
  const r = Store.get("recall:" + today()); const c = dueCards(); if (r) return `<p class="nudge">${icon("check")} Warm-up done: ${r.ok} of ${r.n} remembered.${c.length > 2 ? ` <button class="btn sm quiet" data-act="recall">A few more</button>` : ""}</p>`;
  if (!c.length) return "";
  return `<section class="card warm"><div><h2>Warm up</h2><p>${plural(c.length, "quick question")} on things you've learned. ${c.length > 3 ? "About three minutes." : "One minute."}</p></div><button class="btn" data-act="recall">Start</button></section>`;
}
const grade = (key, right, extra, gaps = GAP) => { const r = Store.get(key), was = (r && r.b) || 0, b = right ? Math.min(gaps.length - 1, was + 1) : Math.max(0, was - 1); Store.put(key, { ...(r || {}), ...(extra || {}), b, due: shift(today(), right ? gaps[b] : 1) }); };

const gradeMiss = (key, right) => { grade(key, right); const m = Store.get(key); if (m.b >= 3 && !m.ok) Store.put(key, { ...m, ok: true }); }; // right three times, further apart each time

/* ---------- words ---------- */
const WGAP = [1, 1, 4, 12, 35, 90], LOOKBACK = 40; // fewer new words when many are waiting, so reviews never pile up
const DECK = WORDSETS.flatMap((s, i) => s.words.map(([w, m, ex]) => ({ w, m, ex, set: i, key: "gw:" + w })));
function wordState() {
  const t = today(), fresh = DECK.filter(w => !Store.get(w.key)), due = DECK.filter(w => { const r = Store.get(w.key); return r && r.due <= t && r.d !== t; }).sort((a, b) => Store.get(a.key).due.localeCompare(Store.get(b.key).due));
  const did = DECK.filter(w => (Store.get(w.key) || {}).d === t).length, quota = due.length > 60 ? 0 : due.length > 45 ? 5 : 10;
  return { fresh, due, did, add: Math.min(fresh.length, Math.max(0, quota - did)) };
}
function wordsCard(old) {
  const s = wordState(), known = DECK.filter(w => (Store.get(w.key) || {}).b >= 2).length, met = DECK.length - s.fresh.length, set = s.fresh[0] && WORDSETS[s.fresh[0].set].name, extra = !s.add && !s.due.length;
  return `<h2>Words <small>${known + old} learned</small></h2>
    ${met > known ? `<p class="soft">${plural(met - known, "more word")} on the way. A word counts once you've remembered it on two different days.</p>` : ""}${s.fresh.length || s.due.length ? `<p>${extra ? "Today's words are done." : `${s.add ? `Next set: <b>${esc(set)}</b>. ` : ""}${s.due.length ? `${plural(Math.min(LOOKBACK, s.due.length), "word")} to look back at.` : ""}`}</p><div class="row"><button class="btn ${extra ? "quiet" : ""}" data-act="words">${extra ? "Learn 10 more" : s.add ? "Start today's words" : "Look back"}</button></div>` : `<p>You've learned the whole deck. Reviews will appear here when they're due.</p>`}
    <div class="bar thin c7" role="img" aria-label="${known} of ${DECK.length} words"><i style="width:${100 * known / DECK.length}%"></i></div>
    ${more("deck", `See all ${DECK.length} words`, () => WORDSETS.map(x => `<h4>${esc(x.name)}</h4><ul class="plainlist">${x.words.map(([w, m]) => `<li><b>${esc(w)}</b> ${esc(m)}</li>`).join("")}</ul>`).join(""))}`;
}
function startWords() {
  const s = wordState(), old = mix(s.due.slice(0, LOOKBACK)).map(w => ({ w, ask: true })), nw = s.fresh.slice(0, s.add || (s.due.length ? 0 : 10)), q = [...old];
  for (let i = 0; i < nw.length; i += 5) { const five = nw.slice(i, i + 5); five.forEach(w => q.push({ w, ask: false })); mix(five).forEach(w => q.push({ w, ask: true, isNew: true })); }
  if (!q.length) { S = null; wordsDone(1); return toast("No words waiting today."); }
  S = { kind: "words", q, i: 0, n: nw.length, at: Date.now() }; setWord();
}
/* finishing the words ticks today's row by itself */
const wordsDone = m => { const t = today(); if (t >= startDate() && plan(t).items.includes("@words") && !isDone("@words", t)) toggle("@words", t, m); };
/* Wrong options have to be fair: the same kind of word, never one that could also be right. */
const CLASH = ["equivocate obfuscate prevaricate", "ambiguous equivocal", "banal mundane pedestrian vapid", "corroborate substantiate attest", "gullible credulous", "nascent incipient inchoate fledgling", "impede hinder stymie hamper encumber thwart", "arcane enigmatic cryptic inscrutable esoteric recondite rarefied", "diatribe tirade harangue invective", "reticent taciturn laconic terse curt reserved", "imperturbable unflappable equable placid composed stolid impassive phlegmatic nonchalant insouciant dispassionate", "intransigent intractable obdurate recalcitrant refractory incorrigible adamant inflexible", "candid frank forthright ingenuous guileless artless", "ephemeral evanescent transient fleeting transitory", "commend laud extol acclaim exalt eulogize", "lethargic languid torpid listless sluggish", "propensity penchant predilection affinity bent", "sycophant toady acolyte", "opprobrium obloquy", "quandary conundrum quagmire imbroglio", "garish gaudy tawdry meretricious ostentatious"].map(x => x.split(" "));
const DULL = new Set("that with from very more than something someone things without not being having the and for too who what have into about much make made cause used causing person".split(" "));
const roots = m => m.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3 && !DULL.has(w)).map(w => w.slice(0, 5));
const kindOf = m => /^to /.test(m) ? "do" : /^(a|an|the|one|lack|great|money|public|loyalty|extreme|unwillingness) /.test(m) ? "thing" : "like";
/* the word as it appears in its example, endings included */
const inText = w => { const q = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); return new RegExp(`\\b(?:${q(w)}(?:s|es|d|ed|ing)?|${q(w + w.slice(-1))}(?:ed|ing)|${q(w.replace(/e$/, ""))}(?:ed|ing)|${q(w.replace(/y$/, ""))}(?:ied|ies))\\b`, "i"); };
function setWord() {
  const c = S.q[S.i]; S.pick = null; S.opts = null;
  if (!c) return wordsDone(Math.max(1, Math.min(30, Math.round((Date.now() - S.at) / 60e3))));
  if (!c.ask) return;
  /* first it asks for the meaning. From the second day it asks for the word itself, which is what the test does. */
  const no = new Set(CLASH.filter(g => g.includes(c.w.w)).flat()), mine = new Set(roots(c.w.m)), kind = kindOf(c.w.m), r = Store.get(c.w.key), far = DECK.filter(x => x.w !== c.w.w && x.m !== c.w.m && x.set !== c.w.set && !no.has(x.w) && !roots(x.m).some(y => mine.has(y)));
  const same = far.filter(x => kindOf(x.m) === kind), three = []; for (const x of [...mix(same), ...mix(far)]) if (three.length < 3 && !three.some(y => y.m === x.m || y.w === x.w)) three.push(x);
  c.gap = !c.isNew && !!r && inText(c.w.w).test(c.w.ex); S.right = c.gap ? c.w.w : c.w.m; S.opts = mix([S.right, ...three.map(x => c.gap ? x.w : x.m)]);
}

/* ---------- treats, backup, search ---------- */
const stepsTotal = () => Store.all("done:").filter(r => !r.skip).length + Store.all("sp:").length;
function treatCard() {
  const t = Store.get("treat"); if (!t) return `<section class="card">${more("treat", "Give yourself something to look forward to", () => `<form class="stack" data-form="treat"><input name="text" required maxlength="80" placeholder="A film, a favourite meal…" aria-label="Your treat"><label class="field"><span>When I finish</span><select name="goal"><option value="10">10 steps</option><option value="25" selected>25 steps</option><option value="50">50 steps</option><option value="100">100 steps</option></select></label><button class="btn">Set my treat</button></form>`)}</section>`;
  const n = Math.max(0, Math.min(t.goal, stepsTotal() - t.from)), won = n >= t.goal;
  return `<section class="card ${won ? "won" : ""}"><h2>${won ? "You earned it" : "Next treat"}</h2><p><b>${esc(t.text)}</b>${won ? "" : ` <span class="soft">${plural(t.goal - n, "step")} to go</span>`}</p>${won ? `<button class="btn light" data-act="treated">Enjoyed it. Set another</button>` : `<div class="bar" role="img" aria-label="${n} of ${t.goal} steps"><i style="width:${100 * n / t.goal}%"></i></div><button class="btn sm quiet" data-act="treatoff">Change it</button>`}</section>`;
}
function backupNudge() {
  if (Store.status === "ok" || entries().length < 15 || Date.now() - (+localStorage.getItem(BACKUP) || 0) < 14 * 864e5) return "";
  return `<p class="nudge">Your progress is only on this device. <button class="btn sm quiet" data-act="export">Save a copy</button></p>`;
}
function foundList() {
  const q = query.toLowerCase().trim(); if (q.length < 2) return "";
  const words = q.split(/\s+/), hit = Object.values(STEP).filter(s => { const t = `${s.title} ${s.detail} ${SKILLS[s.skill].name}`.toLowerCase(); return words.every(w => t.includes(w)); });
  hit.sort((a, b) => b.title.toLowerCase().includes(q) - a.title.toLowerCase().includes(q));
  return `<section class="card"><h2>${hit.length ? plural(hit.length, "step") + " found" : "Nothing found"}</h2>${hit.length ? `<ul class="steps">${hit.slice(0, 25).map(s => stepRow(s.id, today(), false, true)).join("")}</ul>${hit.length > 25 ? `<p class="soft">Showing the first 25. Add another word to narrow it down.</p>` : ""}` : empty("Try a shorter word.")}</section>`;
}

/* ---------- the full-screen sheet ---------- */
const topBar = (left, act, label) => `<div class="sh-top"><span class="tag">${left}</span><button class="btn sm quiet" data-act="${act}">${label}</button></div>`;
const optBtns = (opts, right, pick, act) => `<div class="opts">${opts.map((o, i) => `<button class="opt ${pick == null ? "" : o === right ? "right" : i === pick ? "wrong" : ""}" data-act="${act}" data-n="${i}" ${pick == null ? "" : "disabled"}>${esc(o)}${pick != null && o === right ? icon("check") : pick === i ? icon("x") : ""}</button>`).join("")}</div>`;
const SV = {
  focus() {
    const s = stepOf(F.id), rest = F.id === "break", over = leftMs() <= 0, st = STEP[F.id], u = st && !st.links.length ? link(st.url) : "", early = F.len === 5;
    return `${topBar(rest || !st ? (rest ? "Break" : "Focus") : dot(s.area) + esc(SKILLS[s.skill].name), "smin", "Make it small")}
      <h1 tabindex="-1">${esc(s.title)}</h1>${s.detail ? `<p class="lead">${esc(s.detail)}</p>` : ""}
      ${st ? linkRow(st) || (st.links[0] || u ? `<div class="links"><a class="btn quiet" href="${link(st.links[0] ? st.links[0][1] : u)}" target="_blank" rel="noopener">${icon("out")} Open it</a></div>` : "") : s.tab ? `<div class="links"><button class="btn quiet" data-act="sgo" data-v="${s.tab}">${icon("out")} Open it</button></div>` : ""}
      <time class="huge" data-clock>${clock(leftMs())}</time>
      ${over ? `<p class="lead">${rest ? "Break's over. Ready?" : early ? "That's five minutes. Starting was the hard part. Keep going?" : "Time's up. Did you finish it?"}</p><div class="row mid">${rest ? `<button class="btn" data-act="startnext">Start the next one</button><button class="btn quiet" data-act="fmore" data-n="5">5 more minutes</button>` : `<button class="btn" data-act="${early ? "fmore" : "fdone"}" data-n="20">${early ? "Keep going" : "Yes, tick it off"}</button><button class="btn quiet" data-act="${early ? "fdone" : "fmore"}" data-n="10">${early ? "I finished it" : "10 more minutes"}</button>`}</div>`
      : `<div class="row mid"><button class="btn" data-act="${rest ? "startnext" : "fdone"}">${rest ? "I'm ready" : "I'm done"}</button><button class="btn quiet" data-act="fpause">${F.left != null ? "Carry on" : "Pause"}</button></div>
      ${rest ? "" : `<div class="chips mid" role="group" aria-label="How long?">${[[5, "Just 5 minutes"], [25, "25"], [45, "45"]].map(([n, x]) => `<button class="${F.len === n ? "on" : ""}" data-act="flen" data-n="${n}">${x}</button>`).join("")}</div>`}`}
      ${st ? helpBox(F.id) : ""}
      ${rest ? "" : `<form class="inline" data-form="thought"><input name="text" required maxlength="200" placeholder="Something else on your mind?" aria-label="Something else on your mind?"><button class="btn quiet">Park it</button></form>`}`;
  },
  next() {
    const t = today(), p = plan(t), left = inOrder(p.items, t).filter(i => !isDone(i, t)), n = p.items.length - left.length, s = S.id && STEP[S.id];
    return `<div class="mid-col"><p class="yay">${esc(S.yay)}</p><h1 tabindex="-1">${left.length ? `${n} done today` : "That's everything. Well done."}</h1>
      ${s && s.title.startsWith("Prove it: ") ? `<div class="recap">${helpBox(s.id)}</div>` : s && s.area !== "gre" ? `<div class="recap"><label class="field"><span>${s.area === "proj" ? "One sentence: what works now that didn't before?" : "One sentence: what did you just learn?"}</span><textarea data-save="n:${esc(s.id)}" rows="2" placeholder="Skip it if you like">${esc(noteOf(s.id))}</textarea></label>${speaks(s) ? "" : `<div class="voice">${Voice.ok() ? recBtn(s.id, "Say it instead") : ""}</div>`}</div>` : ""}
      ${left.length ? `<p class="lead">Next: ${esc(stepOf(left[0]).title)}</p><button class="btn" data-act="startnext">Start it</button><button class="btn quiet" data-act="rest">Take a 10-minute break</button>` : ""}<button class="btn quiet" data-act="sclose">${left.length ? "That's enough for now" : "Close"}</button></div>`;
  },
  recall() {
    const c = S.cards[S.i];
    if (!c) return `<div class="mid-col"><p class="yay">${S.ok} of ${S.cards.length} remembered</p><h1 tabindex="-1">You're warmed up</h1><p class="lead">${S.ok < S.cards.length ? "The ones you missed will come back tomorrow." : "These will come back less often now."}</p><button class="btn" data-act="startnext">Start today's first step</button><button class="btn quiet" data-act="sclose">Close</button></div>`;
    const s = STEP[c.step] || { area: "gre" }, head = topBar(`${dot(s.area)}${S.i + 1} of ${S.cards.length}`, "sclose", "Stop");
    if (c.kind === "pick") return `${head}<h1 tabindex="-1">${esc(c.q)}</h1>${optBtns(S.opts, c.right, S.pick, "answer")}${S.pick != null ? `<p class="lead">${S.opts[S.pick] === c.right ? "Yes." : "Not this time."} ${esc(c.why)}</p><button class="btn" data-act="rnext">Next</button>` : ""}`;
    if (c.kind === "miss") return `${head}<p class="soft">You missed this one: ${esc(c.why.toLowerCase())}</p><h1 tabindex="-1">${esc(c.q)}</h1><p class="lead">Do it again, or say the rule out loud.</p><div class="row"><button class="btn" data-act="rself" data-n="1">Got it this time</button><button class="btn quiet" data-act="rself" data-n="0">Not yet</button></div>`;
    const pr = c.kind === "code" && PROBLEMS[c.q], pts = POINTS[c.q];
    return `${head}<h1 tabindex="-1">${pr ? `How would you solve ${esc(c.q)}?` : esc(c.q)}</h1><p class="lead">${pr ? "Say the idea out loud. No code." : "Explain it out loud in a minute."}</p>
      ${S.show ? `<div class="cue">${pr ? `<p><b>${esc(patternOf(c.q))}.</b> ${esc(pr[3])}</p>` : `${pts ? `<ul class="pts">${pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}${noteOf(s.id) ? `<p><b>You wrote:</b> ${esc(noteOf(s.id))}</p>` : ""}`}</div><div class="row"><button class="btn" data-act="rself" data-n="1">I had it</button><button class="btn quiet" data-act="rself" data-n="0">Not quite</button></div>` : `<button class="btn" data-act="rshow">Check my answer</button>`}`;
  },
  words() {
    const c = S.q[S.i];
    if (!c) return `<div class="mid-col"><p class="yay">${S.n ? plural(S.n, "new word") : "All reviewed"}</p><h1 tabindex="-1">Words done</h1><p class="lead">They'll come back just before you'd forget them.</p>${today() >= startDate() && plan(today()).items.some(i => !isDone(i, today())) ? `<button class="btn" data-act="startnext">Start the next thing</button><button class="btn quiet" data-act="sclose">Close</button>` : `<button class="btn" data-act="sclose">Close</button>`}</div>`;
    const say = window.speechSynthesis ? `<button class="btn sm quiet" data-act="hear" data-w="${esc(c.w.w)}">${icon("sound")} Hear it</button>` : "", head = topBar(`${dot("gre")}${S.i + 1} of ${S.q.length}`, "sclose", "Stop");
    if (!c.ask) return `${head}<p class="soft">New word</p><h1 tabindex="-1">${esc(c.w.w)}</h1>${say}<p class="lead"><b>${esc(c.w.m)}</b></p><p class="lead">${esc(c.w.ex)}</p><div class="row"><button class="btn" data-act="wnext">Got it</button><button class="btn quiet" data-act="wknow">I know this one</button></div>`;
    if (c.gap) return `${head}<p class="soft">Which word means "${esc(c.w.m)}"?</p><h1 tabindex="-1" class="line">${esc(c.w.ex).replace(inText(c.w.w), "_____")}</h1>${optBtns(S.opts, S.right, S.pick, "wanswer")}${S.pick != null ? `<p class="lead">${esc(c.w.ex)}</p><div class="row"><button class="btn" data-act="wnext">Next</button>${say}</div>` : ""}`;
    return `${head}<p class="soft">What does it mean?</p><h1 tabindex="-1">${esc(c.w.w)}</h1>${say}${optBtns(S.opts, c.w.m, S.pick, "wanswer")}${S.pick != null ? `<p class="lead">${esc(c.w.ex)}</p><button class="btn" data-act="wnext">Next</button>` : ""}`;
  }
};
const tell = t => { $("#said").textContent = t; }; // for screen readers
let sheetAt = "";
function drawSheet() {
  if (S && S.kind === "focus" && !F) S = null;
  if (!S) { if (sheet.open) { document.body.append($("#toast")); sheet.close(); } sheetAt = ""; return; }
  const box = $("#sheet-body"), a = document.activeElement, same = a && box.contains(a) && a.dataset.act ? JSON.stringify(a.dataset) : "", kept = [...box.querySelectorAll("input[name]")].map(i => i.value), at = [S.kind, S.i, F && F.id].join();
  box.innerHTML = SV[S.kind]();
  if (!sheet.open) sheet.showModal();
  if (at !== sheetAt) { sheetAt = at; sheet.scrollTop = 0; const h = box.querySelector("h1"); if (h) h.focus({ preventScroll: true }); return; }
  box.querySelectorAll("input[name]").forEach((i, n) => { if (kept[n]) i.value = kept[n]; });
  const b = (same && [...box.querySelectorAll("[data-act]")].find(x => JSON.stringify(x.dataset) === same && !x.disabled)) || (S.pick != null && [...box.querySelectorAll('[data-act="rnext"],[data-act="wnext"]')].pop()); if (b) b.focus({ preventScroll: true });
}
/* words have their own screen, everything else gets the timer */
const begin = id => { if (id === "@words") { F = null; saveF(); startWords(); } else focusOn(id, 45); };
const paint = () => { flush(); draw(); drawSheet(); tick(); };
sheet.addEventListener("cancel", e => { e.preventDefault(); ACT[S && S.kind === "focus" ? "smin" : "sclose"](); paint(); });

const setCard = () => { const c = S.cards[S.i]; S.pick = null; S.show = false; S.opts = c && c.kind === "pick" ? mix([c.right, ...c.wrong]) : null; if (!c) { const r = Store.get("recall:" + today()) || { n: 0, ok: 0 }; Store.put("recall:" + today(), { n: r.n + S.cards.length, ok: r.ok + S.ok }); } };
Object.assign(ACT, {
  startnext() { Voice.stop(); const t = today(), l = inOrder(plan(t).items, t).filter(i => !isDone(i, t)), id = l[0]; if (t < startDate() || !id) { S = null; if (F && F.id === "break") { F = null; saveF(); } return; } begin(id); },
  smin() { Voice.stop(); S = null; }, sclose() { Voice.stop(); Voice.hush(); S = null; }, sgo(b) { S = null; go(b.dataset.v); }, fopen() { S = { kind: "focus" }; },
  fpause() { if (F.left != null) { F.end = Date.now() + F.left; delete F.left; F.run = Date.now(); } else { hold(); F.left = leftMs(); } saveF(); dockSig = "?"; },
  flen(b) { if (F.left == null) hold(); const n = +b.dataset.n, used = F.len * 60e3 - leftMs(), l = Math.max(60e3, n * 60e3 - used); F.len = n; F.left != null ? F.left = l : F.end = Date.now() + l; beeped = false; saveF(); },
  fmore(b) { hold(); const n = +b.dataset.n || 10; if (F.len === 5) F.len = 25; F.end = Date.now() + n * 60e3; delete F.left; beeped = false; saveF(); },
  fstop() { F = null; saveF(); },
  fdone() { const id = F.id, d = F.date, m = spent(); Voice.stop(); F = null; saveF(); if (today() >= startDate() && !isDone(id, d)) toggle(id, d, m); S = { kind: "next", id, yay: YAY[Math.floor(Math.random() * YAY.length)] }; },
  rest() { focusOn("break", 10); },
  vrec(b) { Voice.start(b.dataset.id); return true; }, vstop() { Voice.stop(); return true; }, vplay(b) { Voice.play(b.dataset.id); },
  vdel(b) { const c = Voice.list.find(x => x.id === b.dataset.id); if (!c) return; if (Voice.playing === c.id) Voice.hush(); Voice.list = Voice.list.filter(x => x !== c); Voice.write(s => s.delete(c.id)).catch(() => {}); toast("Recording deleted.", () => { Voice.list = [...Voice.list, c].sort((a, x) => a.at - x.at); Voice.write(s => s.put(c)).catch(() => {}); }); },
  recall() { const cards = dueCards(); if (!cards.length) return; S = { kind: "recall", cards, i: 0, ok: 0 }; setCard(); },
  answer(b) { const c = S.cards[S.i]; if (S.pick != null) return; S.pick = +b.dataset.n; const r = S.opts[S.pick] === c.right; tell(r ? "Right." : "Not this time. The answer is: " + c.right); if (r) S.ok++; grade(c.id, r); },
  rshow() { S.show = true; }, rself(b) { const r = b.dataset.n === "1"; if (r) S.ok++; (S.cards[S.i].kind === "miss" ? gradeMiss : grade)(S.cards[S.i].id, r); S.i++; setCard(); }, rnext() { S.i++; setCard(); },
  words() { startWords(); },
  wanswer(b) {
    const c = S.q[S.i]; if (S.pick != null) return; S.pick = +b.dataset.n; const r = S.opts[S.pick] === S.right; tell(r ? "Right." : "Not this time. The answer is: " + S.right); const had = Store.get(c.w.key);
    if (!r) S.q.push({ ...c, again: true });
    if (!c.again) grade(c.w.key, r, c.isNew || !had ? { d: today() } : {}, WGAP);
  },
  wnext() { S.i++; setWord(); },
  wknow() { const w = S.q[S.i].w; Store.put(w.key, { b: 2, due: shift(today(), WGAP[2]), d: today() }); S.q = S.q.filter((c, i) => i <= S.i || c.w !== w); S.i++; setWord(); }, // still checked once, in four days
  hear(b) { const u = new SpeechSynthesisUtterance(b.dataset.w); u.lang = "en-US"; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; },
  treated() { Store.del("treat"); openD.add("treat"); toast("You deserved it."); }, treatoff() { const v = Store.get("treat"); Store.del("treat"); openD.add("treat"); toast("Treat cleared.", () => Store.put("treat", v)); }
});
FORM.treat = f => Store.put("treat", { text: f.text, goal: +f.goal || 25, from: stepsTotal() });
FORM.thought = f => { Store.put("task:" + uid(), { text: f.text, c: Date.now(), done: "" }); toast("Parked. It's on your own list."); };
document.addEventListener("input", e => { if (e.target.id !== "find") return; query = e.target.value; $("#found").innerHTML = foundList(); $("#tracks").hidden = query.trim().length > 1; });

/* ---------- start ---------- */
let fullTold = 0;
Store.listeners.push(what => { if (what === "full") { if (Date.now() - fullTold > 60e3) { fullTold = Date.now(); toast("This browser is out of space, so that wasn't saved. Download a backup in Settings."); } return; } if (what === "status" && view !== "settings") { $("#sync").className = "syncdot s-" + Store.status; $("#sync").title = SYNC_TEXT[Store.status]; } else redraw(); });
importOld();
view = V[location.hash.slice(1)] ? location.hash.slice(1) : "today";
draw(); tick(); Sync.start();
Voice.open().then(() => { if (Voice.list.length) redraw(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
