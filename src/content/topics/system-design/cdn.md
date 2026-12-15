---
title: 'CDNs'
summary: 'A CDN keeps copies of your static files on servers around the world, so users download from a nearby location and your origin server gets less load.'
resources:
  - type: docs
    title: 'What is a CDN'
    url: https://www.cloudflare.com/learning/cdn/what-is-a-cdn/
  - type: docs
    title: 'Cloudflare learning centre'
    url: https://www.cloudflare.com/learning/
---

## Move files closer to users

```text
CDN (Content Delivery Network): copies of your files in many cities

Without CDN:  user in Tokyo ---- 9,000 km ----> your server in Frankfurt  (~250 ms)
With CDN:     user in Tokyo -> edge server in Tokyo (~10 ms)
                               (on a miss it fetches from your origin, then keeps a copy)

What to put on a CDN: images, CSS, JS, video, fonts, downloads, even full static pages.

# Response headers that control it
Cache-Control: public, max-age=31536000, immutable   # file name has a hash: app.4f9a1c.js
Cache-Control: public, max-age=60                    # HTML that changes now and then
Cache-Control: private, no-store                     # personal data: never cache

Cache busting: new file name per version (app.4f9a1c.js), or purge the CDN.
Extras: HTTPS, DDoS protection, image resizing, running small code at the edge.
```

```figure
type: flow
caption: "With a CDN."
items:
  - label: "User"
    note: "Anywhere."
    icon: user
  - label: "Nearest edge"
    note: "Has a copy?"
    icon: cloud
  - label: "Origin (on miss)"
    note: "Your server."
    icon: server
  - label: "Edge keeps a copy"
    note: "Next user is fast."
    icon: check
```

```figure
type: compare
caption: "Cache rules."
columns:
  - title: "Static and hashed files"
    items:
      - "Cache for a year"
      - "New name per version"
      - "Never stale"
  - title: "Personal pages"
    items:
      - "private or no-store"
      - "Never on a shared cache"
      - "Avoid leaks"
```

## Common mistakes

- Caching personal pages on a shared CDN.
- Long cache with a fixed file name, so users keep the old file.
- Forgetting that the first request after purge goes to the origin.

## Try it yourself

Put a site behind a CDN and compare the load time of one image from far away, with and without it.
