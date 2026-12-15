---
title: 'Password storage'
resources:
  - type: docs
    title: 'Password storage cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

Store only slow, salted hashes of passwords, using Argon2 or bcrypt. Never keep or log the plain text.
