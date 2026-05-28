const pool = require('../config/database');

const findMemberByAccessCode = async (accessCode) => {
  const query = `
    SELECT id, name, access_code, status
    FROM members
    WHERE access_code = $1
    LIMIT 1;
  `;

  const result = await pool.query(query, [accessCode]);

  return result.rows[0];
};

module.exports = {
  findMemberByAccessCode
};