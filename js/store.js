/* Saving and syncing.
   Everything is a small record: key -> [value, time saved]. When two devices meet, the newer
   record wins, one record at a time, so ticking things on your phone and laptop never clashes. */
const KEY = "arzooOS_v9", OLD_KEY = "careerOS_state_v1";
const Store = {
  d: {}, listeners: [], status: "off",
  load() { try { this.d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { this.d = {}; } },
  save() {
    /* another tab may have saved something newer: keep it */
    try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; for (const k in s) if (Array.isArray(s[k]) && (!this.d[k] || s[k][1] > this.d[k][1])) this.d[k] = s[k]; } catch { }
    try { localStorage.setItem(KEY, JSON.stringify(this.d)); return true; } catch { this.listeners.forEach(f => f("full")); return false; }
  },
  get(k) { const r = this.d[k]; return r ? r[0] : null; },
  put(k, v, t) { this.d[k] = [v, t || Math.max(Date.now(), (this.d[k] ? this.d[k][1] : 0) + 1)]; this.save(); if (!t) Sync.soon(); },
  del(k) { if (this.d[k]) this.put(k, null); },
  all(prefix) { return Object.keys(this.d).filter(k => k.startsWith(prefix) && this.d[k][0] !== null).map(k => ({ key: k, ...this.d[k][0] })); },
  merge(other) {
    let changed = false;
    for (const k in other) {
      const r = other[k];
      if (!Array.isArray(r) || typeof r[1] !== "number") continue;
      const m = this.d[k];
      if (!m || r[1] > m[1] || (r[1] === m[1] && JSON.stringify(r[0]) > JSON.stringify(m[0]))) { this.d[k] = [r[0], r[1]]; changed = true; }
    }
    if (changed) this.save();
    return changed;
  }
};

/* ---- Sync: encrypted in the browser with your code, which never leaves your devices ---- */
const CODE_KEY = "arzooOS_code", ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const Sync = {
  timer: null, busy: false, again: false, keys: null, last: 0,
  code() { return localStorage.getItem(CODE_KEY) || ""; },
  newCode() { return [...crypto.getRandomValues(new Uint8Array(20))].map(n => ABC[n % 32]).join("").replace(/(.{4})(?=.)/g, "$1-"); },
  clean(c) { const s = (c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); return s.length === 20 && [...s].every(x => ABC.includes(x)) ? s.replace(/(.{4})(?=.)/g, "$1-") : ""; },
  setCode(c) { this.keys = null; this.last = 0; c ? localStorage.setItem(CODE_KEY, c) : localStorage.removeItem(CODE_KEY); this.set(c ? "wait" : "off"); if (c) this.run(); },
  set(s) { if (Store.status !== s) { Store.status = s; Store.listeners.forEach(f => f("status")); } },
  async ready() {
    if (this.keys) return this.keys;
    const enc = new TextEncoder(), raw = await crypto.subtle.importKey("raw", enc.encode(this.code()), "PBKDF2", false, ["deriveBits"]);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode("arzoo-os-sync"), iterations: 150000, hash: "SHA-256" }, raw, 512));
    this.keys = { key: await crypto.subtle.importKey("raw", bits.slice(0, 32), "AES-GCM", false, ["encrypt", "decrypt"]), id: [...bits.slice(32)].map(b => b.toString(16).padStart(2, "0")).join("") };
    return this.keys;
  },
  b64(u) { let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); },
  un64(s) { return Uint8Array.from(atob(s), c => c.charCodeAt(0)); },
  async lock(o, k) { const iv = crypto.getRandomValues(new Uint8Array(12)); return this.b64(iv) + "." + this.b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(o))))); },
  async unlock(s, k) { const [iv, c] = s.split("."); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: this.un64(iv) }, k, this.un64(c)))); },
  async call(body) {
    const r = await fetch("/api/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.status === 503 || r.status === 404 || r.status === 405 || r.status === 501) throw new Error("not-connected");
    if (r.status === 403) throw new Error("full");
    if (!r.ok) throw new Error("server");
    return r.json();
  },
  soon() { if (!this.code()) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.run(), 2500); },
  async run() {
    if (!this.code()) return;
    if (this.busy) { this.again = true; return; }
    this.busy = true;
    const mine = this.code();
    try {
      const { key, id } = await this.ready();
      const { data } = await this.call({ op: "get", id });
      if (mine !== this.code()) return;
      const remote = data ? await this.unlock(data, key) : {};
      const changed = Store.merge(remote);
      const newer = Object.keys(Store.d).some(k => !remote[k] || remote[k][1] < Store.d[k][1] || JSON.stringify(remote[k][0]) !== JSON.stringify(Store.d[k][0]));
      if (newer) await this.call({ op: "put", id, data: await this.lock(Store.d, key) });
      this.last = Date.now(); this.set("ok");
      if (changed) Store.listeners.forEach(f => f("data"));
    } catch (e) { this.set(e.message === "not-connected" ? "setup" : e.message === "full" ? "full" : navigator.onLine === false ? "offline" : "error"); }
    finally { this.busy = false; if (this.again) { this.again = false; this.soon(); } }
  },
  start() {
    if (this.code()) { Store.status = "wait"; this.run(); }
    document.addEventListener("visibilitychange", () => { this.run(); });
    window.addEventListener("online", () => this.run());
    setInterval(() => { if (!document.hidden) this.run(); }, 60000);
  }
};

/* ---- Bring over what you'd saved on the old site. The old copy itself is left alone. ---- */
function importOld() {
  if (Store.get("imported") || !localStorage.getItem(OLD_KEY)) return;
  let o; try { o = JSON.parse(localStorage.getItem(OLD_KEY)); } catch { return; }
  const area = { dsa: "dsa", cs: "dsa", ai: "proj" }, num = v => Number.isFinite(+v) ? +v : 0;
  let hours = 0;
  (o.studyLog || []).forEach(l => {
    if (!/^\d{4}-\d\d-\d\d$/.test(l.date || "")) return;
    Object.entries(l.hours || {}).forEach(([c, h]) => { if (num(h) > 0) { hours += num(h); Store.put(`mins:old-${l.date}-${c}`, { d: l.date, a: area[c] || "other", m: Math.round(num(h) * 60), n: "From the old site" }, 1); } });
  });
  (o.exerciseLog || []).forEach(e => { if (e.done && e.date) Store.put("move:" + e.date, { done: true }, 1); });
  (o.notes || []).forEach((n, i) => { if (n.content) Store.put("note:old-" + (n.id || i), { d: n.date || "", text: String(n.content), skill: "" }, 1); });
  const levels = (o.skills || []).filter(s => (s.history || []).length > 1).map(s => ({ name: s.name, level: num(s.level), target: num(s.target) }));
  if (levels.length) Store.put("oldlevels", { list: levels }, 1);
  Store.put("imported", { hours: Math.round(hours * 10) / 10, notes: (o.notes || []).length, levels: levels.length });
}
