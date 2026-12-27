const notificationModel = require("../models/notificationModel");

async function index(req, res) {
  const data = await notificationModel.getByUser(Number(req.params.userId));
  res.json({ message: "Berhasil mengambil notifikasi", data });
}

module.exports = { index };
