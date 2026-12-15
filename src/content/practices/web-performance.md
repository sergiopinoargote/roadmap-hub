---
title: Web performance
summary: Make pages load fast and feel responsive, starting with the changes that matter most.
order: 1
---

Fast pages keep people reading and buying. Measure first, then fix the biggest problem, because guessing wastes time.

## Measure before you change anything

Run Lighthouse in Chrome DevTools and note three numbers: Largest Contentful Paint (when the main content appears), Interaction to Next Paint (how quickly the page reacts) and Cumulative Layout Shift (how much things jump around). Test on a throttled mobile profile, since most of your visitors don't have your laptop.

## Send less

- Compress images and serve modern formats such as WebP or AVIF. Give every image a `width` and `height` so the layout doesn't jump.
- Load images below the fold lazily with `loading="lazy"`.
- Remove unused JavaScript. Every library you add is code the browser must download, parse and run.

```html
<img
  src="/team.avif"
  width="800"
  height="450"
  alt="The team at work"
  loading="lazy"
/>
```

## Load smarter

Put critical CSS first and defer anything the first screen doesn't need. Use `defer` on scripts so they don't block rendering. Preload the one font file your headline uses, and limit yourself to two font families.

## Cache aggressively

Files with a hash in their name, like `app.3f9a1c.js`, can be cached for a year. Send `Cache-Control: public, max-age=31536000, immutable` for them and short or no caching for the HTML that points to them.

## Don't

- Don't ship a 2 MB hero image because it looks sharp on your monitor.
- Don't block rendering with large synchronous scripts in `<head>`.
- Don't optimize something you haven't measured.

## Quick checklist

Images sized and compressed, scripts deferred, fonts limited, static assets cached, and a Lighthouse run before and after each change.
