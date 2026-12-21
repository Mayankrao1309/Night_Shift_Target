// src/db.js
// Intentionally insecure fake in-memory DB.

'use strict';

/**
 * Fake query runner.
 *
 * @param {string} sql
 */
function query(sql) {
  // In a real DB, the SQL would be parsed/executed.
  // Here we just echo it back so tests (and security tools) can see it.
  return {
    ok: true,
    sql,
    rows: [{ id: 1, sqlEcho: sql }],
  };
}

module.exports = { query };
