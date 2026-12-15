---
title: 'Events'
summary: 'Events are things that happen on a page, like clicks and key presses. You listen for them and run code in response.'
resources:
  - type: docs
    title: 'Event reference (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/API/Event
  - type: course
    title: 'Introduction to events'
    url: https://javascript.info/events
---

## Pages react to people

Every click, key press, scroll or form submit is an **event**. To react, you attach an **event listener**: a function that runs when the event happens.

```figure
type: flow
caption: "From a click to a change on the page."
items:
  - label: User clicks
    note: Something happens.
    icon: user
  - label: Browser fires an event
    note: It creates a click event.
    icon: browser
  - label: Your listener runs
    note: The function you attached.
    icon: code
  - label: Page changes
    note: The DOM is updated.
    icon: check
```

## Your first listener

```html
<button id="like">Like</button>
<p id="count">0 likes</p>
```

```js
const button = document.querySelector('#like');
const count = document.querySelector('#count');
let likes = 0;

button.addEventListener('click', () => {
  likes = likes + 1;
  count.textContent = likes + ' likes';
});
```

`addEventListener` takes the event name and the function to run.

## Useful events

- `click`: a mouse click or a tap.
- `input`: the text in a field changed.
- `submit`: a form was sent.
- `keydown`: a key was pressed.
- `change`: a select or checkbox changed.

## The event object

The browser hands your function an object with details.

```js
const field = document.querySelector('#name');

field.addEventListener('input', (event) => {
  console.log('You typed:', event.target.value);
});
```

`event.target` is the element that fired the event.

## Forms: stop the page reload

```js
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // do not reload the page
  console.log('Form sent!');
});
```

## One listener for many items

```figure
type: compare
caption: "Event delegation saves work."
columns:
  - title: One listener each
    items:
      - 100 buttons
      - 100 listeners
      - New buttons need new listeners
  - title: One on the parent
    items:
      - 100 buttons
      - 1 listener
      - New buttons work automatically
```

```js
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    event.target.classList.toggle('done');
  }
});
```

## Common mistakes

- Writing `addEventListener('click', run())`. The parentheses call the function immediately. Write `run` without them.
- Forgetting `event.preventDefault()` on a form.
- Looking for the element before it exists on the page.

## Try it yourself

Build a counter with plus and minus buttons. Show the number on the page and make sure it never goes below zero.
