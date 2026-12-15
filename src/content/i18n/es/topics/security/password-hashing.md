---
title: "Hash de contraseñas"
summary: 'Nunca guardes contraseñas. Guarda un hash lento y con sal de cada una, para que una base de datos robada no las revele.'
---

## De un solo sentido y lento a propósito

```javascript
// Node.js with argon2 (bcrypt works the same way)
import argon2 from 'argon2';

// Register: hash with a random salt (the library adds it for you)
const hash = await argon2.hash(password);        // '$argon2id$v=19$m=65536,t=3,p=4$...'
await db.saveUser({ email, passwordHash: hash });

// Login: verify
const ok = await argon2.verify(user.passwordHash, password);

// NEVER:
//   store the plain password
//   use MD5 or SHA-256 alone (too fast: billions of guesses per second)
//   use one shared salt, or encrypt passwords so they can be decrypted
```

```figure
type: flow
caption: "Flujo de hashing."
items:
  - label: "Contraseña"
    note: "Escrita por el usuario."
    icon: user
  - label: "Añade una sal aleatoria"
    note: "Distinta por usuario."
    icon: gear
  - label: "Hash lento"
    note: "argon2id o bcrypt."
    icon: lock
  - label: "Guarda el hash"
    note: "Nunca la contraseña."
    icon: database
```

```figure
type: compare
caption: "¿Hash rápido o lento?"
columns:
  - title: "MD5, SHA-256"
    items:
      - "Muy rápidos"
      - "Los atacantes prueban miles de millones por segundo"
      - "Incorrectos para contraseñas"
  - title: "argon2id, bcrypt"
    items:
      - "Lentos y ajustables"
      - "Hacen caro adivinar"
      - "La opción correcta"
```

Una **sal** hace que dos usuarios con la misma contraseña obtengan hashes distintos y bloquea tablas de hashes ya hechas.

## Errores comunes

- Usar un hash general rápido como SHA-256.
- Aceptar contraseñas cortas o comunes. Compara con listas de contraseñas filtradas.
- Registrar contraseñas por accidente en los logs.

## Pruébalo tú mismo

Aplica hash a la misma contraseña dos veces y compara los resultados. ¿Por qué son distintos?
