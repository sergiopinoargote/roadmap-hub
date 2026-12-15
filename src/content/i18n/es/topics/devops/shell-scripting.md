---
title: "Scripts de shell"
summary: 'Un script de shell convierte comandos repetidos en una tarea reutilizable y automática. Usa modo estricto, entrecomilla variables, valida argumentos y prueba con shellcheck.'
---

## Automatiza lo aburrido

```bash
Shell scripting: automate repeated commands in a file

#!/usr/bin/env bash
set -euo pipefail          # stop on error (-e), on unset variables (-u), and in pipelines (pipefail)

BACKUP_DIR="${BACKUP_DIR:-/var/backups}"      # default value if not set
KEEP_DAYS=7

log() { echo "[$(date +'%F %T')] $*"; }

usage() { echo "Usage: $0 <database-name>"; exit 1; }
[[ $# -eq 1 ]] || usage
DB="$1"

command -v pg_dump >/dev/null || { log "pg_dump not found"; exit 2; }

mkdir -p "$BACKUP_DIR"
FILE="$BACKUP_DIR/${DB}-$(date +%F).sql.gz"

log "Dumping $DB to $FILE"
pg_dump "$DB" | gzip > "$FILE"

log "Removing backups older than $KEEP_DAYS days"
find "$BACKUP_DIR" -name "${DB}-*.sql.gz" -mtime +"$KEEP_DAYS" -delete

for f in "$BACKUP_DIR"/${DB}-*.sql.gz; do
  [[ -s "$f" ]] || { log "Empty backup: $f"; exit 3; }
done
log "Done"

chmod +x backup.sh && ./backup.sh shop
Schedule it:  crontab -e  ->  30 2 * * *  /opt/scripts/backup.sh shop >> /var/log/backup.log 2>&1

Rules: always quote variables ("$VAR"), check exit codes, use functions, validate arguments,
no secrets inside the script, test with shellcheck. If it grows complex, move to Python.
```

```figure
type: flow
caption: "Un script seguro."
items:
  - label: "Modo estricto"
    note: "set -euo pipefail."
    icon: terminal
  - label: "Valida la entrada"
    note: "Argumentos y herramientas."
    icon: check
  - label: "Haz el trabajo"
    note: "Funciones pequeñas."
    icon: gear
  - label: "Log y código de salida"
    note: "Éxito o fallo."
    icon: file
```

```figure
type: layers
caption: "Hábitos."
items:
  - label: "Entrecomilla variables"
    note: "\"$VAR\"."
    icon: code
  - label: "Revisa códigos de salida"
    note: "Falla pronto."
    icon: warning
  - label: "Sin secretos dentro"
    note: "Usa entorno o bóveda."
    icon: lock
  - label: "Pásale un linter"
    note: "shellcheck."
    icon: check
```

## Errores comunes

- Variables sin comillas que fallan con espacios o valor vacío.
- Sin modo estricto, y el script sigue tras un error.
- Usar `rm -rf $DIR/` cuando `$DIR` está vacío.

## Pruébalo tú mismo

Escribe un script que archive una carpeta con la fecha en el nombre y borre archivos de más de 7 días.
