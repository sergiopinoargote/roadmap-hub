---
title: 'Props'
summary: 'Props are the inputs of a component. The parent passes them down, and the child only reads them.'
resources:
  - type: docs
    title: 'Passing props to a component'
    url: https://react.dev/learn/passing-props-to-a-component
  - type: docs
    title: 'Describing the UI'
    url: https://react.dev/learn/describing-the-ui
---

## Inputs for components

Props work like function arguments. You write them as attributes, and the component receives them as an object.

```jsx
function Button({ label, onClick, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

function App() {
  return <Button label="Save" onClick={() => alert('Saved')} />;
}

function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

```figure
type: flow
caption: "Data flows down."
items:
  - label: "Parent"
    note: "Owns the data."
    icon: user
  - label: "Props"
    note: "Passed as attributes."
    icon: box
  - label: "Child"
    note: "Reads and shows them."
    icon: check
```

- Use `children` to put content inside a component.
- Give a prop a default value with `= value`.
- Functions can be props too, such as `onClick`.

```figure
type: compare
caption: "Props or state?"
columns:
  - title: "Props"
    items:
      - "Come from the parent"
      - "Read only"
      - "Change when the parent changes"
  - title: "State"
    items:
      - "Owned by the component"
      - "Changed with a setter"
      - "Changes cause a re-render"
```

## Common mistakes

- Changing a prop inside the child. Props are read only.
- Passing a whole object when the child only needs one field.
- Calling the function with `onClick={fn()}` instead of `onClick={fn}`.

## Try it yourself

Create an `Avatar` component with props `name` and `size`, and a default size. Use it three times with different values.
