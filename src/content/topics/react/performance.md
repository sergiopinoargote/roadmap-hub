---
title: 'Performance'
summary: 'Most React apps are fast already. Measure first, then use memo, useMemo and useCallback only where a real slowdown appears.'
resources:
  - type: docs
    title: 'memo'
    url: https://react.dev/reference/react/memo
  - type: docs
    title: 'useMemo'
    url: https://react.dev/reference/react/useMemo
---

## Measure before you optimize

React re-renders a component when its state or props change, and also its children. This is usually fast. Use the **React DevTools Profiler** to find slow parts before changing code.

```figure
type: flow
caption: "A sensible order."
items:
  - label: "Notice it is slow"
    note: "A real symptom."
    icon: warning
  - label: "Measure"
    note: "Profiler shows where."
    icon: gear
  - label: "Fix the cause"
    note: "Often move state down."
    icon: code
  - label: "Measure again"
    note: "Did it help?"
    icon: check
```

```jsx
import { memo, useMemo, useCallback, useState } from 'react';

const Row = memo(function Row({ item, onSelect }) {
  console.log('render', item.id);
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});

function List({ items }) {
  const [selected, setSelected] = useState(null);

  const sorted = useMemo(
    () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  );
  const handleSelect = useCallback((id) => setSelected(id), []);

  return <ul>{sorted.map((i) => <Row key={i.id} item={i} onSelect={handleSelect} />)}</ul>;
}
```

```figure
type: layers
caption: "Tools, from simplest to most specific."
items:
  - label: "Move state closer"
    note: "Fewer components re-render."
    icon: box
  - label: "memo"
    note: "Skip a child if props are the same."
    icon: gear
  - label: "useMemo"
    note: "Remember a costly calculation."
    icon: code
  - label: "useCallback"
    note: "Keep a function identity stable."
    icon: code
```

## Common mistakes

- Wrapping everything in `memo` without measuring.
- Passing new objects or functions as props, which breaks `memo`.
- Missing dependencies in `useMemo` or `useCallback`, giving stale values.

## Try it yourself

Make a list of 2,000 rows with a text input above it. Notice the typing lag, then fix it by moving the input state into its own component.
