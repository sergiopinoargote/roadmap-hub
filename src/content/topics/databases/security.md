---
title: 'Database security'
summary: 'Database security means only the right people and apps reach the data, and what they send cannot do harm. Layers of protection work best.'
resources:
  - type: docs
    title: 'Privileges'
    url: https://www.postgresql.org/docs/current/ddl-priv.html
  - type: docs
    title: 'OWASP SQL injection prevention'
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
---

## Protect the data

```sql
-- 1. Least privilege: the app user can only do what it needs
CREATE ROLE app_user LOGIN PASSWORD 'use-a-secret-manager';
GRANT SELECT, INSERT, UPDATE ON orders, customers TO app_user;
-- no DROP, no ALTER, no access to other tables

-- 2. Never build SQL from user input
-- BAD (JavaScript):
db.query("SELECT * FROM users WHERE email = '" + email + "'");   // SQL injection
-- GOOD: parameters
db.query('SELECT * FROM users WHERE email = $1', [email]);

-- 3. Hash passwords in the app (argon2 or bcrypt), never store plain text
-- 4. Turn on TLS for connections and encrypt backups
-- 5. Keep the database off the public internet (private network only)
```

```figure
type: layers
caption: "Layers of protection."
items:
  - label: "Network"
    note: "Database not public."
    icon: globe
  - label: "Access"
    note: "Least privilege roles."
    icon: lock
  - label: "Queries"
    note: "Parameters, no injection."
    icon: code
  - label: "Data"
    note: "Encrypt and hash."
    icon: database
  - label: "Audit"
    note: "Log who did what."
    icon: file
```

```figure
type: flow
caption: "SQL injection."
items:
  - label: "User types text"
    note: "Like ' OR 1=1 --"
    icon: user
  - label: "App joins strings"
    note: "Text becomes SQL."
    icon: warning
  - label: "DB runs it"
    note: "Data leaks."
    icon: database
```

## Common mistakes

- Using the admin account in the application.
- Concatenating user input into SQL.
- Leaving default passwords or an open port on the internet.

## Try it yourself

Create a read-only user, connect with it, and confirm that an `INSERT` is denied.
