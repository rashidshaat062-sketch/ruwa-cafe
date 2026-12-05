const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["PATCH"], async (req, res) => {
  const id = String(req.query.id);
  const { status } = body(req);
  const data = await readData();
  data.reservations.forEach((r) => {
    if (String(r.id) === id) r.status = status;
  });
  await saveData(data);
  res.status(200).json({ ok: true });
});
