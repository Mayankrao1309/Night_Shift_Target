// src/calc.js
// Calculator with a safe arithmetic expression parser.

'use strict';

/**
 * Evaluate user-provided expression.
 *
 * @param {string} expression
 */
function calculate(expression) {
  // Safe evaluation: recursive-descent arithmetic parser.
  // Supported: + - * / unary +/- parentheses, integers/decimals, whitespace.
  const s = String(expression ?? '').trim();
  let i = 0;

  function peek() { return s[i] ?? ''; }
  function consume(ch) { if (ch && peek() !== ch) throw new Error('Invalid expression'); i++; }
  function skipWs() { while (s[i] === ' ' || s[i] === '\t' || s[i] === '\n' || s[i] === '\r') i++; }

  function parseNumber() {
    skipWs();
    const start = i;
    let saw = false;
    while (/[0-9]/.test(peek())) { i++; saw = true; }
    if (peek() === '.') { i++; while (/[0-9]/.test(peek())) { i++; saw = true; } }
    if (!saw) throw new Error('Invalid expression');
    const num = Number(s.slice(start, i));
    if (!Number.isFinite(num)) throw new Error('Invalid expression');
    return num;
  }

  function parseFactor() {
    skipWs();
    if (peek() === '+' || peek() === '-') {
      const op = peek(); i++;
      const v = parseFactor();
      return op === '-' ? -v : v;
    }
    if (peek() === '(') {
      i++;
      const v = parseExpr();
      skipWs();
      if (peek() !== ')') throw new Error('Invalid expression');
      i++;
      return v;
    }
    return parseNumber();
  }

  function parseTerm() {
    let v = parseFactor();
    while (true) {
      skipWs();
      const op = peek();
      if (op !== '*' && op !== '/') break;
      i++;
      const rhs = parseFactor();
      v = op === '*' ? v * rhs : v / rhs;
    }
    return v;
  }

  function parseExpr() {
    let v = parseTerm();
    while (true) {
      skipWs();
      const op = peek();
      if (op !== '+' && op !== '-') break;
      i++;
      const rhs = parseTerm();
      v = op === '+' ? v + rhs : v - rhs;
    }
    return v;
  }

  const result = parseExpr();
  skipWs();
  if (i !== s.length) throw new Error('Invalid expression');
  return result;
}

module.exports = { calculate };
