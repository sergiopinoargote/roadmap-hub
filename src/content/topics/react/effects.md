---
title: 'Effects'
summary: 'An effect runs code after the screen updates, to sync your component with something outside React: timers, the page title, a server.'
resources:
  - type: docs
    title: 'Synchronizing with effects'
    url: https://react.dev/learn/synchronizing-with-effects
  - type: docs
    title: 'Lifecycle of reactive effects'
    url: https://react.dev/learn/lifecycle-of-reactive-effects
---

## Sync with the outside world

Rendering must only calculate what to show. Anything else, like starting a timer or changing `document.title`, goes in `useEffect`.

```jsx
import { useEffect, useState } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);       // cleanup
  }, []);                                 // run once

  return <p>{time.toLocaleTimeString()}</p>;
}

function Title({ text }) {
  useEffect(() => {
    document.title = text;
  }, [text]);                             // run when text changes
  return null;
}
```

```figure
type: flow
caption: "When an effect runs."
items:
  - label: "Render"
    note: "React draws the screen."
    icon: code
  - label: "Effect runs"
    note: "Your code does its job."
    icon: gear
  - label: "Value changes"
    note: "Dependencies differ."
    icon: warning
  - label: "Cleanup, then run again"
    note: "Old work is undone first."
    icon: check
```

```figure
type: compare
caption: "The dependency array."
columns:
  - title: "[]"
    items:
      - "Run once, after the first render"
      - "Cleanup on removal"
      - "For set-up work"
  - title: "[a, b]"
    items:
      - "Run when a or b change"
      - "Cleanup before each re-run"
      - "For syncing values"
```

## Common mistakes

- Forgetting the cleanup, so timers and listeners pile up.
- Leaving out a value that the effect uses from the dependency array.
- Using an effect for something you can calculate during render.

## Try it yourself

Write a component that listens to the window `resize` event, shows the width, and removes the listener on cleanup.
