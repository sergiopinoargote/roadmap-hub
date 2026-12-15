---
title: 'Security headers'
summary: 'Security headers are instructions your server sends so the browser turns on extra protections. They are cheap and very effective.'
resources:
  - type: docs
    title: 'Content Security Policy (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  - type: docs
    title: 'Web security (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/Security
---

## Ask the browser to help

```nginx
# Security headers (nginx example)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

# Express: let Helmet set sensible defaults
#   import helmet from 'helmet';
#   app.use(helmet());

# Test your site: securityheaders.com or the browser's network tab
```

```figure
type: layers
caption: "Key headers."
items:
  - label: "Content-Security-Policy"
    note: "What may load and run."
    icon: lock
  - label: "Strict-Transport-Security"
    note: "Always use HTTPS."
    icon: globe
  - label: "X-Content-Type-Options"
    note: "No type guessing."
    icon: file
  - label: "Referrer-Policy"
    note: "Limit URL leaks."
    icon: gear
  - label: "frame-ancestors"
    note: "Stop clickjacking."
    icon: warning
```

```figure
type: flow
caption: "Rolling out a CSP safely."
items:
  - label: "Report-only mode"
    note: "Watch, do not block."
    icon: file
  - label: "Fix violations"
    note: "Remove inline code."
    icon: code
  - label: "Enforce"
    note: "Turn blocking on."
    icon: lock
```

## Common mistakes

- Setting `script-src *` or `unsafe-inline`, which makes CSP almost useless.
- Enabling HSTS on a site that is not fully HTTPS yet.
- Adding headers only on some routes.

## Try it yourself

Scan your site with securityheaders.com, add Helmet or the nginx lines, and scan again.
