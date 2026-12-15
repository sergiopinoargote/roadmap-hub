---
title: 'Rate limiting'
resources:
  - type: docs
    title: 'HTTP 429 (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  - type: docs
    title: 'Rate-limiting strategies'
    url: https://cloud.google.com/architecture/rate-limiting-strategies-techniques
---

Rate limits stop one caller from overwhelming your service. Return a 429 status and tell clients when to retry.
