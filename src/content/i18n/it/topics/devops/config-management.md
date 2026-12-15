---
title: "Gestione della configurazione"
summary: 'La configuration management porta i server in uno stato definito tramite codice e lo applica sempre allo stesso modo. Ansible lo fa via SSH con playbook YAML idempotenti.'
---

## Server configurati con il codice

```yaml
Configuration management: put servers into a known state, the same way every time (Ansible, Chef, Puppet, Salt)

Ansible: agentless (SSH), YAML playbooks, idempotent (run twice = same result)

# inventory.ini
[web]
web1.example.com
web2.example.com

# playbook.yml
- name: Configure web servers
  hosts: web
  become: true
  vars:
    app_port: 3000
  tasks:
    - name: Install nginx
      ansible.builtin.apt: { name: nginx, state: present, update_cache: true }

    - name: Deploy nginx site config
      ansible.builtin.template:
        src: site.conf.j2
        dest: /etc/nginx/conf.d/site.conf
        mode: "0644"
      notify: Reload nginx            # only runs if the file changed

    - name: Ensure nginx is running and enabled
      ansible.builtin.service: { name: nginx, state: started, enabled: true }

  handlers:
    - name: Reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }

ansible-playbook -i inventory.ini playbook.yml --check --diff     # dry run, show changes
ansible-playbook -i inventory.ini playbook.yml

Terraform vs Ansible: Terraform CREATES infrastructure (servers, networks);
Ansible CONFIGURES what runs on it (packages, files, services).
Today: containers and immutable images often replace in-place configuration, but config
management is still common for VMs and bare metal. Use Ansible Vault for secrets.
```

```figure
type: flow
caption: "Un'esecuzione di playbook."
items:
  - label: "Inventario"
    note: "Quali server."
    icon: server
  - label: "Playbook"
    note: "Stato desiderato."
    icon: file
  - label: "Esegui"
    note: "Cambia solo ciò che differisce."
    icon: gear
  - label: "Stesso risultato"
    note: "Sicuro da ripetere."
    icon: check
```

```figure
type: compare
caption: "Terraform o Ansible?"
columns:
  - title: "Terraform"
    items:
      - "Crea l'infrastruttura"
      - "Server, reti, database"
      - "Tiene lo state"
  - title: "Ansible"
    items:
      - "Configura ciò che ci gira"
      - "Pacchetti, file, servizi"
      - "Senza agent, via SSH"
```

## Errori comuni

- Sistemare un server a mano, che si discosta dal codice.
- Task non idempotenti, come comandi shell che cambiano sempre qualcosa.
- Segreti in chiaro nei playbook invece di Vault.

## Provalo tu stesso

Scrivi un playbook che installa nginx e lo avvia, eseguilo con `--check` e poi due volte.
