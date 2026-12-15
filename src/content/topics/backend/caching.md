---
title: 'Caching'
summary: 'A cache keeps a copy of slow or costly results so the next request is fast. The hard part is knowing when the copy is outdated.'
resources:
  - type: docs
    title: 'HTTP caching (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching
  - type: docs
    title: 'Redis documentation'
    url: https://redis.io/docs/latest/
---

## Remember the answer

If many users ask for the same data, why ask the database every time? Store the result in fast memory, and serve the copy.

```js
const cache = new Map();           // in real apps use Redis

async function getProduct(id) {
  const key = 'product:' + id;

  if (cache.has(key)) return cache.get(key);          // 1. hit

  const product = await db.products.findById(id);     // 2. miss: ask the database
  cache.set(key, product);                            // 3. remember it
  setTimeout(() => cache.delete(key), 60_000);        // expire after 60 s
  return product;
}

async function updateProduct(id, data) {
  await db.products.update(id, data);
  cache.delete('product:' + id);                      // invalidate on change
}
```

```figure
type: flow
caption: "Cache hit and miss."
items:
  - label: "Request"
    note: "Ask for product 7."
    icon: browser
  - label: "Cache"
    note: "Is it there? Hit: return."
    icon: box
  - label: "Database"
    note: "Miss: fetch it."
    icon: database
  - label: "Store"
    note: "Save for next time."
    icon: check
```

```figure
type: layers
caption: "Where caches live."
items:
  - label: "Browser"
    note: "Cache-Control headers."
    icon: browser
  - label: "CDN"
    note: "Near the user."
    icon: cloud
  - label: "App memory or Redis"
    note: "Shared by servers."
    icon: server
  - label: "Database"
    note: "Its own buffers."
    icon: database
```

"There are only two hard things: cache invalidation and naming things." Choose an expiry time (TTL) and clear the key when data changes.

## Common mistakes

- Caching data that changes often or that is private to each user.
- No expiry, so old data lives forever.
- Stampede: many requests refill the same expired key at once.

## Try it yourself

Add a 30-second cache to a slow function. Measure the time of the first and second call, and then clear it on update.
