---
title: 'Flexbox'
summary: 'Flexbox lines items up in a row or a column and controls spacing and alignment with a few simple properties.'
resources:
  - type: docs
    title: 'Basic concepts of flexbox (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox
  - type: article
    title: 'A guide to flexbox'
    url: https://css-tricks.com/snippets/css/a-guide-to-flexbox/
---

## One-dimensional layout

Flexbox is made for putting items in **one line**: a row of buttons, a navigation bar, a card with an icon next to text. You turn it on for the parent, and the children follow.

```figure
type: flow
caption: "Flexbox lays children along a main axis."
items:
  - label: Item 1
    icon: box
  - label: Item 2
    icon: box
  - label: Item 3
    icon: box
```

## Turn it on

```html
<div class="row">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>
```

```css
.row {
  display: flex;
  gap: 16px;
}
```

That is enough to put the three boxes side by side with 16px between them.

## Direction

```css
.row    { display: flex; flex-direction: row; }    /* left to right (default) */
.column { display: flex; flex-direction: column; } /* top to bottom */
```

## Spacing and alignment

Two properties do most of the work.

```figure
type: compare
caption: "Main axis versus cross axis."
columns:
  - title: justify-content
    items:
      - Works along the main axis
      - In a row, that is horizontal
      - flex-start, center, space-between
  - title: align-items
    items:
      - Works along the cross axis
      - In a row, that is vertical
      - flex-start, center, stretch
```

```css
.navbar {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* centred vertically */
}
```

## Let items grow

```css
.sidebar { width: 200px; }
.content { flex: 1; }   /* takes all remaining space */
```

## Wrap onto new lines

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cards > * { flex: 1 1 200px; }
```

Each card is at least about 200px wide and moves to the next line when there is no room.

## Common mistakes

- Putting `display: flex` on the child instead of the parent.
- Mixing up `justify-content` and `align-items` when the direction is `column`. The axes swap.
- Using margins for spacing when `gap` is simpler.

## Try it yourself

Build a navigation bar: a logo on the left and three links on the right, all centred vertically. Then make a row of cards that wraps on small screens.
