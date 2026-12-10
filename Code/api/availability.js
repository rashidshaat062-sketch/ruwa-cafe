const { readData, saveData, route, body } = require("./_lib/db");

module.exports = route(["POST", "PATCH"], async (req, res) => {
  const { unavailableIds } = body(req);
  const data = await readData();
  data.unavailableIds = Array.isArray(unavailableIds) ? unavailableIds : [];
  await saveData(data);
  res.status(200).json({ ok: true, unavailableIds: data.unavailableIds });
});
