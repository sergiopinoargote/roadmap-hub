---
title: 'CSS'
summary: 'CSS controls how HTML looks: colours, fonts, spacing and layout. You select elements and give them rules.'
resources:
  - type: docs
    title: 'CSS reference (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/CSS
  - type: course
    title: 'Learn CSS'
    url: https://web.dev/learn/css
---

## What CSS is

HTML says what is on the page. **CSS** says how it looks. With CSS you change colours, fonts, spacing and the position of things.

```figure
type: flow
caption: "A CSS rule picks elements and changes how they look."
items:
  - label: Selector
    note: Which elements? For example every p.
    icon: code
  - label: Property
    note: What to change? For example color.
    icon: gear
  - label: Value
    note: Change it to what? For example blue.
    icon: check
```

## Your first rule

```css
p {
  color: darkblue;
  font-size: 18px;
}
```

`p` is the selector. Everything between `{ }` is the list of declarations. Each one has a property, a colon, a value and a semicolon.

## Three ways to pick elements

```css
/* by tag: all paragraphs */
p { margin: 0 0 1rem; }

/* by class: elements with class="card" */
.card { padding: 1rem; border: 1px solid #ccc; }

/* by id: the one element with id="title" */
#title { font-size: 2rem; }
```

```html
<h1 id="title">My site</h1>
<div class="card">A card</div>
<div class="card">Another card</div>
```

Use classes most of the time. An id must be unique on the page.

## Add CSS to a page

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
```

Put your rules in `styles.css` and link it from the `head`. One file can style many pages.

## When two rules fight

```figure
type: compare
caption: "Later and more specific rules win."
columns:
  - title: Loses
    items:
      - 'p { color: red; }'
      - Written first
  - title: Wins
    items:
      - '.intro { color: green; }'
      - Class is more specific than tag
```

The browser prefers the more specific selector. If they are equally specific, the one written last wins.

## Common mistakes

- Forgetting the semicolon at the end of a declaration.
- Writing `color: blue` but spelling a property wrong, such as `colour`.
- Using the id selector `#` when you meant the class selector `.`.
- Forgetting to link the stylesheet.

## Try it yourself

Create `styles.css`. Make every `h1` red, give the class `.card` a grey border and padding, and link the file from your HTML page.
