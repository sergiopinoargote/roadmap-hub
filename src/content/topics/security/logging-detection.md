---
title: 'Logging and detection'
summary: 'You cannot stop what you cannot see. Good logs and alerts show attacks early and help you understand what happened afterwards.'
resources:
  - type: docs
    title: 'Logging cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
  - type: docs
    title: 'MITRE ATT&CK'
    url: https://attack.mitre.org/
---

## See it, then react

```javascript
// Structured logs: easy to search and alert on
logger.info({
  event: 'login_failed',
  userId: 'u_123',
  ip: req.ip,
  reason: 'bad_password',
  requestId: req.id
});

// Log: logins (success and failure), permission denials, password changes,
//      admin actions, data exports, validation errors
// Do NOT log: passwords, tokens, full card numbers, personal data you do not need

// Detection idea (pseudo-query)
// more than 10 login_failed from one ip in 5 minutes  -> alert
// login success from a new country right after a failure -> alert
// admin_action outside business hours                   -> alert
```

```figure
type: flow
caption: "From event to action."
items:
  - label: "Log security events"
    note: "Structured and timestamped."
    icon: file
  - label: "Collect centrally"
    note: "Away from the server."
    icon: cloud
  - label: "Detect patterns"
    note: "Rules and alerts."
    icon: warning
  - label: "Respond"
    note: "Investigate and block."
    icon: gear
```

```figure
type: compare
caption: "Log what, and what not?"
columns:
  - title: "Log"
    items:
      - "Logins and failures"
      - "Permission denials"
      - "Admin actions"
  - title: "Never log"
    items:
      - "Passwords and tokens"
      - "Full card numbers"
      - "Unneeded personal data"
```

Send logs to a separate place. An attacker who gets into the server will try to erase local logs.

## Common mistakes

- Logging everything, so no one can find the useful lines.
- Alerts nobody reads, until nobody trusts them.
- Logs without a request id or time zone, which makes a timeline impossible.

## Try it yourself

Add a structured log for failed logins and write the one alert rule you would want to wake you up.
