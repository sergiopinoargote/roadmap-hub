---
title: Bases de datos
summary: Modela los datos con cuidado, consúltalos de forma segura y mantenlos rápidos a medida que crecen.
---

La base de datos suele durar más que el código de la aplicación. Una buena estructura desde el principio evita migraciones dolorosas más tarde.

## Modela primero los datos

Anota lo que guardas y cómo se relaciona antes de crear tablas. Da a cada tabla una clave primaria. Usa claves foráneas para que la propia base de datos rechace datos que no apuntan a nada.

## Normaliza y desnormaliza a propósito

Guarda cada dato una sola vez. Si la dirección de un cliente aparece en diez tablas, hay diez lugares que pueden quedar desactualizados. Duplica datos deliberadamente solo cuando hayas medido que lo necesitas, por ejemplo en un informe lento.

## Elige bien los tipos

Usa tipos reales: `timestamp` para fechas, `numeric` para dinero, `boolean` para indicadores. Guardarlo todo como texto dificulta la validación y la ordenación.

## Añade índices donde buscas

Un índice acelera las búsquedas sobre una columna, pero ralentiza las escrituras y ocupa espacio. Indexa las columnas usadas en `WHERE`, `JOIN` y `ORDER BY` de las consultas frecuentes y comprueba con `EXPLAIN` que la base de datos los usa.

```sql
CREATE INDEX orders_customer_id_idx ON orders (customer_id);
```

## Consulta con seguridad

Usa siempre parámetros en lugar de construir SQL con cadenas. Selecciona solo las columnas que necesitas y evita ejecutar una consulta por fila en un bucle. Obtén las filas relacionadas con un join o con una sola consulta agrupada.

## Usa transacciones

Agrupa en una transacción los pasos que deben tener éxito o fallar juntos, como mover dinero entre cuentas, para no acabar nunca con medio cambio.

## Cambia el esquema con migraciones

Guarda cada cambio de esquema en un archivo de migración versionado en Git. Haz los cambios en pasos pequeños y reversibles para poder desplegar sin tiempo de inactividad.

## Haz copias de seguridad y prueba la restauración

Una copia de seguridad que nunca has restaurado es solo una esperanza. Programa copias y practica la recuperación a partir de ellas.
