---
title: 'State'
summary: 'State is data a component remembers between renders. When state changes, React updates the screen for you.'
resources:
  - type: docs
    title: "State: a component's memory"
    url: https://react.dev/learn/state-a-components-memory
  - type: docs
    title: 'Adding interactivity'
    url: https://react.dev/learn/adding-interactivity
---

## A memory for your component

A normal variable resets every time the component runs. `useState` gives you a value that React remembers, and a function to change it.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount((c) => c - 1)}>Remove one</button>
    </div>
  );
}
```

```figure
type: flow
caption: "The state cycle."
items:
  - label: "User clicks"
    note: "An event happens."
    icon: user
  - label: "setCount"
    note: "You ask for a new value."
    icon: gear
  - label: "React re-renders"
    note: "The function runs again."
    icon: code
  - label: "Screen updates"
    note: "The new count shows."
    icon: check
```

- Never change state directly. Always use the setter.
- If the new value depends on the old one, pass a function: `setCount((c) => c + 1)`.
- Setting state does not change the variable at once. The new value appears on the next render.

```figure
type: compare
caption: "Variable or state?"
columns:
  - title: "Normal variable"
    items:
      - "Reset on each render"
      - "Changing it does not update the screen"
      - "Good for temporary values"
  - title: "State"
    items:
      - "Kept between renders"
      - "Changing it updates the screen"
      - "For data the user can change"
```

## Common mistakes

- Writing `count = count + 1`. The screen will not update.
- Changing an array or object in place. Make a new copy.
- Calling `useState` inside an `if` or a loop.

## Try it yourself

Build a like button that shows a heart and a count. Add a second click that removes the like.
