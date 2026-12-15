---
title: 'How the web works'
summary: 'When you open a website, your browser asks a server for files and then draws them. This lesson shows the full trip.'
resources:
  - type: docs
    title: 'HTTP overview (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview
  - type: article
    title: 'How browsers work'
    url: https://web.dev/articles/howbrowserswork
---

## The big picture

When you type an address and press Enter, your browser asks another computer for the page. That computer is called a **server**. It sends back files, and the browser draws them.

```figure
type: flow
caption: "One visit to a website, step by step."
items:
  - label: You type a URL
    note: For example example.com.
    icon: user
  - label: DNS finds the address
    note: Like a phone book for websites.
    icon: globe
  - label: The browser sends a request
    note: "Please give me this page."
    icon: browser
  - label: The server answers
    note: It sends HTML, CSS and JavaScript.
    icon: server
  - label: The browser draws the page
    note: You see the result.
    icon: check
```

## Step by step

1. **The URL.** A URL such as `https://example.com/about` says which server to ask and which page you want.
2. **DNS.** Computers talk with numbers called IP addresses. DNS turns the name `example.com` into a number.
3. **The request.** The browser sends an HTTP request: "GET me `/about`".
4. **The response.** The server replies with a status code and the files. `200` means success. `404` means the page was not found.
5. **Drawing.** The browser reads the HTML, then asks for the CSS, images and JavaScript it mentions.

## Client and server

```figure
type: compare
caption: "Two sides of every website."
columns:
  - title: Client (browser)
    items:
      - Runs on your device
      - Shows the page
      - Runs JavaScript for buttons and menus
  - title: Server
    items:
      - Runs on another computer
      - Stores files and data
      - Answers requests
```

## See it yourself

Open any website, press `F12` and click the **Network** tab. Reload the page. Every line is one request the browser made. Click one to see its status code.

```http
GET /about HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html
```

## Common mistakes

- Thinking the browser already has the website. It downloads it each visit, or uses a saved copy called a cache.
- Mixing up HTTP and HTTPS. HTTPS encrypts the trip, so other people cannot read it.
- Confusing the browser with the internet. The browser is only a program that asks for pages.

## Try it yourself

Open the Network tab on a site you like. Count how many requests one page makes. Find one request with status `200` and look at its type.
