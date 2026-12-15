---
title: 'Authorization'
summary: 'Authorization answers: what are you allowed to do? It runs after authentication, on every request.'
resources:
  - type: docs
    title: 'OWASP authorization cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## Who can do what

Knowing who the user is does not mean they can do everything. Check permissions on the **server**, for each action and each resource.

```js
const permissions = {
  admin:  ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
};

function can(user, action) {
  return permissions[user.role]?.includes(action) ?? false;
}

// Check the role AND the ownership
app.delete('/posts/:id', requireAuth, async (req, res) => {
  const post = await getPost(req.params.id);
  if (!post) return res.status(404).end();

  const isOwner = post.authorId === req.user.id;
  if (!isOwner && !can(req.user, 'delete')) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  await removePost(post.id);
  res.status(204).end();
});
```

```figure
type: flow
caption: "Two separate checks."
items:
  - label: "Authentication"
    note: "Who are you?"
    icon: user
  - label: "Authorization"
    note: "Can you do this?"
    icon: lock
  - label: "Action"
    note: "Allowed, or 403."
    icon: check
```

```figure
type: compare
caption: "Role-based or ownership-based?"
columns:
  - title: "Role-based"
    items:
      - "admin, editor, viewer"
      - "Simple to manage"
      - "Good for features"
  - title: "Ownership-based"
    items:
      - "Only the author can edit"
      - "Checks the resource"
      - "Needed for user data"
```

## Common mistakes

- Hiding a button in the UI and calling that security. The API must check too.
- Trusting an `id` or `role` sent by the client.
- Forgetting the ownership check, so users can read each other's data.

## Try it yourself

For a notes API, write the rule for who can read, edit and delete a note. Then test that user B cannot touch user A's note.
