---
title: 'CSS Grid'
summary: 'CSS Grid lays out items in rows and columns at the same time, ideal for whole page layouts and galleries.'
resources:
  - type: docs
    title: 'CSS grid layout (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
  - type: article
    title: 'A complete guide to grid'
    url: https://css-tricks.com/snippets/css/complete-guide-grid/
---

## Two-dimensional layout

Flexbox works in one line. **Grid** works in rows **and** columns at once. It is perfect for page layouts and photo galleries.

```figure
type: compare
caption: "Pick the tool by the shape of your layout."
columns:
  - title: Flexbox
    items:
      - One line at a time
      - Navigation bars
      - Content decides size
  - title: Grid
    items:
      - Rows and columns together
      - Page layouts, galleries
      - Layout decides size
```

## Your first grid

```html
<div class="gallery">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

```css
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
```

`1fr` means "one share of the free space". Three columns of `1fr` are three equal columns.

## A responsive gallery in one line

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}
```

The browser fits as many columns of at least 180px as it can. Make the window narrower and the columns reduce by themselves. No media query needed.

## A whole page layout

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }
```

```figure
type: layers
caption: "The areas drawn above, from top to bottom."
items:
  - label: header
    note: Spans both columns.
    icon: browser
  - label: sidebar + main
    note: A narrow column and a wide one.
    icon: box
  - label: footer
    note: Spans both columns.
    icon: file
```

Reading the `grid-template-areas` text is like looking at a map of the page.

## Common mistakes

- Putting `display: grid` on the children instead of the parent.
- Forgetting `gap`, then adding margins to every item.
- Using Grid for a simple single row, where Flexbox is easier.

## Try it yourself

Create a photo gallery of six boxes with `repeat(auto-fill, minmax(150px, 1fr))`. Resize the browser window and watch the number of columns change.
