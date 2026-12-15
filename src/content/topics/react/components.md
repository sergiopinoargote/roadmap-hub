---
title: 'Components'
summary: 'A component is a function that returns a piece of the screen. You build pages by combining small components.'
resources:
  - type: docs
    title: 'Your first component'
    url: https://react.dev/learn/your-first-component
  - type: docs
    title: 'Describing the UI'
    url: https://react.dev/learn/describing-the-ui
---

## Pieces of a page

A React component is a JavaScript function whose name starts with a capital letter. It returns JSX that describes what to show.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

function App() {
  return (
    <main>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </main>
  );
}
```

```figure
type: layers
caption: "A page is a tree of components."
items:
  - label: "App"
    note: "The whole page."
    icon: browser
  - label: "Header, Main, Footer"
    note: "Big sections."
    icon: box
  - label: "Button, Card, Input"
    note: "Small reusable pieces."
    icon: code
```

Write a component once, use it many times. Each use can show different data.

```figure
type: compare
caption: "One big component or many small ones?"
columns:
  - title: "One big component"
    items:
      - "Hard to read"
      - "Hard to reuse"
      - "Many things change together"
  - title: "Small components"
    items:
      - "One clear job"
      - "Reusable"
      - "Easy to test"
```

## Common mistakes

- Starting a component name with a lowercase letter. React reads it as an HTML tag.
- Defining a component inside another one. It is recreated on every render.
- Returning two elements side by side without a wrapper or `<>...</>`.

## Try it yourself

Build a `ProductCard` component with a name and a price, and show three of them from one `App`.
