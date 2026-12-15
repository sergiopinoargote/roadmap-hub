---
title: "ORMs y constructores de consultas"
summary: 'Un ORM te permite trabajar con filas de la base de datos como objetos de tu lenguaje. Escribe gran parte del SQL por ti y te protege de algunos errores.'
---

## Objetos en vez de cadenas SQL

Un **ORM** (Object-Relational Mapper) asigna tablas a modelos. Llamas a métodos como `findUnique` y la librería construye el SQL, con parámetros seguros.

```js
// Prisma schema
model User {
  id     Int     @id @default(autoincrement())
  email  String  @unique
  orders Order[]
}
model Order {
  id     Int  @id @default(autoincrement())
  total  Int
  user   User @relation(fields: [userId], references: [id])
  userId Int
}

// Code: no SQL strings, and the types are checked
const user = await prisma.user.findUnique({
  where: { email: 'ana@example.com' },
  include: { orders: { where: { total: { gt: 100 } } } },
});
```

```figure
type: flow
caption: "Qué hace el ORM."
items:
  - label: "Tu código"
    note: "Llama a un método."
    icon: code
  - label: "ORM"
    note: "Construye el SQL."
    icon: gear
  - label: "Base de datos"
    note: "Ejecuta la consulta."
    icon: database
  - label: "Objetos de vuelta"
    note: "Resultados con tipos."
    icon: check
```

```figure
type: compare
caption: "¿ORM o SQL directo?"
columns:
  - title: "ORM"
    items:
      - "Menos código repetido"
      - "Tipos y migraciones"
      - "Parámetros seguros por defecto"
  - title: "SQL directo"
    items:
      - "Control total"
      - "Lo mejor para informes complejos"
      - "Debes vigilar la inyección"
```

## Errores comunes

- El problema N+1: ejecutar una consulta por fila en un bucle. Usa `include` o un join.
- Cargar todas las columnas y filas cuando necesitas pocas.
- No leer nunca el SQL que genera.

## Pruébalo tú mismo

Activa el registro de consultas, ejecuta un bucle que cargue usuarios y sus pedidos, y cuenta cuántas consultas envió. Luego arréglalo.
