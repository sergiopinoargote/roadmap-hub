---
title: 'npm and tooling'
summary: 'npm installs libraries made by other people and runs your project scripts. package.json is the file that describes it all.'
resources:
  - type: docs
    title: 'About npm'
    url: https://docs.npmjs.com/about-npm
  - type: docs
    title: 'Node.js learn'
    url: https://nodejs.org/en/learn
---

## A store of ready-made code

npm is Node's package manager. You can add a library with one command instead of writing everything yourself.

```bash
npm init -y              # create package.json
npm install dayjs        # add a library
npm install -D vitest    # add a tool for development only
npm run dev              # run a script from package.json
npm test                 # shortcut for the test script
```

```figure
type: flow
caption: "What `npm install` does."
items:
  - label: "package.json"
    note: "Lists what you need."
    icon: file
  - label: "npm install"
    note: "Downloads it."
    icon: cloud
  - label: "node_modules"
    note: "Holds the libraries."
    icon: box
```

## package.json

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node index.js",
    "test": "vitest run"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vitest": "^2.0.0"
  }
}
```

```figure
type: compare
caption: "Two kinds of dependency."
columns:
  - title: "dependencies"
    items:
      - "Needed when the app runs"
      - "npm install name"
      - "Example: dayjs"
  - title: "devDependencies"
    items:
      - "Needed only while building"
      - "npm install -D name"
      - "Example: vitest"
```

The `^` before a version means "this version or a newer compatible one". The lock file records the exact versions installed.

## Common mistakes

- Committing `node_modules` to Git. Add it to `.gitignore`.
- Deleting the lock file. It keeps everyone on the same versions.
- Installing packages you do not know. Check them first.

## Try it yourself

Create a new folder, run `npm init -y`, install `dayjs`, and print today's date formatted with it.
