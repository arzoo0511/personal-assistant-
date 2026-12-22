/* Private sync between your own devices.
   The browser encrypts everything before it gets here, so this only ever sees scrambled text.
   Needs an Upstash Redis store connected to the project in Vercel. */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const MAX_BYTES = 900000;   // one person's data is far smaller than this
const MAX_CODES = 10;       // the site is public, so strangers can't fill the store
const KEEP = 60 * 60 * 24 * 400;

async function redis(...command) {
  const r = await fetch(URL_, { method: "POST", headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" }, body: JSON.stringify(command) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error("store error");
  return j.result;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "not-connected" });
  let b = req.body;
  try { if (typeof b === "string") b = JSON.parse(b); } catch { b = null; }
  if (!b || !/^[0-9a-f]{64}$/.test(b.id || "")) return res.status(400).json({ error: "id" });
  const key = "arzoo:" + b.id;
  try {
    if (b.op === "get") return res.status(200).json({ data: await redis("GET", key) });
    if (b.op === "put") {
      if (typeof b.data !== "string" || !/^[A-Za-z0-9+/=.]+$/.test(b.data) || b.data.length > MAX_BYTES) return res.status(413).json({ error: "size" });
      if (!(await redis("EXISTS", key)) && (await redis("DBSIZE")) >= MAX_CODES) return res.status(403).json({ error: "full" });
      await redis("SET", key, b.data, "EX", String(KEEP));
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: "op" });
  } catch { return res.status(502).json({ error: "store" }); }
};
