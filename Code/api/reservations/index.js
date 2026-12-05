const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["POST"], async (req, res) => {
  const reservation = body(req);
  const data = await readData();
  data.reservations.unshift(reservation);
  await saveData(data);
  res.status(201).json({ ok: true, reservation });
});
