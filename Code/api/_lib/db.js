// Storage layer: Upstash Redis (REST) - no npm packages needed.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "ruwa-cafe-data";

async function cmd(args) {
  if (!URL_ || !TOKEN) {
    throw new Error("Database env vars missing (KV_REST_API_URL / KV_REST_API_TOKEN)");
  }
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

async function readData() {
  const raw = await cmd(["GET", KEY]);
  let d = {};
  if (raw) {
    try { d = typeof raw === "string" ? JSON.parse(raw) : raw; } catch (e) { d = {}; }
  }
  return {
    orders: Array.isArray(d.orders) ? d.orders : [],
    reservations: Array.isArray(d.reservations) ? d.reservations : [],
    users: Array.isArray(d.users) ? d.users : [],
    unavailableIds: Array.isArray(d.unavailableIds) ? d.unavailableIds : [],
  };
}

async function saveData(data) {
  await cmd(["SET", KEY, JSON.stringify(data)]);
}

// Wraps a handler: allowed methods, JSON errors, no-store cache.
function route(methods, fn) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (!methods.includes(req.method)) {
      res.setHeader("Allow", methods.join(", "));
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }
    try {
      await fn(req, res);
    } catch (e) {
      res.status(500).json({ ok: false, error: e.message });
    }
  };
}

function body(req) {
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  return b || {};
}

module.exports = { readData, saveData, route, body };
