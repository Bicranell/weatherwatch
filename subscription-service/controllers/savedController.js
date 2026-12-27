function savedController(model) {
  return {
    async index(req, res) {
      const data = await model.getByUser(Number(req.params.userId));
      res.json({ message: "Berhasil mengambil data", data });
    },
    async store(req, res) {
      const body = req.body ?? {};
      const missing = model.columns.filter(
        (c) => body[c] === undefined || body[c] === "",
      );
      if (missing.length)
        return res
          .status(422)
          .json({ message: `Field ${missing.join(", ")} wajib diisi` });
      const data = await model.create(Number(req.params.userId), body);
      res.status(201).json({ message: "Berhasil disimpan", data });
    },
    async destroy(req, res) {
      const found = await model.remove(
        Number(req.params.userId),
        Number(req.params.id),
      );
      if (!found)
        return res.status(404).json({ message: "Data tidak ditemukan" });
      res.json({ message: "Berhasil dihapus" });
    },
  };
}

module.exports = savedController;
