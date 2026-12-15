---
title: Security basics
summary: The habits that prevent most common web vulnerabilities.
order: 3
---

Most breaches come from a small set of well-known mistakes. Build these habits early and you avoid the majority of them.

## Never trust input

Everything from the browser can be forged: form fields, headers, cookies and URLs. Validate on the server for type, length and allowed values, even if the browser already did.

## Stop injection

Build database queries with parameters, never by gluing strings together.

```js
// Do
db.query('SELECT * FROM users WHERE email = $1', [email]);

// Don't
db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

## Stop cross-site scripting

Escape user content before putting it in a page. Frameworks do this by default, so avoid the escape hatches like `innerHTML` or `dangerouslySetInnerHTML` with untrusted data. Add a Content-Security-Policy header as a second layer.

## Handle passwords and sessions properly

- Store passwords only as hashes made with a slow algorithm such as Argon2 or bcrypt.
- Use HTTPS everywhere and mark session cookies `Secure`, `HttpOnly` and `SameSite`.
- Offer multi-factor authentication for anything sensitive.

## Keep secrets out of code

API keys and passwords belong in environment variables or a secrets manager. If one is ever committed to Git, treat it as leaked and rotate it, because deleting the commit isn't enough.

## Keep dependencies updated

Turn on automated update alerts, such as Dependabot, and read what they flag. Remove packages you no longer use.

## Give the least access that works

Give each service and person only the permissions they need. A compromised account with narrow access does limited damage.
