const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["POST"], async (req, res) => {
  const order = body(req);
  const data = await readData();
  data.orders.unshift(order);
  await saveData(data);
  res.status(201).json({ ok: true, order });
});
