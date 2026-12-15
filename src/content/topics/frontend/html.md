---
title: 'HTML'
summary: 'HTML describes the structure and meaning of a page with elements such as headings, lists, links and images.'
resources:
  - type: docs
    title: 'HTML reference (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTML
  - type: course
    title: 'Learn HTML'
    url: https://web.dev/learn/html
---

## What HTML is

HTML is the language that tells the browser what is on a page: a title, a paragraph, a picture, a link. It does not make things pretty. It says what each piece **is**. Colours and layout come later, with CSS.

```figure
type: flow
caption: "You write HTML. The browser reads it and draws the page."
items:
  - label: You write HTML
    note: A plain text file ending in .html.
    icon: file
  - label: The browser reads it
    note: It turns the text into a tree of elements.
    icon: browser
  - label: You see the page
    note: Headings, text, images and links.
    icon: globe
```

## Elements and tags

An element has an opening tag, some content and a closing tag.

```html
<h1>My first page</h1>
<p>Hello! I am learning <strong>HTML</strong>.</p>
<a href="https://developer.mozilla.org">Read the docs</a>
<img src="cat.jpg" alt="A grey cat sleeping on a sofa">
```

- `<h1>` is the main title. Use only one per page.
- `<p>` is a paragraph.
- `<a href="...">` is a link. The `href` attribute holds the address.
- `<img>` shows a picture. It has no closing tag. The `alt` text describes the image for people who cannot see it.

## Elements go inside elements

Elements nest like boxes. A list is a box that holds item boxes.

```figure
type: layers
caption: "Each element sits inside its parent. Close the inner one first."
items:
  - label: html
    note: The whole page.
    icon: file
  - label: body
    note: Everything the visitor sees.
    icon: browser
  - label: ul
    note: A list.
    icon: box
  - label: li
    note: One item of the list.
    icon: check
```

```html
<ul>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
  <li>Learn JavaScript</li>
</ul>
```

## The skeleton of every page

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My page</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>
```

The `head` holds information about the page, such as the title in the browser tab. The `body` holds what people see.

## Common mistakes

- Forgetting to close a tag, such as `<p>` without `</p>`.
- Closing tags in the wrong order. Close the inner element first.
- Leaving out `alt` on images.
- Using several `<h1>` titles on one page.

## Try it yourself

Create a file `index.html` with a title, two paragraphs, a list of three hobbies and a link to your favourite website. Open it in the browser by double-clicking the file.
