---
title: 'React frameworks'
summary: 'React is a library for building screens. A framework adds routing, data loading and server rendering on top. Choose by what your project needs.'
resources:
  - type: docs
    title: 'Next.js documentation'
    url: https://nextjs.org/docs
  - type: docs
    title: 'Start a new React project'
    url: https://react.dev/learn/start-a-new-react-project
---

## Library or framework?

React alone gives you components and state. Real apps also need routing, data fetching, builds and often server rendering. A **framework** gives you those pieces together.

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

```figure
type: compare
caption: "Common choices."
columns:
  - title: "Vite + React"
    items:
      - "Fast, simple start"
      - "You add routing and data tools"
      - "Good for learning and single-page apps"
  - title: "Next.js or Remix"
    items:
      - "Routing and server rendering included"
      - "Data loading built in"
      - "Good for sites that need SEO"
```

```figure
type: layers
caption: "What a framework adds."
items:
  - label: "Routing"
    note: "Pages from folders."
    icon: globe
  - label: "Server rendering"
    note: "HTML ready for search engines."
    icon: server
  - label: "Data loading"
    note: "Fetch before the page shows."
    icon: database
  - label: "Build and deploy"
    note: "Optimized output."
    icon: cloud
```

Start with Vite to learn React itself. Move to a framework when you need SEO, server rendering or file-based routing.

## Common mistakes

- Choosing a framework before you know why you need it.
- Mixing code that only runs on the server with browser-only code.
- Comparing tools by hype rather than by your project needs.

## Try it yourself

Create a Vite React project, run it, and change the text in `App.jsx`. Then read the first page of the Next.js tutorial and list three things it adds.
