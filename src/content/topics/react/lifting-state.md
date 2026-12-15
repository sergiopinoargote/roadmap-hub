---
title: 'Sharing state'
summary: 'When two components need the same data, move the state up to their closest common parent and pass it down as props.'
resources:
  - type: docs
    title: 'Sharing state between components'
    url: https://react.dev/learn/sharing-state-between-components
  - type: docs
    title: 'Managing state'
    url: https://react.dev/learn/managing-state
---

## Share state between siblings

Siblings cannot pass data to each other directly. Put the state in their parent. The parent gives each child the value and a function to change it.

```jsx
function Parent() {
  const [query, setQuery] = useState('');

  return (
    <>
      <SearchBox query={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}

function SearchBox({ query, onChange }) {
  return <input value={query} onChange={(e) => onChange(e.target.value)} />;
}

function Results({ query }) {
  return <p>Searching for: {query}</p>;
}
```

```figure
type: flow
caption: "Data down, events up."
items:
  - label: "Parent"
    note: "Owns the state."
    icon: box
  - label: "Props down"
    note: "Value and setter."
    icon: code
  - label: "Child event"
    note: "User types."
    icon: user
  - label: "Parent updates"
    note: "Both children refresh."
    icon: check
```

```figure
type: compare
caption: "Where should state live?"
columns:
  - title: "Close to where it is used"
    items:
      - "Easier to understand"
      - "Fewer re-renders"
      - "Default choice"
  - title: "Lifted to a parent"
    items:
      - "Needed by several components"
      - "One source of truth"
      - "Only when you need to share"
```

## Common mistakes

- Lifting state higher than needed.
- Keeping a copy of the same value in both children.
- Passing the state down many levels. Consider context for that case.

## Try it yourself

Build two temperature inputs (Celsius and Fahrenheit) that stay in sync, using one state value in the parent.
