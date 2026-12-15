---
title: 'Forms'
summary: 'Forms collect information from users. Good forms use labels, the right input types and simple validation.'
resources:
  - type: docs
    title: 'The form element (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form
  - type: course
    title: 'Learn Forms'
    url: https://web.dev/learn/forms
---

## What a form is

A form lets people send you information: a name, an email, a message. Every field is an **input**, and each input needs a **label** so people know what to type.

```figure
type: flow
caption: "What happens when someone submits a form."
items:
  - label: User types
    note: Fills in the fields.
    icon: user
  - label: Browser checks
    note: Required fields, email format.
    icon: check
  - label: Data is sent
    note: To a server or to your JavaScript.
    icon: server
```

## A complete small form

```html
<form id="contact">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="msg">Message</label>
  <textarea id="msg" name="message" rows="4"></textarea>

  <button type="submit">Send</button>
</form>
```

- `for` in the label must match the `id` of the input. Clicking the label then focuses the field, and screen readers read it aloud.
- `type="email"` gives you an email keyboard on phones and a free format check.
- `required` stops the form if the field is empty.

## Pick the right input type

```figure
type: compare
caption: "The right type gives you checks and better keyboards."
columns:
  - title: Plain text for everything
    items:
      - type="text" for an email
      - No automatic check
      - Wrong keyboard on phones
  - title: Specific types
    items:
      - type="email", "tel", "number", "date"
      - Built-in validation
      - The right keyboard appears
```

## Read the data with JavaScript

```js
const form = document.querySelector('#contact');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('name'), data.get('email'));
});
```

`FormData` collects every field that has a `name`.

## Common mistakes

- Using only a `placeholder` instead of a real `label`. The placeholder disappears when typing.
- Forgetting the `name` attribute, so the field is not sent.
- Trusting only browser checks. The server must check the data again.

## Try it yourself

Build a sign-up form with name, email and password (`type="password"`). Make all fields required and print the name and email in the console when the form is submitted.
