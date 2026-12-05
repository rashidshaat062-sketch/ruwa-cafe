const { readData, saveData, route } = require("../_lib/db");

module.exports = route(["DELETE"], async (req, res) => {
  const data = await readData();
  data.orders = data.orders.filter(
    (o) => o.status !== "completed" && o.status !== "cancelled"
  );
  await saveData(data);
  res.status(200).json({ ok: true });
});
