---
title: "Framework web"
summary: 'Un framework web gestisce rotte, richieste e risposte così scrivi solo la tua logica. Flask è piccolo, FastAPI è moderno e tipizzato, Django ha tutto.'
---

## Scegli un framework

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
caption: "Flask, FastAPI o Django?"
columns:
  - title: "Flask"
    items:
      - "Piccolo e flessibile"
      - "Scegli tu i pezzi"
      - "Buono per piccole app e per imparare"
  - title: "FastAPI"
    items:
      - "Le annotazioni di tipo diventano validazione"
      - "Documentazione automatica dell'API"
      - "Ottimo per API moderne"
```

```figure
type: layers
caption: "Cosa ti dà un framework."
items:
  - label: "Routing"
    note: "Da URL a funzione."
    icon: globe
  - label: "Richiesta e risposta"
    note: "Elaborate per te."
    icon: file
  - label: "Validazione"
    note: "Controlla l'input."
    icon: lock
  - label: "Strumenti"
    note: "Server di sviluppo, test."
    icon: gear
```

Django ha una sua lezione. È la scelta migliore quando vuoi pannello di amministrazione, utenti e strumenti per il database inclusi.

## Errori comuni

- Eseguire il server di sviluppo in produzione. Usa un server vero come gunicorn o uvicorn.
- Saltare la validazione dell'input.
- Mettere tutto il codice in un file quando l'app cresce.

## Provalo tu stesso

Crea gli stessi due endpoint in Flask e FastAPI e confronta quanto codice di validazione hai scritto.
