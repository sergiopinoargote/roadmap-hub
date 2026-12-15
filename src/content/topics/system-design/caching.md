---
title: 'Caching'
summary: 'A cache stores a copy of data that is slow to get, so next time the answer is fast. The hard part is keeping it fresh.'
resources:
  - type: docs
    title: 'Cache-aside pattern'
    url: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
  - type: docs
    title: 'HTTP caching (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching
---

## Fast answers from memory

```javascript
Cache: keep a copy of expensive results close by

Request -> Cache hit?  yes -> return (fast, ~1 ms)
                        no  -> database (slow, ~50 ms) -> store in cache -> return

// Cache-aside pattern (Node + Redis)
async function getUser(id) {
  const key = `user:${id}`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                       // cache hit
  const user = await db.users.findById(id);              // cache miss
  await redis.set(key, JSON.stringify(user), 'EX', 300); // expire in 5 min (TTL)
  return user;
}
async function updateUser(id, data) {
  await db.users.update(id, data);
  await redis.del(`user:${id}`);                         // invalidate on write
}

Where caches live: browser, CDN, app memory, Redis/Memcached, database buffer.
Hit rate = hits / requests. Aim for 90%+ on hot data.
Eviction: LRU removes the least recently used when full.
"There are only two hard things: cache invalidation and naming things." 
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "Request"
    note: "Ask for data."
    icon: user
  - label: "Check cache"
    note: "Hit returns now."
    icon: box
  - label: "On miss: database"
    note: "Slower."
    icon: database
  - label: "Store and return"
    note: "Next time is fast."
    icon: check
```

```figure
type: layers
caption: "Where to cache."
items:
  - label: "Browser"
    note: "Closest to user."
    icon: browser
  - label: "CDN"
    note: "Near the user."
    icon: cloud
  - label: "App or Redis"
    note: "Shared and fast."
    icon: server
  - label: "Database buffer"
    note: "Inside the DB."
    icon: database
```

## Common mistakes

- No expiry (TTL) or invalidation, so users see old data.
- Caching data that is different for each user under one shared key.
- A cache stampede: many requests refill the same expired key at once.

## Try it yourself

Add a 60 second Redis cache to one slow endpoint and compare response times.
