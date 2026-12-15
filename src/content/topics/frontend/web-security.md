---
title: 'Web security'
summary: 'Web security protects your users and their data. Learn the common attacks, XSS and CSRF, and the habits that stop them.'
resources:
  - type: docs
    title: 'Web security (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/Security
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## Think like a careful host

Every site on the internet is tried by attackers. You do not need to be an expert to avoid the most common problems. A few habits stop most attacks.

```figure
type: layers
caption: "Your defences, from the browser to the server."
items:
  - label: HTTPS
    note: Encrypts the connection.
    icon: lock
  - label: Safe output
    note: Never treat user text as code.
    icon: code
  - label: Server checks
    note: Validate and authorise every request.
    icon: server
  - label: Secrets kept secret
    note: Passwords and keys stay on the server.
    icon: warning
```

## XSS: someone else's code on your page

**Cross-site scripting** happens when a site puts user text on the page as HTML. An attacker types a script instead of a comment, and it runs in other people's browsers.

```js
// Dangerous: the text is read as HTML
comment.innerHTML = userText;

// Safe: the text is only text
comment.textContent = userText;
```

Frameworks like React escape text by default. The danger comes back when you bypass them, for example with `dangerouslySetInnerHTML`.

A **Content Security Policy** header adds a second layer: it tells the browser which scripts are allowed to run.

## CSRF: a request you did not mean to send

**Cross-site request forgery** tricks your browser into sending a request, such as "transfer money", to a site where you are logged in.

```figure
type: compare
caption: "Two attacks, two main defences."
columns:
  - title: XSS
    items:
      - Attacker's code runs on your page
      - Escape output
      - Use a Content Security Policy
  - title: CSRF
    items:
      - A hidden request uses your login
      - SameSite cookies
      - CSRF tokens on forms
```

```http
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly` hides the cookie from JavaScript.
- `Secure` sends it only over HTTPS.
- `SameSite=Lax` stops most cross-site requests from carrying it.

## Never trust the browser

Anyone can change what the browser sends. Checks in your JavaScript help the user, but they are not security.

```figure
type: flow
caption: "Every request must be checked on the server."
items:
  - label: Request arrives
    note: It could come from anyone.
    icon: globe
  - label: Is the user logged in?
    note: Authentication.
    icon: user
  - label: Are they allowed?
    note: Authorisation.
    icon: lock
  - label: Is the data valid?
    note: Validation.
    icon: check
```

## Passwords and secrets

- Never store passwords as plain text. Use a slow hash such as bcrypt or argon2.
- Never put API keys or secrets in front-end code or in Git. Anyone can read them.
- Keep dependencies updated: `npm audit` shows known problems.

## Common mistakes

- Using `innerHTML` with user text.
- Putting secret keys in JavaScript that runs in the browser.
- Checking permissions only in the front end.
- Using HTTP instead of HTTPS.

## Try it yourself

Make a small comment form. First show comments with `innerHTML` and type `<b>bold</b>` to see it become HTML. Then switch to `textContent` and see the difference.
