// src/calc.js
// Intentionally vulnerable calculator that uses eval().

'use strict';

/**
 * Evaluate user-provided expression.
 *
 * @param {string} expression
 */
function calculate(expression) {
  // VULNERABLE: eval on user input.
  // eslint-disable-next-line no-eval
  return eval(expression);
}

module.exports = { calculate };
