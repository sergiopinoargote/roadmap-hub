---
title: "Frameworks web"
summary: 'Un framework web maneja rutas, peticiones y respuestas para que escribas solo tu lógica. Flask es pequeño, FastAPI es moderno y con tipos, Django lo trae todo.'
---

## Elige un framework

```python
# FastAPI: modern, typed, automatic docs at /docs
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

items: dict[int, Item] = {}

@app.post('/items/{item_id}', status_code=201)
def create(item_id: int, item: Item):
    items[item_id] = item
    return item

@app.get('/items/{item_id}')
def read(item_id: int):
    if item_id not in items:
        raise HTTPException(status_code=404, detail='Not found')
    return items[item_id]

# run: uvicorn main:app --reload

# Flask: small and flexible
from flask import Flask, jsonify
flask_app = Flask(__name__)

@flask_app.get('/hello/<name>')
def hello(name):
    return jsonify(message=f'Hello, {name}')
```

```figure
type: compare
caption: "¿Flask, FastAPI o Django?"
columns:
  - title: "Flask"
    items:
      - "Pequeño y flexible"
      - "Tú eliges las piezas"
      - "Bueno para apps pequeñas y aprender"
  - title: "FastAPI"
    items:
      - "Las anotaciones de tipo se vuelven validación"
      - "Documentación automática de la API"
      - "Genial para APIs modernas"
```

```figure
type: layers
caption: "Qué te da un framework."
items:
  - label: "Rutas"
    note: "De URL a función."
    icon: globe
  - label: "Petición y respuesta"
    note: "Procesadas por ti."
    icon: file
  - label: "Validación"
    note: "Comprueba la entrada."
    icon: lock
  - label: "Herramientas"
    note: "Servidor de desarrollo, pruebas."
    icon: gear
```

Django se explica en su propia lección. Es la mejor opción cuando quieres panel de administración, usuarios y herramientas de base de datos incluidos.

## Errores comunes

- Ejecutar el servidor de desarrollo en producción. Usa un servidor real como gunicorn o uvicorn.
- Omitir la validación de entradas.
- Poner todo el código en un archivo cuando la app crece.

## Pruébalo tú mismo

Crea los mismos dos endpoints en Flask y FastAPI y compara cuánto código de validación escribiste.
