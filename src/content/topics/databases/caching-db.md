---
title: 'Caching query results'
summary: 'A cache keeps popular answers in fast memory so the database does less work. The hard part is keeping cached data fresh.'
resources:
  - type: docs
    title: 'Redis documentation'
    url: https://redis.io/docs/latest/
  - type: docs
    title: 'HTTP caching (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching
---

## Remember answers

```javascript
// Cache-aside with Redis (Node.js)
async function getProduct(id) {
  const key = `product:${id}`;

  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);          // hit: fast

  const product = await db.query('SELECT * FROM products WHERE id = $1', [id]);   // miss
  await redis.set(key, JSON.stringify(product), { EX: 300 });   // expire in 5 min
  return product;
}

async function updateProduct(id, data) {
  await db.query('UPDATE products SET name = $2 WHERE id = $1', [id, data.name]);
  await redis.del(`product:${id}`);               // invalidate so nobody reads old data
}
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "App asks cache"
    note: "Redis or memory."
    icon: gear
  - label: "Hit"
    note: "Return at once."
    icon: check
  - label: "Miss"
    note: "Ask the database."
    icon: database
  - label: "Save in cache"
    note: "With an expiry time."
    icon: box
```

```figure
type: compare
caption: "Fresh or fast?"
columns:
  - title: "Short expiry"
    items:
      - "Data is fresher"
      - "More database load"
      - "Good for fast-changing data"
  - title: "Long expiry"
    items:
      - "Fewer database queries"
      - "Risk of old data"
      - "Good for rarely changing data"
```

Famous quote: there are only two hard things in computer science, and cache invalidation is one of them. Always set an expiry as a safety net.

## Common mistakes

- Caching without an expiry or invalidation.
- Caching data that differs per user under one shared key.
- Hitting the database all at once when a popular key expires (a "stampede").

## Try it yourself

Add a cache to one slow endpoint, measure the response time with and without it, and invalidate it on update.
