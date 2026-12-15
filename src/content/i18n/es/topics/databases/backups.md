---
title: "Copias de seguridad y recuperación"
summary: 'Una copia de seguridad es un duplicado de tus datos que puedes restaurar tras un error, una caída o un ataque. Un backup que nunca probaste es solo una esperanza.'
---

## La regla 3-2-1

```bash
# PostgreSQL: logical backup of one database
pg_dump -Fc -f shop_2025-06-01.dump shop

# Restore into a NEW database to test it
createdb shop_restore
pg_restore -d shop_restore shop_2025-06-01.dump

# Automate daily at 03:00 with cron, keep 14 days
0 3 * * * pg_dump -Fc shop > /backups/shop_$(date +\%F).dump && find /backups -mtime +14 -delete

# Then copy it OFF the server (another region or provider)
```

```figure
type: layers
caption: "Regla 3-2-1."
items:
  - label: "3 copias"
    note: "Los datos vivos más dos backups."
    icon: database
  - label: "2 tipos de almacenamiento"
    note: "Por ejemplo disco y nube."
    icon: box
  - label: "1 fuera del sitio"
    note: "Lejos del lugar principal."
    icon: cloud
```

```figure
type: compare
caption: "Dos formas de hacer backup."
columns:
  - title: "Dump completo"
    items:
      - "Toda la base de datos"
      - "Simple de restaurar"
      - "Tarda más y ocupa más espacio"
  - title: "Continuo (WAL / punto en el tiempo)"
    items:
      - "Restauras a cualquier minuto"
      - "Casi no pierdes nada"
      - "Más configuración"
```

Dos números importan: **RPO** (cuántos datos puedes perder) y **RTO** (cuánto tiempo puedes estar caído). Definen tu plan.

## Errores comunes

- No probar nunca una restauración.
- Guardar los backups solo en el mismo servidor.
- No cifrar backups con datos personales.

## Pruébalo tú mismo

Haz un dump de una base de datos de prueba, borra una tabla y restáurala en una base nueva.
