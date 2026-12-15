---
title: "Seguridad de bases de datos"
summary: 'La seguridad de la base de datos significa que solo las personas y apps correctas llegan a los datos, y que lo que envían no puede hacer daño. Las capas de protección funcionan mejor.'
---

## Protege los datos

```sql
-- 1. Least privilege: the app user can only do what it needs
CREATE ROLE app_user LOGIN PASSWORD 'use-a-secret-manager';
GRANT SELECT, INSERT, UPDATE ON orders, customers TO app_user;
-- no DROP, no ALTER, no access to other tables

-- 2. Never build SQL from user input
-- BAD (JavaScript):
db.query("SELECT * FROM users WHERE email = '" + email + "'");   // SQL injection
-- GOOD: parameters
db.query('SELECT * FROM users WHERE email = $1', [email]);

-- 3. Hash passwords in the app (argon2 or bcrypt), never store plain text
-- 4. Turn on TLS for connections and encrypt backups
-- 5. Keep the database off the public internet (private network only)
```

```figure
type: layers
caption: "Capas de protección."
items:
  - label: "Red"
    note: "Base de datos no pública."
    icon: globe
  - label: "Acceso"
    note: "Roles con mínimo privilegio."
    icon: lock
  - label: "Consultas"
    note: "Parámetros, sin inyección."
    icon: code
  - label: "Datos"
    note: "Cifra y aplica hash."
    icon: database
  - label: "Auditoría"
    note: "Registra quién hizo qué."
    icon: file
```

```figure
type: flow
caption: "Inyección SQL."
items:
  - label: "El usuario escribe texto"
    note: "Como ' OR 1=1 --"
    icon: user
  - label: "La app une strings"
    note: "El texto se vuelve SQL."
    icon: warning
  - label: "La BD lo ejecuta"
    note: "Se filtran datos."
    icon: database
```

## Errores comunes

- Usar la cuenta de administrador en la aplicación.
- Concatenar la entrada del usuario en el SQL.
- Dejar contraseñas por defecto o un puerto abierto a internet.

## Pruébalo tú mismo

Crea un usuario de solo lectura, conéctate con él y confirma que un `INSERT` es denegado.
