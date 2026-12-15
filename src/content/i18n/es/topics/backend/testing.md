---
title: "Pruebas"
summary: 'Los tests de backend llaman a tu código y API como un cliente y comprueban las respuestas. Te protegen cuando cambias cosas.'
---

## Prueba la API como un cliente

Los tests unitarios comprueban funciones sueltas. Los **tests de integración** llaman al endpoint real, con una base de datos de prueba, y comprueban estado y cuerpo.

```js
import request from 'supertest';
import { app } from './app.js';

describe('POST /users', () => {
  it('creates a user and returns 201', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'ana@example.com' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Ana' });
  });

  it('rejects an invalid email with 400', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'nope' });
    expect(res.status).toBe(400);
  });

  it('requires login for /me', async () => {
    const res = await request(app).get('/me');
    expect(res.status).toBe(401);
  });
});
```

```figure
type: layers
caption: "Una mezcla sana de tests."
items:
  - label: "Pocos end-to-end"
    note: "El sistema entero."
    icon: browser
  - label: "Algunos de integración"
    note: "API con base de datos de prueba."
    icon: server
  - label: "Muchos unitarios"
    note: "Lógica pura."
    icon: code
```

```figure
type: flow
caption: "Cada test es independiente."
items:
  - label: "Prepara los datos"
    note: "Base de datos de prueba limpia."
    icon: database
  - label: "Llama a la API"
    note: "Como un cliente."
    icon: browser
  - label: "Verifica"
    note: "Estado y cuerpo."
    icon: check
  - label: "Limpia"
    note: "No dejes nada atrás."
    icon: gear
```

## Errores comunes

- Tests que dependen de los datos de otros.
- Llamar a servicios externos reales como pagos. Usa simulaciones.
- Probar solo el éxito. Prueba también 400, 401, 403 y 404.

## Pruébalo tú mismo

Escribe tests para un endpoint `GET /posts/:id`: encontrado (200), inexistente (404) y un id inválido (400).
