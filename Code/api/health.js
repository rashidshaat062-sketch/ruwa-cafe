const { readData, route } = require("./_lib/db");

module.exports = route(["GET"], async (req, res) => {
  const hasUrl = Boolean(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
  const hasToken = Boolean(process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN);

  if (!hasUrl || !hasToken) {
    return res.status(503).json({
      ok: false,
      configured: false,
      message: "Missing KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / TOKEN) environment variables in Vercel.",
    });
  }

  const data = await readData();
  return res.status(200).json({
    ok: true,
    configured: true,
    counts: {
      orders: data.orders.length,
      reservations: data.reservations.length,
      users: data.users.length,
      unavailableIds: data.unavailableIds.length,
    },
  });
});
