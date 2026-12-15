---
title: 'Linux basics'
summary: 'Most servers and containers run Linux, so a DevOps engineer needs the shell commands to move around, read logs, manage files and permissions, processes, services and the network.'
resources:
  - type: course
    title: 'Linux Journey'
    url: https://linuxjourney.com/
  - type: docs
    title: 'Bash manual'
    url: https://www.gnu.org/software/bash/manual/bash.html
---

## Your toolbox on a server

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
caption: "Command groups."
items:
  - label: "Files and search"
    note: "ls, cat, grep, find."
    icon: file
  - label: "Permissions"
    note: "chmod, chown."
    icon: lock
  - label: "Processes and services"
    note: "ps, top, systemctl."
    icon: gear
  - label: "Network"
    note: "ss, curl, dig."
    icon: globe
```

```figure
type: flow
caption: "Investigating a slow server."
items:
  - label: "Check resources"
    note: "top, df, free."
    icon: terminal
  - label: "Find the process"
    note: "ps and ss."
    icon: gear
  - label: "Read logs"
    note: "journalctl, tail."
    icon: file
  - label: "Fix and verify"
    note: "Restart and test."
    icon: check
```

## Common mistakes

- Running apps as root or setting files to 777.
- Using `rm -rf` without checking the path.
- Editing a config on a server and forgetting to put the change in code.

## Try it yourself

Use a pipeline to find the five most common status codes in a web server log.
