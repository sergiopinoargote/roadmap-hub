---
title: "Conceptos básicos de Linux"
summary: 'La mayoría de los servidores y contenedores usa Linux, así que un ingeniero DevOps necesita los comandos de shell para moverse, leer logs, gestionar archivos y permisos, procesos, servicios y la red.'
---

## Tu caja de herramientas en un servidor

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
caption: "Grupos de comandos."
items:
  - label: "Archivos y búsqueda"
    note: "ls, cat, grep, find."
    icon: file
  - label: "Permisos"
    note: "chmod, chown."
    icon: lock
  - label: "Procesos y servicios"
    note: "ps, top, systemctl."
    icon: gear
  - label: "Red"
    note: "ss, curl, dig."
    icon: globe
```

```figure
type: flow
caption: "Investigar un servidor lento."
items:
  - label: "Revisa recursos"
    note: "top, df, free."
    icon: terminal
  - label: "Encuentra el proceso"
    note: "ps y ss."
    icon: gear
  - label: "Lee los logs"
    note: "journalctl, tail."
    icon: file
  - label: "Arregla y verifica"
    note: "Reinicia y prueba."
    icon: check
```

## Errores comunes

- Ejecutar apps como root o dar permisos 777 a los archivos.
- Usar `rm -rf` sin comprobar la ruta.
- Editar una configuración en un servidor y olvidar llevar el cambio al código.

## Pruébalo tú mismo

Usa una tubería para hallar los cinco códigos de estado más comunes en un log de un servidor web.
