---
title: 'API versioning'
summary: 'Versioning lets you change an API without breaking the apps that already use it.'
resources:
  - type: docs
    title: 'Web API design best practices'
    url: https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
  - type: article
    title: 'REST API tutorial'
    url: https://restfulapi.net/
---

## Change without breaking

Once clients use your API, you cannot freely rename or remove things. Adding is usually safe. Changing or removing is a **breaking change** and needs a new version.

```http
# Version in the URL (most common, easy to see)
GET /v1/users/7
GET /v2/users/7

# Version in a header
GET /users/7
Accept: application/vnd.myapp.v2+json

# Safe change: adding a field does not break old clients
{ "id": 7, "name": "Ana", "avatarUrl": "https://..." }

# Breaking change: renaming or removing needs a new version
{ "id": 7, "fullName": "Ana" }   // name -> fullName: old clients break
```

```figure
type: compare
caption: "Breaking or safe?"
columns:
  - title: "Safe"
    items:
      - "Add a new field"
      - "Add a new endpoint"
      - "Add an optional parameter"
  - title: "Breaking"
    items:
      - "Rename or remove a field"
      - "Change a type"
      - "Change the meaning of a value"
```

```figure
type: flow
caption: "A calm migration."
items:
  - label: "Release v2"
    note: "v1 keeps working."
    icon: server
  - label: "Announce"
    note: "Give a deadline."
    icon: file
  - label: "Clients move"
    note: "At their own pace."
    icon: user
  - label: "Retire v1"
    note: "After the date."
    icon: check
```

## Common mistakes

- Making breaking changes without a version.
- Keeping many old versions forever.
- Not telling clients about deprecation dates.

## Try it yourself

You must rename `name` to `fullName` in a response. Write how you would roll it out so old apps keep working.
