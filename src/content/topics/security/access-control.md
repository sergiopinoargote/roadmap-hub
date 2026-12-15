---
title: 'Broken access control'
summary: 'Access control decides what each user may do. It must be checked on the server for every request, never only in the interface.'
resources:
  - type: docs
    title: 'Authorization cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## Logged in is not allowed

```javascript
// BROKEN: only checks that the user is logged in
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  res.json(invoice);                       // any user can read any invoice (IDOR)
});

// FIXED: check ownership on the server, every time
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  if (!invoice || invoice.ownerId !== req.user.id) {
    return res.status(404).end();          // do not reveal that it exists
  }
  res.json(invoice);
});

// Role check for admin features
function requireRole(role) {
  return (req, res, next) =>
    req.user.roles.includes(role) ? next() : res.status(403).end();
}
app.delete('/users/:id', requireLogin, requireRole('admin'), deleteUser);
```

```figure
type: flow
caption: "Every request."
items:
  - label: "Who are you?"
    note: "Authentication."
    icon: user
  - label: "What are you doing?"
    note: "Action and resource."
    icon: file
  - label: "Allowed?"
    note: "Check role and owner."
    icon: lock
  - label: "Yes or deny"
    note: "403 or 404 if not."
    icon: check
```

```figure
type: layers
caption: "Models."
items:
  - label: "RBAC"
    note: "Permissions by role: admin, editor."
    icon: user
  - label: "ABAC"
    note: "Rules by attributes: owner, department."
    icon: gear
  - label: "Ownership checks"
    note: "This row belongs to you."
    icon: lock
```

This is the number one risk in the OWASP list. Default to deny and test with two different users.

## Common mistakes

- Trusting an ID from the URL or body without checking the owner (IDOR).
- Hiding admin buttons but leaving the endpoints open.
- Checking permissions in the frontend only.

## Try it yourself

Log in as user A, copy a resource URL, then open it as user B. It must fail.
