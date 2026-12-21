// src/token.js
// Intentionally weak session token generator.

'use strict';

/**
 * Create a session token using Math.random().
 */
function makeSessionToken() {
  // VULNERABLE: Math.random() is not cryptographically secure.
  return 'sess_' + Math.random().toString(36).slice(2);
}

module.exports = { makeSessionToken };
