---
title: 'Using LLM APIs'
summary: 'An LLM API lets your app send text to a model and get text back. Call it from your server, keep the key secret, and plan for errors, limits and cost.'
resources:
  - type: docs
    title: 'Claude API docs'
    url: https://docs.claude.com/en/docs/welcome
  - type: docs
    title: 'OpenAI API docs'
    url: https://platform.openai.com/docs
---

## A model as a web service

```javascript
// Call an LLM API from your SERVER (never put the key in front-end code)
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const msg = await client.messages.create({
  model: process.env.MODEL_ID,            // set the current model name in config
  max_tokens: 500,                         // cap the answer (and the cost)
  system: 'You are a concise assistant for a recipe app.',
  messages: [{ role: 'user', content: 'Give me a 3-step omelette recipe.' }],
});
console.log(msg.content[0].text);

// Stream for a fast, responsive UI: show words as they arrive
// Handle errors: rate limit (429) -> retry with backoff; timeouts; empty answers
// Control cost: short prompts, caching, smaller models for easy tasks
// Safety: never trust model output blindly (validate JSON, escape before showing as HTML)
```

```figure
type: flow
caption: "Request path."
items:
  - label: "Browser"
    note: "User types."
    icon: browser
  - label: "Your server"
    note: "Adds key and rules."
    icon: server
  - label: "LLM API"
    note: "Model answers."
    icon: cloud
  - label: "Your server"
    note: "Validates the output."
    icon: check
  - label: "Browser"
    note: "Shows it."
    icon: browser
```

```figure
type: layers
caption: "Things to manage."
items:
  - label: "Cost"
    note: "Tokens in and out."
    icon: gear
  - label: "Latency"
    note: "Stream the answer."
    icon: gear
  - label: "Limits"
    note: "Retry with backoff on 429."
    icon: warning
  - label: "Safety"
    note: "Validate what comes back."
    icon: lock
```

## Common mistakes

- Putting the API key in front-end code.
- No `max_tokens` limit and no per-user spending limits.
- Rendering model output as HTML without escaping.

## Try it yourself

Build a tiny server route that takes a question and returns the model answer, with a 30-second timeout.
