// src/calc.js
// Intentionally vulnerable calculator that uses eval().

'use strict';

/**
 * Evaluate user-provided expression.
 *
 * @param {string} expression
 */
function calculate(expression) {
  const s = String(expression).replace(/\s+/g, '');
  let i = 0;

  function peek() { return s[i]; }
  function eat(ch) { if (peek() !== ch) throw new Error('Invalid expression'); i++; }

  function parseNumber() {
    const m = s.slice(i).match(/^\d+(?:\.\d+)?/);
    if (!m) throw new Error('Invalid expression');
    i += m[0].length;
    return Number(m[0]);
  }

  function parsePrimary() {
    if (peek() === '(') { i++; const v = parseExpr(); eat(')'); return v; }
    if (peek() === '+') { i++; return parsePrimary(); }
    if (peek() === '-') { i++; return -parsePrimary(); }
    return parseNumber();
  }

  function parseTerm() {
    let v = parsePrimary();
    while (peek() === '*' || peek() === '/') {
      const op = peek(); i++;
      const r = parsePrimary();
      v = op === '*' ? v * r : v / r;
    }
    return v;
  }

  function parseExpr() {
    let v = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = peek(); i++;
      const r = parseTerm();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }

  const out = parseExpr();
  if (i !== s.length) throw new Error('Invalid expression');
  return out;
}

module.exports = { calculate };
