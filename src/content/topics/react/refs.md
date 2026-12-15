---
title: 'Refs'
summary: 'A ref holds a value that React remembers but does not display. It is also how you reach a real DOM element, such as an input.'
resources:
  - type: docs
    title: 'Referencing values with refs'
    url: https://react.dev/learn/referencing-values-with-refs
  - type: docs
    title: 'Manipulating the DOM with refs'
    url: https://react.dev/learn/manipulating-the-dom-with-refs
---

## A box React does not watch

`useRef` gives you an object with one field, `.current`. Changing it does **not** re-render the component.

```jsx
import { useRef } from 'react';

function SearchBox() {
  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}

function Stopwatch() {
  const idRef = useRef(null);       // remember a timer id without re-rendering
  function start() { idRef.current = setInterval(tick, 1000); }
  function stop() { clearInterval(idRef.current); }
  return <button onClick={start}>Start</button>;
}
```

```figure
type: compare
caption: "State or ref?"
columns:
  - title: "State"
    items:
      - "Shown on screen"
      - "Changing it re-renders"
      - "For data the user sees"
  - title: "Ref"
    items:
      - "Not shown on screen"
      - "Changing it does not re-render"
      - "For DOM nodes and timer ids"
```

```figure
type: flow
caption: "Focus an input with a ref."
items:
  - label: "ref={inputRef}"
    note: "Attach to the input."
    icon: code
  - label: "React sets current"
    note: "Points to the DOM element."
    icon: box
  - label: "inputRef.current.focus()"
    note: "Use it in a handler."
    icon: check
```

## Common mistakes

- Reading or writing `ref.current` during render. Do it in handlers or effects.
- Using a ref for data that should be shown. Use state.
- Using refs to change the page by hand when state would do.

## Try it yourself

Add a button that scrolls a long list to the bottom, using a ref on the last item and `scrollIntoView()`.
