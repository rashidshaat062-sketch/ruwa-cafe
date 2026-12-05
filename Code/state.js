const { readData, route } = require("./_lib/db");

module.exports = route(["GET"], async (req, res) => {
  const data = await readData();
  res.status(200).json(data);
});
