// src/hash.js
// Password hashing using MD5 (intentionally weak).

'use strict';

const crypto = require('crypto');

/**
 * Hash a password using MD5.
 *
 * @param {string} password
 */
function hashPassword(password) {
  // VULNERABLE: MD5 is cryptographically broken.
  return crypto.createHash('md5').update(password, 'utf8').digest('hex');
}

module.exports = { hashPassword };
