---
title: "Almacenamiento de contraseñas"
summary: 'Nunca guardes contraseñas como texto. Guarda un hash lento y con sal, para que una base de datos robada no las revele.'
---

## Guarda una huella, no la contraseña

Un **hash** convierte una contraseña en un texto fijo que no se puede revertir. Al iniciar sesión haces el hash de lo que escribió el usuario y comparas. Una **sal** son datos aleatorios añadidos para que contraseñas iguales den hashes distintos.

```js
import bcrypt from 'bcrypt';

async function register(email, password) {
  const hash = await bcrypt.hash(password, 12);   // salt is included
  await saveUser({ email, passwordHash: hash });
}

async function login(email, password) {
  const user = await findUserByEmail(email);
  if (!user) return false;
  return bcrypt.compare(password, user.passwordHash);
}
```

```figure
type: flow
caption: "Registro e inicio de sesión."
items:
  - label: "Registro"
    note: "Hash con sal y guardar."
    icon: lock
  - label: "Base de datos"
    note: "Solo el hash."
    icon: database
  - label: "Login"
    note: "Hash de la entrada."
    icon: gear
  - label: "Comparar"
    note: "¿Mismo hash? Bienvenido."
    icon: check
```

```figure
type: compare
caption: "¿Qué método?"
columns:
  - title: "Bueno"
    items:
      - "bcrypt, scrypt o Argon2"
      - "Lento a propósito"
      - "Sal incluida"
  - title: "Malo"
    items:
      - "Texto plano"
      - "MD5 o SHA-1 solos"
      - "Hashes rápidos que se adivinan deprisa"
```

## Errores comunes

- Escribir tu propio esquema de hash.
- Registrar contraseñas por accidente en los logs de peticiones.
- Enlaces de restablecimiento que nunca caducan.

## Pruébalo tú mismo

Haz el hash de la misma contraseña dos veces con bcrypt y compara los resultados. Explica por qué difieren y por qué `compare` sigue funcionando.
