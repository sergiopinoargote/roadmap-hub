---
title: 'Semantic HTML'
summary: 'Semantic HTML uses elements that describe their meaning, like header, nav and main, so people and machines understand the page.'
resources:
  - type: docs
    title: 'Semantics glossary (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Glossary/Semantics
  - type: course
    title: 'Learn HTML'
    url: https://web.dev/learn/html
---

## Why meaning matters

You can build a whole page with `<div>` boxes. It will look fine, but a screen reader and a search engine will see a pile of boxes with no meaning. **Semantic** elements say what each part is.

```figure
type: compare
caption: "Same look, very different meaning."
columns:
  - title: Only divs
    items:
      - div class="top"
      - div class="menu"
      - div class="content"
  - title: Semantic
    items:
      - header
      - nav
      - main
```

## The main page elements

```html
<header>
  <h1>My Blog</h1>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>My first post</h2>
    <p>Welcome to my blog.</p>
  </article>
  <aside>Links I like</aside>
</main>

<footer>Made by Ana</footer>
```

```figure
type: layers
caption: "A typical page, from top to bottom."
items:
  - label: header
    note: Logo and title.
    icon: browser
  - label: nav
    note: Links to other pages.
    icon: globe
  - label: main
    note: The one main content of the page.
    icon: file
  - label: footer
    note: Contact, copyright.
    icon: box
```

- `<header>` is the top of the page or of a section.
- `<nav>` holds the main links.
- `<main>` holds the unique content. Use it once.
- `<article>` is content that makes sense alone, like a post.
- `<section>` groups related content under a heading.
- `<aside>` is side content.
- `<footer>` is the bottom.

## Use the right element for the job

```html
<!-- Wrong: a div that pretends to be a button -->
<div class="btn" onclick="save()">Save</div>

<!-- Right: a real button works with the keyboard for free -->
<button type="button">Save</button>
```

A real `<button>` can be reached with the Tab key and pressed with Enter. A `div` cannot.

## Common mistakes

- Using `<h3>` just because it looks smaller. Choose headings by order, then style them with CSS.
- Wrapping everything in `<div>` when a semantic element exists.
- Using `<br>` to make space. Use CSS margins.

## Try it yourself

Rewrite a page made only of `div` boxes using `header`, `nav`, `main`, `article` and `footer`. It should look the same but be much clearer to read.
