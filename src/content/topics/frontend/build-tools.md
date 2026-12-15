---
title: 'Build tools'
summary: 'Build tools turn the code you write into fast files browsers can load, and give you a dev server with instant updates.'
resources:
  - type: docs
    title: 'Vite guide'
    url: https://vite.dev/guide/
  - type: docs
    title: 'Astro documentation'
    url: https://docs.astro.build/en/getting-started/
---

## Why we need them

Modern projects use many files, modules, TypeScript and frameworks. Browsers cannot load all of that directly. A **build tool** reads your project, combines and shrinks the files, and gives the browser something fast to load.

```figure
type: flow
caption: "From your source code to a deployable site."
items:
  - label: Your source code
    note: Many files, modules, TypeScript.
    icon: code
  - label: Build tool
    note: Vite, webpack, esbuild.
    icon: gear
  - label: Bundled files
    note: Few, small, optimised.
    icon: box
  - label: Browser loads them
    note: Fast.
    icon: browser
```

## What a build tool does

- **Bundles** many modules into a few files.
- **Minifies** code by removing spaces and shortening names, so files are smaller.
- **Transforms** newer syntax or TypeScript into code browsers understand.
- **Serves** your project locally and refreshes the page when you save.

## Start a project with Vite

```bash
npm create vite@latest my-app
cd my-app
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:5173`. Edit a file and save: the browser updates by itself.

## The two commands you will use

```figure
type: compare
caption: "Development versus production."
columns:
  - title: npm run dev
    items:
      - Local server
      - Instant updates while you code
      - Not optimised for size
  - title: npm run build
    items:
      - Creates a dist folder
      - Minified and bundled
      - What you upload to a host
```

```bash
npm run build     # creates the dist/ folder
npm run preview   # tries the built site locally
```

## Which tool should I pick?

Vite is the friendly default for most new projects. Next.js, Astro and other frameworks already include their own build step, so you do not set one up yourself.

## Common mistakes

- Uploading the `src` folder instead of the `dist` folder.
- Editing files inside `dist`. They are overwritten at each build.
- Forgetting that environment variables must follow the tool's naming rules.

## Try it yourself

Create a Vite project, change the heading text and watch the browser refresh. Then run `npm run build` and open the `dist` folder to see the output.
