---
title: "Escalabilidad"
summary: 'La escalabilidad es la capacidad de atender más usuarios añadiendo recursos, sin reescribirlo todo.'
---

## Más usuarios, misma velocidad

Un solo servidor tiene límites. Para crecer, puedes hacerlo más grande, o añadir más servidores y repartir el trabajo con un **balanceador de carga**.

```text
Vertical scaling    a bigger server               simple, has a ceiling
Horizontal scaling  more servers behind a balancer  no ceiling, needs stateless apps

        +--> app 1 --+
user -> load balancer -+--> app 2 --+--> database (+ read replicas)
        +--> app 3 --+        |
                              +--> cache, queue
```

```figure
type: flow
caption: "Un camino de petición escalable."
items:
  - label: "Balanceador de carga"
    note: "Reparte las peticiones."
    icon: server
  - label: "Servidores de la app"
    note: "Idénticos y sin estado."
    icon: gear
  - label: "Caché y cola"
    note: "Quitan carga a la base de datos."
    icon: box
  - label: "Base de datos"
    note: "Réplicas para lecturas."
    icon: database
```

```figure
type: compare
caption: "¿Vertical u horizontal?"
columns:
  - title: "Vertical"
    items:
      - "Máquina más grande"
      - "Fácil, sin cambios de código"
      - "Tiene un límite y un punto único de fallo"
  - title: "Horizontal"
    items:
      - "Más máquinas"
      - "Casi sin límite"
      - "La app debe ser sin estado"
```

Normalmente la base de datos es el primer cuello de botella. Añade índices y una caché antes de añadir servidores.

## Errores comunes

- Optimizar para millones de usuarios antes de tener diez.
- Guardar sesiones o archivos en un solo servidor de la app. Muévelos a un almacén compartido.
- Adivinar. Mide primero el cuello de botella real.

## Pruébalo tú mismo

Dibuja cómo manejaría tu app diez veces más tráfico. Marca lo primero que se rompería.
