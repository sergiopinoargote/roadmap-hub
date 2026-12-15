---
title: 'Responsive design'
summary: 'Responsive design makes one page work well on phones, tablets and computers by adapting to the screen width.'
resources:
  - type: course
    title: 'Learn Responsive Design'
    url: https://web.dev/learn/design
  - type: docs
    title: 'Media queries (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
---

## One site, every screen

People open your site on a phone, a tablet and a big monitor. **Responsive design** means the same page adapts to each screen instead of breaking.

```figure
type: flow
caption: "The same HTML, three different layouts."
items:
  - label: Phone
    note: One column.
    icon: phone
  - label: Tablet
    note: Two columns.
    icon: browser
  - label: Desktop
    note: Three columns and a sidebar.
    icon: globe
```

## Step 1: the viewport tag

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Put this in the `head`. Without it, phones pretend to be wide and shrink your page.

## Step 2: build for small screens first

Write the simple phone layout first. Then add rules for bigger screens. This is called **mobile first**.

```css
.cards {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr;          /* phone: one column */
}

@media (min-width: 600px) {
  .cards { grid-template-columns: 1fr 1fr; }      /* tablet */
}

@media (min-width: 960px) {
  .cards { grid-template-columns: repeat(3, 1fr); } /* desktop */
}
```

A **media query** applies its rules only when the condition is true. `min-width: 600px` means "when the screen is at least 600px wide".

## Step 3: flexible units

```figure
type: compare
caption: "Fixed sizes break. Flexible sizes bend."
columns:
  - title: Fixed
    items:
      - width 800px
      - font-size 14px
      - Scrolls sideways on a phone
  - title: Flexible
    items:
      - max-width 100%
      - rem and %
      - Fits any screen
```

```css
img { max-width: 100%; height: auto; }   /* images never overflow */
body { font-size: 1rem; }                /* relative to the user's setting */
.container { width: min(100% - 2rem, 70rem); margin-inline: auto; }
```

## Common mistakes

- Forgetting the viewport meta tag.
- Setting fixed pixel widths on big blocks.
- Testing only on your own computer. Press `F12` and use the device toolbar to try phone sizes.

## Try it yourself

Take a page with three cards. Make them one column on phones, two on tablets and three on desktops. Test it with the DevTools device toolbar.
