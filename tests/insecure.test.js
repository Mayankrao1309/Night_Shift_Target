// tests/insecure.test.js
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { query } = require('../src/db');
const { buildUserByUsernameSql } = require('../src/users');
const { calculate } = require('../src/calc');
const { makeSessionToken } = require('../src/token');
const { hashPassword } = require('../src/hash');
const { dbPassword, apiKey, jwtSecret } = require('../src/secrets');
const crypto = require('crypto');

test('users.js builds SQL by concatenating input (insecure)', () => {
  const sql = buildUserByUsernameSql('alice');
  assert.match(sql, /username = 'alice'/);
});

test('users.js is vulnerable: injected payload appears in the SQL string', () => {
  const payload = "' OR '1'='1";
  const sql = buildUserByUsernameSql(payload);
  assert.equal(sql, "SELECT * FROM users WHERE username = '" + payload + "'" );
});

test('db.js echoes provided SQL to the fake result', () => {
  const payload = "' OR '1'='1";
  const sql = buildUserByUsernameSql(payload);
  const res = query(sql);
  assert.equal(res.ok, true);
  assert.equal(res.sql, sql);
  assert.equal(res.rows[0].sqlEcho, sql);
});

test('calc.js uses eval() and evaluates expressions', () => {
  const result = calculate('1 + 2 * 3');
  assert.equal(result, 7);
});

test('token.js uses Math.random() (insecure) and returns a string token', () => {
  const t = makeSessionToken();
  assert.equal(typeof t, 'string');
  assert.match(t, /^sess_/);
});

test('hash.js hashes passwords with MD5', () => {
  const password = 'password123';
  const expected = crypto.createHash('md5').update(password, 'utf8').digest('hex');
  assert.equal(hashPassword(password), expected);
});

test('secrets.js provides exactly three fake credentials', () => {
  const entries = { dbPassword, apiKey, jwtSecret };
  for (const [name, value] of Object.entries(entries)) {
    assert.equal(typeof value, 'string');
    assert.ok(value.length >= 24 && value.length <= 32, `${name} length out of range`);
    // Avoid looking like typical provider keys (very rough heuristic).
    assert.ok(!value.startsWith('sk-') && !value.startsWith('pk-') && !value.includes('AIza'), `${name} looks provider-like`);
  }
  assert.equal(Object.keys(entries).length, 3);
});
