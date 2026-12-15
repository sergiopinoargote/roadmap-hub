---
title: 'Cross-site request forgery'
summary: 'CSRF tricks your browser into sending a request to a site where you are logged in. The site must check that the request really came from its own pages.'
resources:
  - type: docs
    title: 'CSRF prevention'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
  - type: docs
    title: 'Cookies (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
---

## The browser sends cookies for you

```html
<!-- Evil page, while you are logged in to bank.example in another tab -->
<form action="https://bank.example/transfer" method="POST" id="f">
  <input name="to" value="attacker"> <input name="amount" value="1000">
</form>
<!-- The browser sends your bank cookie automatically with this request -->

// Defenses (server side)
// 1. SameSite cookies: Lax or Strict stops most cross-site sends
res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' });

// 2. CSRF token: a secret value the attacker's page cannot know
// <input type="hidden" name="_csrf" value="{{ token }}">
if (req.body._csrf !== req.session.csrfToken) return res.status(403).end();

// 3. Never change data with GET. Use POST, PUT, DELETE.
// 4. For APIs using Authorization headers (not cookies) CSRF does not apply.
```

```figure
type: flow
caption: "A CSRF attack."
items:
  - label: "You are logged in"
    note: "Bank cookie in the browser."
    icon: user
  - label: "You visit an evil page"
    note: "Hidden form."
    icon: warning
  - label: "Browser sends the request"
    note: "With your cookie."
    icon: browser
  - label: "Bank obeys"
    note: "Money moves."
    icon: database
```

```figure
type: layers
caption: "Defenses."
items:
  - label: "SameSite cookies"
    note: "Lax or Strict."
    icon: lock
  - label: "CSRF tokens"
    note: "Secret per session."
    icon: check
  - label: "Check Origin header"
    note: "Reject foreign origins."
    icon: globe
  - label: "No state change on GET"
    note: "Use POST or PUT."
    icon: gear
```

## Common mistakes

- Using GET links for actions such as delete or transfer.
- Sharing one fixed CSRF token for everyone.
- Turning CSRF protection off in the framework to "fix" an error.

## Try it yourself

Find where your framework enables CSRF protection and send a form without the token to see it rejected.
