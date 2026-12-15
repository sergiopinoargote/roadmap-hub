---
title: 'SEO basics'
summary: 'SEO helps search engines understand and show your pages. Good titles, clear headings, fast loading and useful content do most of the work.'
resources:
  - type: docs
    title: 'SEO starter guide'
    url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
  - type: docs
    title: 'Search essentials'
    url: https://developers.google.com/search/docs/essentials
---

## Be found by the right people

**SEO** (search engine optimisation) means making your pages easy for search engines to read and understand, so they can show them to people who are looking for them. There are no tricks. Clear structure and useful content do most of the work.

```figure
type: flow
caption: "How a page reaches search results."
items:
  - label: Crawl
    note: A robot visits your page.
    icon: globe
  - label: Understand
    note: It reads titles, headings and text.
    icon: code
  - label: Index
    note: The page is stored in its database.
    icon: database
  - label: Rank
    note: It shows the best match for a search.
    icon: check
```

## The head tags that matter

```html
<head>
  <title>Fresh Bread Recipes for Beginners | Ana's Kitchen</title>
  <meta name="description" content="Easy bread recipes with simple ingredients and step by step photos.">
  <link rel="canonical" href="https://example.com/bread-recipes">
</head>
```

- The **title** appears as the big blue link in results. Keep it under about 60 characters and describe the page.
- The **description** is the small text under it. Write it for people, about 150 characters.
- The **canonical** link tells search engines which address is the main one if the same page exists at several URLs.

## Use headings and good HTML

```html
<main>
  <h1>Bread recipes for beginners</h1>
  <h2>Basic white bread</h2>
  <p>You need flour, water, yeast and salt...</p>
</main>
```

Use one `h1`, then `h2` and `h3` in order. Use semantic elements, descriptive link text and `alt` on images.

## Share nicely on social media

```html
<meta property="og:title" content="Bread recipes for beginners">
<meta property="og:description" content="Easy bread, step by step.">
<meta property="og:image" content="https://example.com/bread.jpg">
```

## Technical basics

```figure
type: layers
caption: "A healthy technical base."
items:
  - label: HTTPS
    note: Secure address.
    icon: lock
  - label: Fast loading
    note: Good Core Web Vitals.
    icon: gear
  - label: Mobile friendly
    note: Responsive design.
    icon: phone
  - label: Sitemap
    note: A list of your pages.
    icon: file
```

A `sitemap.xml` file lists your pages, and a `robots.txt` file tells robots where they may go.

## Common mistakes

- The same title on every page.
- Hiding text in images or inside JavaScript-only content.
- Writing for robots instead of people. Useful content wins.
- Forgetting that a page only appears if it can be crawled.

## Try it yourself

Pick a page of yours. Write a unique title and description, check that it has one `h1`, and test it with Lighthouse's SEO section.
