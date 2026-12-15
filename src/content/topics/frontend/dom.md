---
title: 'The DOM'
summary: 'The DOM is the live tree of elements the browser builds from your HTML. JavaScript can read it and change it.'
resources:
  - type: docs
    title: 'Document Object Model (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
  - type: course
    title: 'Document tutorial'
    url: https://javascript.info/document
---

## The page as a tree

When the browser reads your HTML, it builds a tree of objects in memory. That tree is the **DOM** (Document Object Model). JavaScript can find any branch of the tree and change it, and the page updates instantly.

```figure
type: flow
caption: "HTML becomes a DOM tree. JavaScript edits the tree."
items:
  - label: HTML text
    note: What you wrote.
    icon: file
  - label: DOM tree
    note: Objects the browser keeps in memory.
    icon: box
  - label: JavaScript changes it
    note: Add, remove or edit elements.
    icon: code
  - label: The screen updates
    note: You see the change.
    icon: browser
```

## Find an element

```html
<h1 id="title">Hello</h1>
<button class="btn">Change</button>
```

```js
const title = document.querySelector('#title');
const button = document.querySelector('.btn');
```

`querySelector` takes the same selectors as CSS. It returns the first match. Use `querySelectorAll` to get all matches.

## Change an element

```js
title.textContent = 'Hello, Ana!';    // change the text
title.classList.add('highlight');     // add a CSS class
title.style.color = 'tomato';         // change one style
```

Prefer `classList` and CSS classes over setting styles one by one.

## Create and add elements

```js
const list = document.querySelector('ul');

const item = document.createElement('li');
item.textContent = 'Learn the DOM';

list.append(item);
```

```figure
type: layers
caption: "Three steps to add something new."
items:
  - label: Create
    note: document.createElement('li')
    icon: box
  - label: Fill
    note: Set its text or attributes.
    icon: gear
  - label: Insert
    note: Add it to a parent with append.
    icon: check
```

## Be careful with innerHTML

```js
// Risky if the text comes from a user:
box.innerHTML = userText;

// Safe: text is never treated as HTML
box.textContent = userText;
```

Putting user text into `innerHTML` can let attackers run their own code. Use `textContent` for plain text.

## Common mistakes

- Running the script before the element exists. Put your `script` tag at the end of `body` or use the `defer` attribute.
- Getting `null` because the selector has a typo, then calling `.textContent` on it.
- Using `innerHTML` with user input.

## Try it yourself

Make a page with an empty `<ul>` and a button. Write JavaScript that finds the list and, each time the button is clicked, adds a new `<li>`. (You will learn clicks in the next lesson.)
