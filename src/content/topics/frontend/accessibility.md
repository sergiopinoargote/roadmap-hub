---
title: 'Accessibility'
summary: 'Accessible sites work for everyone, including people who use keyboards, screen readers or zoom. A few habits cover most cases.'
resources:
  - type: docs
    title: 'Accessibility (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility
  - type: course
    title: 'Learn Accessibility'
    url: https://web.dev/learn/accessibility
---

## Why it matters

Some visitors cannot see the screen, cannot use a mouse, or see colours differently. Others are just on a bright sunny street. An **accessible** site works for all of them, and it is usually easier for everyone.

```figure
type: layers
caption: "Four habits that cover most cases."
items:
  - label: Real elements
    note: button, a, nav, label.
    icon: code
  - label: Text alternatives
    note: alt on images, labels on fields.
    icon: file
  - label: Keyboard access
    note: Tab, Enter, visible focus.
    icon: terminal
  - label: Good contrast
    note: Text is easy to read.
    icon: check
```

## 1. Use the right element

```html
<!-- Bad: not reachable with the keyboard -->
<div onclick="open()">Menu</div>

<!-- Good: focusable, works with Enter and Space -->
<button type="button">Menu</button>
```

## 2. Add text alternatives

```html
<img src="chart.png" alt="Sales grew 20% from January to March">
<img src="line.png" alt="">          <!-- purely decorative: empty alt -->

<label for="email">Email</label>
<input id="email" type="email">
```

A screen reader reads the `alt` text aloud. Describe what matters. For a decorative image, use an empty `alt`.

## 3. Keep keyboard focus visible

Try your site using only the `Tab` key. You should always see where you are.

```css
/* Never do this without a replacement */
button:focus { outline: none; }

/* Do this instead */
button:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}
```

## 4. Enough contrast

```figure
type: compare
caption: "Can everyone read it?"
columns:
  - title: Low contrast
    items:
      - Light grey on white
      - Hard to read outdoors
      - Fails for many people
  - title: Good contrast
    items:
      - Dark text on a light background
      - Ratio of at least 4.5 to 1
      - Easy for everyone
```

Do not use colour alone to give meaning. Add an icon or text to an error, not only red.

## Quick test

1. Put your mouse away and use only `Tab`, `Enter` and `Space`.
2. Zoom the page to 200%.
3. Run the Lighthouse accessibility check in DevTools.

## Common mistakes

- Removing the focus outline.
- Using headings only for their size.
- Placeholder text instead of labels.
- Links that say only "click here". Say where the link goes.

## Try it yourself

Take a page of yours, navigate it with only the keyboard and write down three things that were hard to reach or see. Fix them.
