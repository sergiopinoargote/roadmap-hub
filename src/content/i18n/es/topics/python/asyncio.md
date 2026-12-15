---
title: "Async con asyncio"
summary: 'asyncio permite que un programa de Python espere muchas cosas lentas a la vez, como llamadas de red, sin usar muchos hilos.'
---

## Espera en conjunto, no una por una

Gran parte del tiempo de una petición web es espera. Con `async` y `await`, mientras una tarea espera, Python ejecuta otra.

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
caption: "Tres tareas en un hilo."
items:
  - label: "La tarea A espera"
    note: "Devuelve el control."
    icon: gear
  - label: "La tarea B corre"
    note: "Inicia su propia espera."
    icon: gear
  - label: "Event loop"
    note: "Cambia entre ellas."
    icon: box
  - label: "Todas terminan"
    note: "Casi tanto como la más lenta."
    icon: check
```

```figure
type: compare
caption: "¿Bueno para qué?"
columns:
  - title: "asyncio"
    items:
      - "Muchas esperas de red o archivos"
      - "Servidores web, scrapers, clientes de API"
      - "Un hilo, muchas tareas"
  - title: "No sirve para"
    items:
      - "Cálculo pesado dentro del bucle"
      - "Bloquea todas las demás tareas"
      - "Usa procesos para trabajo de CPU"
```

## Errores comunes

- Llamar a código bloqueante como `time.sleep` o `requests.get` dentro de código `async`.
- Olvidar `await`, y obtener un objeto corrutina en vez de un resultado.
- Llamar a `asyncio.run` dentro de un bucle que ya se ejecuta.

## Pruébalo tú mismo

Usa `aiohttp` o `httpx` para descargar cinco URL con `gather` y compara el tiempo con un bucle normal.
