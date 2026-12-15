---
title: "Gestión de configuración"
summary: 'La gestión de configuración deja los servidores en un estado definido mediante código y lo aplica igual siempre. Ansible lo hace por SSH con playbooks YAML idempotentes.'
---

## Servidores configurados con código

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
caption: "Una ejecución de playbook."
items:
  - label: "Inventario"
    note: "Qué servidores."
    icon: server
  - label: "Playbook"
    note: "Estado deseado."
    icon: file
  - label: "Ejecuta"
    note: "Solo cambia lo que difiere."
    icon: gear
  - label: "Mismo resultado"
    note: "Seguro de repetir."
    icon: check
```

```figure
type: compare
caption: "¿Terraform o Ansible?"
columns:
  - title: "Terraform"
    items:
      - "Crea infraestructura"
      - "Servidores, redes, bases de datos"
      - "Lleva el state"
  - title: "Ansible"
    items:
      - "Configura lo que corre en ella"
      - "Paquetes, archivos, servicios"
      - "Sin agente, por SSH"
```

## Errores comunes

- Arreglar un servidor a mano, que se desvía del código.
- Tareas no idempotentes, como comandos shell que siempre cambian algo.
- Secretos en texto plano en los playbooks en vez de Vault.

## Pruébalo tú mismo

Escribe un playbook que instale nginx y lo inicie, ejecútalo con `--check` y luego dos veces.
