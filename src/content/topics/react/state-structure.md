---
title: 'Structuring state'
summary: 'Good state is small and has one source of truth. Store the minimum, and calculate everything else while rendering.'
resources:
  - type: docs
    title: 'Choosing the state structure'
    url: https://react.dev/learn/choosing-the-state-structure
  - type: docs
    title: 'Managing state'
    url: https://react.dev/learn/managing-state
---

## Keep state minimal

The more places that hold the same fact, the easier it is for them to disagree. Store each fact once.

```jsx
// Avoid: duplicated data that can get out of sync
const [items, setItems] = useState([...]);
const [selectedItem, setSelectedItem] = useState(items[0]);   // a copy!

// Better: store only the id, find the object when rendering
const [items, setItems] = useState([...]);
const [selectedId, setSelectedId] = useState(items[0].id);
const selectedItem = items.find((i) => i.id === selectedId);

// Avoid: values you can calculate
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [fullName, setFullName] = useState('');   // redundant

// Better
const fullName = firstName + ' ' + lastName;
```

```figure
type: layers
caption: "Rules for structuring state."
items:
  - label: "No duplicates"
    note: "Store an id, not a copy."
    icon: box
  - label: "No calculated values"
    note: "Compute them while rendering."
    icon: code
  - label: "Group related values"
    note: "Use one object for values that change together."
    icon: database
  - label: "Avoid deep nesting"
    note: "Flat data is easier to update."
    icon: gear
```

```figure
type: compare
caption: "Which state is better?"
columns:
  - title: "Messy state"
    items:
      - "isLoading, isError and isSuccess together"
      - "Impossible combinations"
      - "Many places to update"
  - title: "Clean state"
    items:
      - "status: \"loading\" | \"error\" | \"success\""
      - "Only valid values"
      - "One place to update"
```

## Common mistakes

- Copying props into state, then the copy gets stale.
- Storing a whole object when an id is enough.
- Several booleans that can contradict each other.

## Try it yourself

Refactor a component that has `isLoading`, `isError` and `isDone` booleans into one `status` string.
