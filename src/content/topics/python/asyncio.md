---
title: 'Async with asyncio'
summary: 'asyncio lets one Python program wait for many slow things at once, such as network calls, without using many threads.'
resources:
  - type: docs
    title: 'asyncio'
    url: https://docs.python.org/3/library/asyncio.html
  - type: docs
    title: 'FastAPI'
    url: https://fastapi.tiangolo.com/
---

## Wait together, not one by one

Most of the time a web request spends is waiting. With `async` and `await`, while one task waits, Python runs another.

```python
import asyncio
import time

async def fetch(name, delay):
    await asyncio.sleep(delay)          # pretend to wait for the network
    return f'{name} done'

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(     # run together
        fetch('a', 1),
        fetch('b', 1),
        fetch('c', 1),
    )
    print(results, round(time.perf_counter() - start, 1), 's')   # about 1 s, not 3

asyncio.run(main())
```

```figure
type: flow
caption: "Three tasks on one thread."
items:
  - label: "Task A waits"
    note: "Hands control back."
    icon: gear
  - label: "Task B runs"
    note: "Starts its own wait."
    icon: gear
  - label: "Event loop"
    note: "Switches between them."
    icon: box
  - label: "All finish"
    note: "About as long as the slowest."
    icon: check
```

```figure
type: compare
caption: "Good for what?"
columns:
  - title: "asyncio"
    items:
      - "Many network or file waits"
      - "Web servers, scrapers, API clients"
      - "One thread, many tasks"
  - title: "Not for"
    items:
      - "Heavy math in the loop"
      - "It blocks all other tasks"
      - "Use processes for CPU-bound work"
```

## Common mistakes

- Calling blocking code such as `time.sleep` or `requests.get` inside `async` code.
- Forgetting `await`, so you get a coroutine object, not a result.
- Calling `asyncio.run` inside an already running loop.

## Try it yourself

Use `aiohttp` or `httpx` to download five URLs with `gather` and compare the time with a normal loop.
