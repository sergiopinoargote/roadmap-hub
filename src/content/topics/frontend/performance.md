---
title: 'Web performance'
summary: 'Fast sites keep visitors. You make a page faster by sending less, loading it smartly and avoiding work that blocks the screen.'
resources:
  - type: course
    title: 'Learn Performance'
    url: https://web.dev/learn/performance
  - type: docs
    title: 'Performance (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/Performance
---

## Speed is a feature

People leave slow pages. A fast site feels better, ranks better in search and works on slow phones. The main idea is simple: **send less, and send it later if it is not needed yet.**

```figure
type: layers
caption: "Where speed usually comes from."
items:
  - label: Smaller images
    note: Often the biggest win.
    icon: file
  - label: Less JavaScript
    note: Every kilobyte must be parsed and run.
    icon: code
  - label: Smart loading
    note: Lazy load what is off-screen.
    icon: cloud
  - label: Caching
    note: Do not download twice.
    icon: database
```

## 1. Fix your images

```html
<img
  src="photo-800.webp"
  srcset="photo-400.webp 400w, photo-800.webp 800w, photo-1600.webp 1600w"
  sizes="(max-width: 600px) 100vw, 800px"
  width="800" height="533"
  loading="lazy"
  alt="A mountain lake at sunrise">
```

- Use modern formats like **WebP** or **AVIF**.
- `srcset` lets phones download a smaller file.
- `loading="lazy"` waits to load images until the user scrolls near them. Do not use it on the first big image at the top.
- `width` and `height` stop the page from jumping when the image appears.

## 2. Load less JavaScript

```js
// Load a heavy library only when the user needs it
button.addEventListener('click', async () => {
  const { Chart } = await import('./chart.js');
  new Chart(canvas);
});
```

Also remove packages you do not use, and prefer small libraries.

## 3. Measure first

```figure
type: flow
caption: "Never guess. Measure, fix, measure again."
items:
  - label: Measure
    note: Lighthouse in DevTools.
    icon: gear
  - label: Find the biggest problem
    note: Read the report.
    icon: warning
  - label: Fix one thing
    note: For example resize an image.
    icon: code
  - label: Measure again
    note: Did it improve?
    icon: check
```

Open DevTools, choose the **Lighthouse** tab and run a report. Look at the three Core Web Vitals:

- **LCP**: how fast the main content appears.
- **INP**: how fast the page reacts when you click.
- **CLS**: how much things jump around while loading.

## 4. Let the browser cache files

Hosts can tell the browser to keep files for later visits. Static files with a hash in the name, such as `app.4f3a9.js`, can be cached for a long time safely.

## Common mistakes

- Uploading a 5 MB photo straight from a camera.
- Lazy loading the main image at the top of the page.
- Adding a big library to use one small function.
- Optimising without measuring.

## Try it yourself

Run Lighthouse on a page of yours. Write down the three biggest suggestions, fix the easiest one and run it again.
