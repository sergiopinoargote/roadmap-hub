---
title: "Inyección"
summary: 'La inyección ocurre cuando la entrada del usuario se trata como código: SQL, comandos de shell y más. La cura es mantener separados los datos y los comandos.'
---

## Los datos deben seguir siendo datos

```javascript
// SQL injection
// BAD: user text becomes part of the query
const sql = "SELECT * FROM users WHERE email = '" + email + "' AND pass = '" + pass + "'";
// If email = ' OR 1=1 --   the query becomes:
// SELECT * FROM users WHERE email = '' OR 1=1 --' AND pass = ''   -> logs in as anyone

// GOOD: parameterized query. Data stays data.
const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);

// Command injection
// BAD:  exec('ping ' + host)          // host = "8.8.8.8; rm -rf /"
// GOOD: execFile('ping', ['-c', '1', host])   // arguments are not parsed by a shell
//       and validate host against an allow-list first

// NoSQL injection: validate types
// BAD:  db.users.find({ email: req.body.email })   // body.email = { "$ne": null }
// GOOD: if (typeof req.body.email !== 'string') return res.status(400).end();
```

```figure
type: flow
caption: "Cómo funciona una inyección."
items:
  - label: "Entrada del atacante"
    note: "Caracteres especiales."
    icon: user
  - label: "Unida a una consulta"
    note: "Concatenación de strings."
    icon: warning
  - label: "El intérprete la ejecuta"
    note: "Base de datos o shell."
    icon: terminal
  - label: "Datos robados o cambiados"
    note: "Daño."
    icon: database
```

```figure
type: layers
caption: "Defensas."
items:
  - label: "Consultas parametrizadas"
    note: "Siempre."
    icon: lock
  - label: "Validación de entrada"
    note: "Tipo, longitud, lista permitida."
    icon: check
  - label: "Mínimo privilegio"
    note: "El usuario de la BD no puede todo."
    icon: gear
  - label: "ORM con cuidado"
    note: "Las consultas crudas siguen siendo riesgosas."
    icon: code
```

## Errores comunes

- Escapar comillas a mano en vez de usar parámetros.
- Confiar en un ORM y luego escribir SQL crudo con strings unidos.
- Armar rutas de archivo con la entrada, lo que permite recorrido con `../`.

## Pruébalo tú mismo

En una app de práctica (nunca una real), prueba una inyección clásica en una consulta vulnerable y arréglala con un parámetro.
