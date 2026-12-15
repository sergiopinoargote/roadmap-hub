---
title: 'Accessibility in React'
summary: 'Accessible React apps work with keyboards and screen readers. Start with real HTML elements, labels and focus management.'
resources:
  - type: docs
    title: 'Accessibility'
    url: https://legacy.reactjs.org/docs/accessibility.html
  - type: docs
    title: 'Accessibility (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility
---

## Everyone can use it

Many people use a keyboard, a screen reader or zoom. In React, most accessibility comes from using the right HTML element and labeling things.

```jsx
function Field() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" autoComplete="email" />
    </>
  );
}

function IconButton({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Close dialog">
      <CloseIcon aria-hidden="true" />
    </button>
  );
}

function Message({ text }) {
  return <p role="status">{text}</p>;   // announced by screen readers
}
```

```figure
type: layers
caption: "Habits that cover most cases."
items:
  - label: "Real elements"
    note: "button, a, label, nav."
    icon: code
  - label: "Labels"
    note: "Every input and icon button."
    icon: file
  - label: "Keyboard"
    note: "Tab reaches everything."
    icon: user
  - label: "Focus"
    note: "Move it into dialogs and back."
    icon: gear
```

```figure
type: compare
caption: "div or button?"
columns:
  - title: "div with onClick"
    items:
      - "Not focusable"
      - "No Enter or Space key"
      - "Not announced as a button"
  - title: "button"
    items:
      - "Focusable"
      - "Works with the keyboard"
      - "Announced correctly"
```

## Common mistakes

- Clickable `div` elements instead of buttons.
- Icon buttons without a text label.
- Removing the focus outline without a replacement.

## Try it yourself

Use only your keyboard (Tab, Shift+Tab, Enter) to go through one of your pages. Write down anything you cannot reach or understand.
