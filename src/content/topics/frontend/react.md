---
title: 'A UI framework'
summary: 'React builds interfaces from small reusable pieces called components. When data changes, React updates the screen for you.'
resources:
  - type: docs
    title: 'Learn React'
    url: https://react.dev/learn
  - type: docs
    title: 'Vue introduction'
    url: https://vuejs.org/guide/introduction.html
---

## Build screens from pieces

A web page is made of parts that repeat: buttons, cards, menus. In React each part is a **component**, a function that returns what to show. You build small components and put them together like blocks.

```figure
type: layers
caption: "Components inside components."
items:
  - label: App
    note: The whole page.
    icon: browser
  - label: ProductList
    note: A list of cards.
    icon: box
  - label: ProductCard
    note: One card, reused many times.
    icon: file
  - label: Button
    note: The smallest piece.
    icon: check
```

## Your first component

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

function App() {
  return (
    <div>
      <Greeting name="Ana" />
      <Greeting name="Luis" />
    </div>
  );
}
```

`name` is a **prop**: a value passed in, like an argument to a function. The same component shows different results.

## State: data that changes

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

`useState(0)` gives you the current value and a function to change it. When you call `setCount`, React draws the component again with the new value.

```figure
type: flow
caption: "How React reacts to change."
items:
  - label: User clicks
    note: An event fires.
    icon: user
  - label: You set state
    note: setCount(count + 1)
    icon: code
  - label: React re-renders
    note: Runs your component again.
    icon: gear
  - label: Screen updates
    note: Only what changed.
    icon: browser
```

## Showing a list

```jsx
const fruits = ['apple', 'pear', 'plum'];

function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
```

## Props down, events up

```figure
type: compare
caption: "Who owns what."
columns:
  - title: Props
    items:
      - Passed from parent to child
      - Read only
      - Configure a component
  - title: State
    items:
      - Lives inside a component
      - Can change with a setter
      - Causes a new render
```

## Common mistakes

- Changing state directly, such as `count = count + 1`. Always use the setter.
- Forgetting the `key` when rendering lists.
- Starting a component name with a lowercase letter. Components start with a capital.

## Try it yourself

Build a `LikeButton` component that shows a heart and a number. Each click adds one like. Use it three times on a page to see that each copy has its own count.
