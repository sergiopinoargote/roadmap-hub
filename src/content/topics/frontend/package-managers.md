---
title: 'Package managers'
summary: 'A package manager like npm downloads and updates code libraries for your project and records which versions you use.'
resources:
  - type: docs
    title: 'About npm'
    url: https://docs.npmjs.com/about-npm
  - type: docs
    title: 'pnpm documentation'
    url: https://pnpm.io/motivation
---

## Do not write everything yourself

Other developers share useful code as **packages**: date helpers, UI libraries, build tools. A **package manager** downloads them for you and keeps track of them. The most common one is **npm**, which comes with Node.js.

```figure
type: flow
caption: "How a package gets into your project."
items:
  - label: You run npm install
    note: Name the package you want.
    icon: terminal
  - label: npm asks the registry
    note: A giant online library of packages.
    icon: cloud
  - label: Files are downloaded
    note: Into the node_modules folder.
    icon: box
  - label: You import it
    note: And use it in your code.
    icon: code
```

## Start a project

```bash
npm init -y                 # creates package.json
npm install dayjs           # adds a package
```

```js
import dayjs from 'dayjs';

console.log(dayjs().format('YYYY-MM-DD'));
```

## The important files

```figure
type: layers
caption: "What npm creates in your project."
items:
  - label: package.json
    note: Your project name, scripts and dependencies.
    icon: file
  - label: package-lock.json
    note: The exact versions installed.
    icon: lock
  - label: node_modules
    note: The downloaded code. Huge. Never commit it.
    icon: box
```

`package.json` might look like this:

```json
{
  "name": "my-app",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

- `dependencies` are needed when the site runs.
- `devDependencies` are tools only needed while building.
- `scripts` are shortcuts: `npm run dev`.

## Everyday commands

```bash
npm install                 # install everything in package.json
npm install lodash          # add a package
npm install -D vitest       # add a dev tool
npm uninstall lodash        # remove a package
npm run build               # run a script
```

## Common mistakes

- Committing the `node_modules` folder. Add it to `.gitignore`.
- Deleting `package-lock.json` and getting different versions on another computer.
- Installing a package you do not recognise. Check its name, downloads and source first.

## Try it yourself

Create a project with `npm init -y`, install `dayjs`, and print today's date in a Node file with `node index.js`.
