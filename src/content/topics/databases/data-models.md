---
title: 'Data models'
summary: 'A data model is the plan of your data: what things exist, what you store about each, and how they relate. Draw it before you create tables.'
resources:
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
  - type: docs
    title: 'PostgreSQL tutorial'
    url: https://www.postgresql.org/docs/current/tutorial.html
---

## Draw before you build

Start from the questions the app must answer. List the **entities** (things), their **attributes** (details) and the **relationships** between them.

```text
Blog example

ENTITIES                 RELATIONSHIPS
User  (id, name)         User 1 --- N Post       (a user writes many posts)
Post  (id, title, body)  Post N --- N Tag        (needs a post_tags table)
Tag   (id, label)        Post 1 --- N Comment

-- SQL
CREATE TABLE post_tags (
  post_id INTEGER REFERENCES posts(id),
  tag_id  INTEGER REFERENCES tags(id),
  PRIMARY KEY (post_id, tag_id)
);
```

```figure
type: flow
caption: "Modeling steps."
items:
  - label: "List entities"
    note: "User, Post, Tag."
    icon: box
  - label: "Add attributes"
    note: "Name, title."
    icon: file
  - label: "Draw relationships"
    note: "One-to-many, many-to-many."
    icon: database
  - label: "Create tables"
    note: "Keys and constraints."
    icon: code
```

```figure
type: layers
caption: "Levels of a model."
items:
  - label: "Conceptual"
    note: "Ideas, for everyone."
    icon: globe
  - label: "Logical"
    note: "Entities and keys."
    icon: box
  - label: "Physical"
    note: "Real tables and types."
    icon: database
```

## Common mistakes

- Opening the editor and creating tables with no plan.
- Modeling the screens instead of the real-world things.
- Ignoring how data will be queried.

## Try it yourself

Draw the model for a library: books, members and loans. Find the many-to-many relationship.
