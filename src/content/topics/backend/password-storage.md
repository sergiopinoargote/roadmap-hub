---
title: 'Password storage'
summary: 'Never store passwords as text. Store a slow, salted hash, so a stolen database does not reveal them.'
resources:
  - type: docs
    title: 'Password storage cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## Store a fingerprint, not the password

A **hash** turns a password into a fixed string that cannot be reversed. At login you hash what the user typed and compare. A **salt** is random data added so equal passwords give different hashes.

```js
import bcrypt from 'bcrypt';

async function register(email, password) {
  const hash = await bcrypt.hash(password, 12);   // salt is included
  await saveUser({ email, passwordHash: hash });
}

async function login(email, password) {
  const user = await findUserByEmail(email);
  if (!user) return false;
  return bcrypt.compare(password, user.passwordHash);
}
```

```figure
type: flow
caption: "Register and log in."
items:
  - label: "Register"
    note: "Hash with salt, then save."
    icon: lock
  - label: "Database"
    note: "Only the hash."
    icon: database
  - label: "Login"
    note: "Hash the input."
    icon: gear
  - label: "Compare"
    note: "Same hash? Welcome."
    icon: check
```

```figure
type: compare
caption: "Which method?"
columns:
  - title: "Good"
    items:
      - "bcrypt, scrypt or Argon2"
      - "Slow on purpose"
      - "Salt built in"
  - title: "Bad"
    items:
      - "Plain text"
      - "MD5 or SHA-1 alone"
      - "Fast hashes that can be guessed quickly"
```

## Common mistakes

- Writing your own hashing scheme.
- Logging passwords by accident in request logs.
- Sending reset links that never expire.

## Try it yourself

Hash the same password twice with bcrypt and compare the two results. Explain why they differ and why `compare` still works.
