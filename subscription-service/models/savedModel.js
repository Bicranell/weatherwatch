const pool = require("../config/db");

// Dipakai favorites dan subscriptions. Nama tabel dan kolom ditentukan di kode, bukan dari user.
function savedModel(table, columns) {
  return {
    columns,
    async getByUser(userId) {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} WHERE user_id = $1 ORDER BY id`,
        [userId],
      );
      return rows;
    },
    async create(userId, data) {
      const marks = columns.map((_, i) => `$${i + 2}`).join(", ");
      const { rows } = await pool.query(
        `INSERT INTO ${table} (user_id, ${columns.join(", ")}) VALUES ($1, ${marks})
         ON CONFLICT (user_id, location_key) DO UPDATE SET name = EXCLUDED.name RETURNING *`,
        [userId, ...columns.map((column) => data[column])],
      );
      return rows[0];
    },
    async remove(userId, id) {
      const { rowCount } = await pool.query(
        `DELETE FROM ${table} WHERE id = $1 AND user_id = $2`,
        [id, userId],
      );
      return rowCount > 0;
    },
  };
}

module.exports = {
  favorites: savedModel("favorites", [
    "location_key",
    "name",
    "latitude",
    "longitude",
  ]),
  subscriptions: savedModel("subscriptions", ["location_key", "name"]),
};
