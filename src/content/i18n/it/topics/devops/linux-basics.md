---
title: "Nozioni di base su Linux"
summary: 'La maggior parte dei server e dei container usa Linux, quindi un ingegnere DevOps ha bisogno dei comandi shell per muoversi, leggere log, gestire file e permessi, processi, servizi e rete.'
---

## La tua cassetta degli attrezzi su un server

```bash
Linux basics for DevOps

# Move and look
pwd; ls -la; cd /var/log; cat app.log; less app.log; tail -f app.log     # follow a log live
head -n 20 file; wc -l file

# Search
grep -rn "ERROR" /var/log/app/            # search text in files
grep -c "500" access.log                  # count matches
find /etc -name "*.conf" -mtime -1        # files changed in the last day

# Files and permissions
cp a b; mv a b; rm file; mkdir -p dir/sub
chmod 640 secret.env                      # rwx for owner/group/others: 6=rw 4=r 0=none
chown app:app /srv/app -R
ls -l  ->  -rw-r----- 1 app app 120 secret.env

# Processes and resources
ps aux | grep node; top; htop; kill 1234; kill -9 1234 (last resort)
df -h        # disk space           free -h      # memory          du -sh /var/log/*   # who uses disk
systemctl status nginx; systemctl restart nginx; journalctl -u nginx -f   # services and their logs

# Network
ip addr; ss -tlnp (listening ports); curl -I https://example.com; ping -c 3 host; dig example.com

# Pipes and redirects
cat access.log | awk '{print $9}' | sort | uniq -c | sort -rn | head      # top status codes
command > out.txt (overwrite); command >> out.txt (append); command 2>&1 | tee out.txt

Habits: use sudo only when needed, never run apps as root, keep the system updated, read the man page: man grep.
```

```figure
type: layers
caption: "Gruppi di comandi."
items:
  - label: "File e ricerca"
    note: "ls, cat, grep, find."
    icon: file
  - label: "Permessi"
    note: "chmod, chown."
    icon: lock
  - label: "Processi e servizi"
    note: "ps, top, systemctl."
    icon: gear
  - label: "Rete"
    note: "ss, curl, dig."
    icon: globe
```

```figure
type: flow
caption: "Indagare un server lento."
items:
  - label: "Controlla le risorse"
    note: "top, df, free."
    icon: terminal
  - label: "Trova il processo"
    note: "ps e ss."
    icon: gear
  - label: "Leggi i log"
    note: "journalctl, tail."
    icon: file
  - label: "Correggi e verifica"
    note: "Riavvia e testa."
    icon: check
```

## Errori comuni

- Eseguire app come root o dare permessi 777 ai file.
- Usare `rm -rf` senza controllare il percorso.
- Modificare una config su un server e dimenticare di portare la modifica nel codice.

## Provalo tu stesso

Usa una pipeline per trovare i cinque codici di stato più comuni in un log di un web server.
