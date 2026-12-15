---
title: 'Shell scripting'
summary: 'A shell script turns repeated commands into a reusable, automatic task. Use strict mode, quote variables, check arguments and test with shellcheck.'
resources:
  - type: docs
    title: 'Bash manual'
    url: https://www.gnu.org/software/bash/manual/bash.html
  - type: course
    title: 'Linux Journey'
    url: https://linuxjourney.com/
---

## Automate the boring parts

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
caption: "A safe script."
items:
  - label: "Strict mode"
    note: "set -euo pipefail."
    icon: terminal
  - label: "Validate input"
    note: "Arguments and tools."
    icon: check
  - label: "Do the work"
    note: "Small functions."
    icon: gear
  - label: "Log and exit code"
    note: "Success or failure."
    icon: file
```

```figure
type: layers
caption: "Habits."
items:
  - label: "Quote variables"
    note: "\"$VAR\"."
    icon: code
  - label: "Check exit codes"
    note: "Fail early."
    icon: warning
  - label: "No secrets inside"
    note: "Use env or vault."
    icon: lock
  - label: "Lint it"
    note: "shellcheck."
    icon: check
```

## Common mistakes

- Unquoted variables that break on spaces or an empty value.
- No strict mode, so the script continues after an error.
- Using `rm -rf $DIR/` when `$DIR` is empty.

## Try it yourself

Write a script that archives a folder with the date in its name and deletes archives older than 7 days.
