---
title: "Async con asyncio"
summary: 'asyncio permette a un programma Python di aspettare molte cose lente insieme, come chiamate di rete, senza usare molti thread.'
---

## Aspetta insieme, non una alla volta

Gran parte del tempo di una richiesta web è attesa. Con `async` e `await`, mentre un compito aspetta, Python ne esegue un altro.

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
caption: "Tre compiti su un thread."
items:
  - label: "Il compito A aspetta"
    note: "Restituisce il controllo."
    icon: gear
  - label: "Il compito B corre"
    note: "Inizia la sua attesa."
    icon: gear
  - label: "Event loop"
    note: "Passa dall'uno all'altro."
    icon: box
  - label: "Tutti finiscono"
    note: "Quasi quanto il più lento."
    icon: check
```

```figure
type: compare
caption: "Buono per cosa?"
columns:
  - title: "asyncio"
    items:
      - "Molte attese di rete o file"
      - "Server web, scraper, client API"
      - "Un thread, molti compiti"
  - title: "Non va bene per"
    items:
      - "Calcoli pesanti nel ciclo"
      - "Blocca tutti gli altri compiti"
      - "Usa processi per lavoro di CPU"
```

## Errori comuni

- Chiamare codice bloccante come `time.sleep` o `requests.get` dentro codice `async`.
- Dimenticare `await`, ottenendo un oggetto coroutine invece di un risultato.
- Chiamare `asyncio.run` dentro un ciclo già in esecuzione.

## Provalo tu stesso

Usa `aiohttp` o `httpx` per scaricare cinque URL con `gather` e confronta il tempo con un ciclo normale.
