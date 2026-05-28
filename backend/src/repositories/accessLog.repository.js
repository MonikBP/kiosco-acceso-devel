const pool = require('../config/database');

const createAccessLog = async ({ memberId, result }) => {
  const query = `
    INSERT INTO access_logs (member_id, result)
    VALUES ($1, $2)
    RETURNING id, member_id, timestamp, result;
  `;

  const values = [memberId, result];

  const response = await pool.query(query, values);

  return response.rows[0];
};

module.exports = {
  createAccessLog
};