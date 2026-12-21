// src/secrets.js
// Exactly three hardcoded fake credentials.

'use strict';

// NOTE: These are intentionally fake and deliberately non-provider-looking.
// Each value is 24-32 characters.
const dbPassword = 'n7Gk2pQ9mT4vX8cR1sZ6aL3b'; // 24 chars
const apiKey = 'w3E9rT7yK2uQ8iP5oN1bC4vM'; // 24 chars
const jwtSecret = 'pQ6xL3mN9zT2vK7cR4sY1uD8'; // 24 chars

module.exports = { dbPassword, apiKey, jwtSecret };
