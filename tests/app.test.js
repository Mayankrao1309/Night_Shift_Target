// tests/app.test.js
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { query } = require('../src/db');
const { buildUserByUsernameSql } = require('../src/users');
const { calculate } = require('../src/calc');
const { makeSessionToken } = require('../src/token');
const { hashPassword } = require('../src/hash');

test('users: looking up a normal user returns the expected result', () => {
  const username = 'alice';
  const sql = buildUserByUsernameSql(username);
  assert.equal(sql.includes("username = 'alice'"), true);
});

test('db: query returns a result for a normal query', () => {
  const sql = 'SELECT 1';
  const res = query(sql);
  assert.equal(res && typeof res, 'object');
  assert.equal(res.ok, true);
  assert.ok(Array.isArray(res.rows));
  assert.ok(res.rows.length >= 1);
});

test('calc: evaluating "2+3" returns 5', () => {
  const result = calculate('2+3');
  assert.equal(result, 5);
});

test('token: returns a non-empty string, and two calls return different tokens', () => {
  const t1 = makeSessionToken();
  const t2 = makeSessionToken();
  assert.equal(typeof t1, 'string');
  assert.equal(typeof t2, 'string');
  assert.ok(t1.length > 0);
  assert.ok(t2.length > 0);
  assert.notEqual(t1, t2);
});

test('hash: returns a non-empty string for a password', () => {
  const password = 'password123';
  const hashed = hashPassword(password);
  assert.equal(typeof hashed, 'string');
  assert.ok(hashed.length > 0);
});
