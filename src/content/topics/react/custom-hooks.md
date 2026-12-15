---
title: 'Custom hooks'
summary: 'A custom hook is your own function that reuses logic with state and effects. Its name starts with use.'
resources:
  - type: docs
    title: 'Reusing logic with custom hooks'
    url: https://react.dev/learn/reusing-logic-with-custom-hooks
  - type: docs
    title: 'Built-in hooks'
    url: https://react.dev/reference/react/hooks
---

## Reuse logic, not markup

When two components need the same state and effect, move that code into a function named `useSomething`. Each component gets its own copy of the state.

```jsx
import { useEffect, useState } from 'react';

function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  return online;
}

function StatusBar() {
  const online = useOnlineStatus();
  return <p>{online ? 'Online' : 'Offline'}</p>;
}
```

```figure
type: flow
caption: "Before and after."
items:
  - label: "Same code in 3 components"
    note: "Hard to keep in sync."
    icon: warning
  - label: "Move to useOnlineStatus"
    note: "One place."
    icon: code
  - label: "Call it anywhere"
    note: "Each gets its own state."
    icon: check
```

```figure
type: compare
caption: "Component or hook?"
columns:
  - title: "Component"
    items:
      - "Returns JSX"
      - "Shows something"
      - "Name starts with a capital"
  - title: "Custom hook"
    items:
      - "Returns values or functions"
      - "Shares logic"
      - "Name starts with use"
```

## Rules

- Call hooks only at the top level of a component or another hook.
- Name it `use...` so tools can check the rules.
- Share logic, not state: two components using one hook do not share values.

## Common mistakes

- Extracting a hook for code used only once, before there is a need.
- Calling hooks inside `if` or loops.
- Expecting two components to share state just because they use the same hook.

## Try it yourself

Write `useLocalStorage(key, initial)` that works like `useState` but saves the value in `localStorage`.
