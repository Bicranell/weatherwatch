const pool = require("../config/db");

async function getByUser(userId) {
  const { rows } = await pool.query(
    "SELECT * FROM notifications WHERE user_id = $1 ORDER BY id DESC",
    [userId],
  );
  return rows;
}
async function createForSubscribers(locationKey, message) {
  await pool.query(
    `INSERT INTO notifications (user_id, message)
     SELECT user_id, $1 FROM subscriptions WHERE location_key = $2`,
    [message, locationKey],
  );
}

module.exports = { getByUser, createForSubscribers };
