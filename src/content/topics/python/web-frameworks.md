---
title: 'Web frameworks'
summary: 'A web framework handles routing, requests and responses so you write only your logic. Flask is small, FastAPI is modern and typed, Django has everything.'
resources:
  - type: docs
    title: 'FastAPI'
    url: https://fastapi.tiangolo.com/
  - type: docs
    title: 'Flask'
    url: https://flask.palletsprojects.com/
---

## Pick a framework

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
caption: "Flask, FastAPI or Django?"
columns:
  - title: "Flask"
    items:
      - "Small and flexible"
      - "You choose the parts"
      - "Good for small apps and learning"
  - title: "FastAPI"
    items:
      - "Type hints become validation"
      - "Automatic API docs"
      - "Great for modern APIs"
```

```figure
type: layers
caption: "What a framework gives you."
items:
  - label: "Routing"
    note: "URL to function."
    icon: globe
  - label: "Request and response"
    note: "Parsed for you."
    icon: file
  - label: "Validation"
    note: "Check input."
    icon: lock
  - label: "Tools"
    note: "Dev server, testing."
    icon: gear
```

Django is covered in its own lesson. It is the best choice when you want an admin, users and database tools included.

## Common mistakes

- Running the development server in production. Use a real server such as gunicorn or uvicorn.
- Skipping input validation.
- Putting all code in one file as the app grows.

## Try it yourself

Build the same two endpoints in Flask and FastAPI, and compare how much validation code you wrote.
