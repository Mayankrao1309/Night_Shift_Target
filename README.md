# Night_Shift_Target (Intentionally Vulnerable Demo)

This repository includes a tiny Node.js demo app that is **intentionally insecure**.

It exists so a security tool can find and fix problems.

## What’s insecure here

- `src/users.js`: builds SQL by concatenating user input (SQL injection).
- `src/calc.js`: evaluates user input using `eval()`.
- `src/token.js`: generates session tokens using `Math.random()`.
- `src/hash.js`: hashes passwords using MD5.
- `src/secrets.js`: includes **exactly three hardcoded fake credentials**; they are not real provider keys.

## Tests

Run:

```bash
node --test
```

Test change for PR analysis.

Test change for PR analysis.
