---
title: 'Password hashing'
summary: 'Never store passwords. Store a slow, salted hash of each one, so a stolen database does not reveal them.'
resources:
  - type: docs
    title: 'Password storage cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## One-way and slow on purpose

```javascript
// Node.js with argon2 (bcrypt works the same way)
import argon2 from 'argon2';

// Register: hash with a random salt (the library adds it for you)
const hash = await argon2.hash(password);        // '$argon2id$v=19$m=65536,t=3,p=4$...'
await db.saveUser({ email, passwordHash: hash });

// Login: verify
const ok = await argon2.verify(user.passwordHash, password);

// NEVER:
//   store the plain password
//   use MD5 or SHA-256 alone (too fast: billions of guesses per second)
//   use one shared salt, or encrypt passwords so they can be decrypted
```

```figure
type: flow
caption: "Hashing flow."
items:
  - label: "Password"
    note: "Typed by the user."
    icon: user
  - label: "Add a random salt"
    note: "Different for each user."
    icon: gear
  - label: "Slow hash"
    note: "argon2id or bcrypt."
    icon: lock
  - label: "Store the hash"
    note: "Never the password."
    icon: database
```

```figure
type: compare
caption: "Fast or slow hash?"
columns:
  - title: "MD5, SHA-256"
    items:
      - "Very fast"
      - "Attackers try billions per second"
      - "Wrong for passwords"
  - title: "argon2id, bcrypt"
    items:
      - "Slow and tunable"
      - "Makes guessing expensive"
      - "The right choice"
```

A **salt** makes two users with the same password get different hashes, and blocks ready-made tables of hashes.

## Common mistakes

- Using a fast general hash such as SHA-256.
- Letting short or common passwords in. Check against breached-password lists.
- Logging passwords by accident.

## Try it yourself

Hash the same password twice and compare the two results. Why are they different?
