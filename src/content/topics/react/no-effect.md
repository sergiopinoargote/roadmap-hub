---
title: 'You might not need an effect'
summary: 'Many effects are not needed. Calculate values while rendering and handle actions in event handlers. Your code gets shorter and safer.'
resources:
  - type: docs
    title: 'You might not need an effect'
    url: https://react.dev/learn/you-might-not-need-an-effect
  - type: docs
    title: 'Escape hatches'
    url: https://react.dev/learn/escape-hatches
---

## Effects are an escape hatch

An effect is for syncing with something outside React. If you only transform data or react to a click, you do not need one.

```jsx
// Not needed: an effect to compute a value
function Bad({ items }) {
  const [count, setCount] = useState(0);
  useEffect(() => setCount(items.length), [items]);
  return <p>{count}</p>;
}

// Better: calculate it while rendering
function Good({ items }) {
  const count = items.length;
  return <p>{count}</p>;
}

// Better: handle it in the event, not in an effect
function Save() {
  function handleClick() {
    sendToServer();
    showToast('Saved');
  }
  return <button onClick={handleClick}>Save</button>;
}
```

```figure
type: compare
caption: "Effect or not?"
columns:
  - title: "No effect needed"
    items:
      - "Values you can calculate from props or state"
      - "Work that starts from a click"
      - "Resetting state when a prop changes: use a key"
  - title: "Effect needed"
    items:
      - "Timers and subscriptions"
      - "Talking to a non-React widget"
      - "Syncing with the browser, such as the title"
```

```figure
type: flow
caption: "Ask before writing an effect."
items:
  - label: "Is it caused by a user action?"
    note: "Use an event handler."
    icon: user
  - label: "Can I calculate it?"
    note: "Do it during render."
    icon: code
  - label: "Is it outside React?"
    note: "Now use an effect."
    icon: gear
```

## Common mistakes

- Copying props into state, then syncing them with an effect.
- Chains of effects where one sets state that triggers the next.
- Fetching data without cleanup, which can show old answers.

## Try it yourself

Take a component that stores `fullName` in state and updates it with an effect from `firstName` and `lastName`. Remove the state and effect.
