---
title: 'Injection'
summary: 'Injection happens when user input is treated as code: SQL, shell commands, and more. The cure is to keep data and commands separate.'
resources:
  - type: docs
    title: 'SQL injection prevention'
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
  - type: course
    title: 'Web Security Academy'
    url: https://portswigger.net/web-security
---

## Data must stay data

```javascript
// SQL injection
// BAD: user text becomes part of the query
const sql = "SELECT * FROM users WHERE email = '" + email + "' AND pass = '" + pass + "'";
// If email = ' OR 1=1 --   the query becomes:
// SELECT * FROM users WHERE email = '' OR 1=1 --' AND pass = ''   -> logs in as anyone

// GOOD: parameterized query. Data stays data.
const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);

// Command injection
// BAD:  exec('ping ' + host)          // host = "8.8.8.8; rm -rf /"
// GOOD: execFile('ping', ['-c', '1', host])   // arguments are not parsed by a shell
//       and validate host against an allow-list first

// NoSQL injection: validate types
// BAD:  db.users.find({ email: req.body.email })   // body.email = { "$ne": null }
// GOOD: if (typeof req.body.email !== 'string') return res.status(400).end();
```

```figure
type: flow
caption: "How an injection works."
items:
  - label: "Attacker input"
    note: "Special characters."
    icon: user
  - label: "Joined into a query"
    note: "String concatenation."
    icon: warning
  - label: "Interpreter runs it"
    note: "Database or shell."
    icon: terminal
  - label: "Data stolen or changed"
    note: "Damage."
    icon: database
```

```figure
type: layers
caption: "Defenses."
items:
  - label: "Parameterized queries"
    note: "Always."
    icon: lock
  - label: "Input validation"
    note: "Type, length, allow-list."
    icon: check
  - label: "Least privilege"
    note: "The DB user cannot do everything."
    icon: gear
  - label: "ORM with care"
    note: "Raw queries are still risky."
    icon: code
```

## Common mistakes

- Escaping quotes by hand instead of using parameters.
- Trusting an ORM and then writing raw SQL with string joins.
- Building file paths from input, which allows `../` traversal.

## Try it yourself

In a practice app (never a real one), try a classic injection on a vulnerable query, then fix it with a parameter.
