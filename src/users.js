// src/users.js
// Intentionally vulnerable SQL builder (SQL injection via string concatenation).

'use strict';

/**
 * Build a SQL string by concatenating user input.
 *
 * @param {string} username
 */
function buildUserByUsernameSql(username) {
  // VULNERABLE: direct concatenation into SQL.
  return "SELECT * FROM users WHERE username = '" + username + "'";
}

module.exports = { buildUserByUsernameSql };
