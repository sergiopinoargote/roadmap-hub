---
title: "Modelos de datos"
summary: 'Un modelo de datos es el plano de tus datos: qué cosas existen, qué guardas de cada una y cómo se relacionan. Dibújalo antes de crear tablas.'
---

## Dibuja antes de construir

Parte de las preguntas que la app debe responder. Lista las **entidades** (cosas), sus **atributos** (detalles) y las **relaciones** entre ellas.

```text
Blog example

ENTITIES                 RELATIONSHIPS
User  (id, name)         User 1 --- N Post       (a user writes many posts)
Post  (id, title, body)  Post N --- N Tag        (needs a post_tags table)
Tag   (id, label)        Post 1 --- N Comment

-- SQL
CREATE TABLE post_tags (
  post_id INTEGER REFERENCES posts(id),
  tag_id  INTEGER REFERENCES tags(id),
  PRIMARY KEY (post_id, tag_id)
);
```

```figure
type: flow
caption: "Pasos del modelado."
items:
  - label: "Lista entidades"
    note: "Usuario, Post, Etiqueta."
    icon: box
  - label: "Añade atributos"
    note: "Nombre, título."
    icon: file
  - label: "Dibuja relaciones"
    note: "Uno a muchos, muchos a muchos."
    icon: database
  - label: "Crea tablas"
    note: "Claves y restricciones."
    icon: code
```

```figure
type: layers
caption: "Niveles de un modelo."
items:
  - label: "Conceptual"
    note: "Ideas, para todos."
    icon: globe
  - label: "Lógico"
    note: "Entidades y claves."
    icon: box
  - label: "Físico"
    note: "Tablas y tipos reales."
    icon: database
```

## Errores comunes

- Abrir el editor y crear tablas sin plan.
- Modelar las pantallas en vez de las cosas del mundo real.
- Ignorar cómo se consultarán los datos.

## Pruébalo tú mismo

Dibuja el modelo de una biblioteca: libros, socios y préstamos. Encuentra la relación muchos a muchos.
