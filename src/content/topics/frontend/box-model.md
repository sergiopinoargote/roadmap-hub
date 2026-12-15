---
title: 'The box model'
summary: 'Every element is a box made of content, padding, border and margin. Knowing the four layers makes spacing easy to control.'
resources:
  - type: docs
    title: 'Introduction to the box model (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model
  - type: course
    title: 'The box model'
    url: https://web.dev/learn/css/box-model
---

## Everything is a box

In CSS, every element is a rectangle. That rectangle has four layers, from inside to outside.

```figure
type: layers
caption: "The four layers of every box."
items:
  - label: Content
    note: The text or image itself.
    icon: file
  - label: Padding
    note: Space inside, between content and border.
    icon: box
  - label: Border
    note: The line around the padding.
    icon: check
  - label: Margin
    note: Space outside, pushing other boxes away.
    icon: globe
```

## Seeing the layers in code

```css
.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px;
}
```

This card has 20px of breathing room inside, a 2px line around it and 16px of space between it and its neighbours.

## Padding vs margin

```figure
type: compare
caption: "Inside or outside the border?"
columns:
  - title: Padding
    items:
      - Inside the border
      - Takes the background colour
      - Makes the box feel roomy
  - title: Margin
    items:
      - Outside the border
      - Always transparent
      - Separates boxes from each other
```

## Shortcuts

```css
.box { padding: 10px; }              /* all four sides */
.box { padding: 10px 20px; }         /* top and bottom, then left and right */
.box { padding: 5px 10px 15px 20px; } /* top, right, bottom, left */
```

## The sizing trap

By default, `width: 300px` is only the content. Padding and border are added on top, so the box becomes wider than 300px. Fix it with one line:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Now `width: 300px` means the whole box, including padding and border. Most developers add this to every project.

## Common mistakes

- Using margin when you meant padding, and wondering why the background does not grow.
- Forgetting that two vertical margins can merge into one (this is called margin collapse).
- Setting a width and then being surprised the box overflows.

## Try it yourself

Make two cards with the class `.card`. Give them padding, a border and a margin, and add `box-sizing: border-box`. Open DevTools, hover over a card in the Elements tab and look at the coloured box model diagram.
