---
title: "Shell scripting"
summary: 'Uno script di shell trasforma comandi ripetuti in un''attività riutilizzabile e automatica. Usa la modalità strict, metti le variabili tra virgolette, valida gli argomenti e testa con shellcheck.'
---

## Automatizza le parti noiose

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
caption: "Uno script sicuro."
items:
  - label: "Modalità strict"
    note: "set -euo pipefail."
    icon: terminal
  - label: "Valida l'input"
    note: "Argomenti e strumenti."
    icon: check
  - label: "Fai il lavoro"
    note: "Piccole funzioni."
    icon: gear
  - label: "Log e codice di uscita"
    note: "Successo o errore."
    icon: file
```

```figure
type: layers
caption: "Abitudini."
items:
  - label: "Virgolette sulle variabili"
    note: "\"$VAR\"."
    icon: code
  - label: "Controlla i codici di uscita"
    note: "Fallisci presto."
    icon: warning
  - label: "Niente segreti dentro"
    note: "Usa env o vault."
    icon: lock
  - label: "Fai il lint"
    note: "shellcheck."
    icon: check
```

## Errori comuni

- Variabili senza virgolette che si rompono con spazi o valore vuoto.
- Nessuna modalità strict, così lo script continua dopo un errore.
- Usare `rm -rf $DIR/` quando `$DIR` è vuoto.

## Provalo tu stesso

Scrivi uno script che archivia una cartella con la data nel nome ed elimina gli archivi più vecchi di 7 giorni.
