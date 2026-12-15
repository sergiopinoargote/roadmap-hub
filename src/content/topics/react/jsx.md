---
title: 'JSX'
summary: 'JSX lets you write markup inside JavaScript. It looks like HTML but follows a few rules, such as closing every tag and using className.'
figure:
  type: flow
  caption: 'What happens to the JSX you write before it reaches the screen.'
  items:
    - label: 'You write JSX'
      note: 'Markup that sits inside a JavaScript function.'
    - label: 'The build tool compiles it'
      note: 'Vite, Babel or SWC turn each tag into a function call.'
    - label: 'React creates elements'
      note: 'Plain objects that describe what the screen should show.'
    - label: 'React updates the page'
      note: 'It changes only the parts of the DOM that are different.'
resources:
  - type: docs
    title: 'Writing markup with JSX'
    url: https://react.dev/learn/writing-markup-with-jsx
  - type: docs
    title: 'Describing the UI'
    url: https://react.dev/learn/describing-the-ui
---

## What JSX is

A React component is a JavaScript function that returns what should appear on the screen. JSX is the syntax that lets you write that result as markup, right next to the logic that decides it. Browsers do not understand JSX, so a build tool turns it into normal JavaScript before the page runs.

The big idea: markup and the logic that controls it belong together, because they change together. A button and the code that handles its click live in the same place.

## The rules

JSX looks like HTML, but it is stricter:

1. **Return one root element.** Wrap siblings in a parent, or in an empty fragment `<>...</>`.
2. **Close every tag.** Write `<img />` and `<br />`, not `<img>`.
3. **Use camelCase names.** `className` instead of `class`, `onClick` instead of `onclick`, `htmlFor` instead of `for`.
4. **Use curly braces for JavaScript.** Anything inside `{ }` is an expression that React evaluates.

## Example 1: showing values

```jsx
function Greeting({ name }) {
  const hour = new Date().getHours();
  const moment = hour < 12 ? 'morning' : 'day';

  return (
    <h1 className="title">
      Good {moment}, {name}!
    </h1>
  );
}

// <Greeting name="Ana" /> shows: Good morning, Ana!
```

Inside the braces you can put variables, function calls and conditions like the ternary `a ? b : c`. You cannot put statements such as `if` or `for` directly inside the markup.

## Example 2: showing a list

```jsx
const topics = [
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'js', name: 'JavaScript' },
];

function TopicList() {
  return (
    <ul>
      {topics.map((topic) => (
        <li key={topic.id}>{topic.name}</li>
      ))}
    </ul>
  );
}
```

`map` turns each item of the array into an `<li>`. The `key` tells React which item is which, so it can update the list without redoing everything. Use a stable id, not the position in the array.

## Common mistakes

- Writing `class="box"`. It must be `className="box"`.
- Forgetting the `key` when you render a list. React shows a warning in the console.
- Returning two elements side by side without a parent.
- Putting an object inside the braces as a child, such as `{user}`. Show a field instead: `{user.name}`.

## Try it yourself

Create a `Profile` component that receives `name` and `skills` (an array of strings). Show the name in an `<h2>` and the skills in a list. If the array is empty, show the text "No skills yet" instead of an empty list.
