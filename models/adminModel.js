const pool = require('../config/db');

async function findAdminByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM admins WHERE email = ?', [email]);
  return rows[0];
}

module.exports = { findAdminByEmail };
