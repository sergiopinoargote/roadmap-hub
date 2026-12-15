---
title: 'Idempotency and retries'
resources:
  - type: docs
    title: 'Idempotent requests (Stripe)'
    url: https://docs.stripe.com/api/idempotent_requests
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

Networks fail, so clients retry. Make operations safe to repeat with idempotency keys so a retry never charges twice.
