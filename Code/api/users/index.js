const { readData, saveData, route, body } = require("../_lib/db");

module.exports = route(["POST"], async (req, res) => {
  const user = body(req);
  const data = await readData();
  data.users.unshift(user);
  await saveData(data);
  res.status(201).json({ ok: true, user });
});
