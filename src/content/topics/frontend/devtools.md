---
title: 'Browser DevTools'
summary: 'DevTools are tools built into your browser to inspect a page, test CSS, read errors and watch network requests.'
resources:
  - type: docs
    title: 'Chrome DevTools'
    url: https://developer.chrome.com/docs/devtools
  - type: docs
    title: 'Firefox DevTools'
    url: https://firefox-source-docs.mozilla.org/devtools-user/
---

## Your browser has a workshop

Every modern browser includes **DevTools**. You can look inside any page, change it live and find bugs. Nothing you change there is saved to the real site, so it is safe to experiment.

Open it with `F12`, or right-click anything on the page and choose **Inspect**.

```figure
type: layers
caption: "The four panels you will use most."
items:
  - label: Elements
    note: See and edit the HTML and CSS.
    icon: code
  - label: Console
    note: Read errors, run JavaScript.
    icon: terminal
  - label: Network
    note: Watch every request.
    icon: globe
  - label: Application
    note: Look at storage and cookies.
    icon: database
```

## Elements: test your CSS live

1. Right-click a heading and choose **Inspect**.
2. On the right, find the **Styles** panel.
3. Click a value, such as a colour, and change it. The page updates at once.
4. Tick or untick a property to turn it on or off.

Hover over an element in the HTML to highlight it on the page. The coloured diagram shows its margin, border and padding.

## Console: errors and experiments

```js
// Type this in the Console and press Enter
document.title
document.querySelectorAll('a').length
```

Red messages are errors. Click the file link next to one to jump to the line that caused it. In your code, `console.log(value)` prints a value here.

```js
const user = { name: 'Ana' };
console.log(user);       // look inside an object
console.table([user]);   // nice table
```

## Network: see every request

Reload the page with the Network tab open. You see each file the browser loads, its status code, size and time.

```figure
type: compare
caption: "What to look for in the Network tab."
columns:
  - title: Problems
    items:
      - Red rows with 404 or 500
      - Very large images
      - Slow requests
  - title: Good signs
    items:
      - Status 200
      - Small files
      - Fast load times
```

## Responsive mode

Click the small phone and tablet icon in the toolbar to test your site at phone sizes.

## Common mistakes

- Editing in DevTools and forgetting that changes disappear on reload. Copy the good change back into your code.
- Ignoring red console errors.
- Testing only on a big screen.

## Try it yourself

Open any website, change the page background colour in Elements, find one request in Network and read its status code, and run `document.title` in the Console.
