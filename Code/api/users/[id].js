const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["PATCH"], async (req, res) => {
  const id = String(req.query.id);
  const patch = body(req);
  const data = await readData();
  data.users.forEach((u) => {
    if (String(u.id) === id) Object.assign(u, patch);
  });
  await saveData(data);
  res.status(200).json({ ok: true });
});
