const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["PATCH"], async (req, res) => {
  const id = String(req.query.id);
  const { status } = body(req);
  const data = await readData();
  data.orders.forEach((o) => {
    if (String(o.id) === id) o.status = status;
  });
  await saveData(data);
  res.status(200).json({ ok: true });
});
