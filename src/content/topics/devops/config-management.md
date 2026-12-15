---
title: 'Configuration management'
summary: 'Configuration management puts servers into a defined state using code, and applies it the same way every time. Ansible does it over SSH with idempotent YAML playbooks.'
resources:
  - type: docs
    title: 'Ansible getting started'
    url: https://docs.ansible.com/ansible/latest/getting_started/index.html
  - type: docs
    title: 'Twelve-factor app'
    url: https://12factor.net/
---

## Servers configured by code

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
caption: "A playbook run."
items:
  - label: "Inventory"
    note: "Which servers."
    icon: server
  - label: "Playbook"
    note: "Desired state."
    icon: file
  - label: "Run"
    note: "Only changes what differs."
    icon: gear
  - label: "Same result"
    note: "Safe to repeat."
    icon: check
```

```figure
type: compare
caption: "Terraform or Ansible?"
columns:
  - title: "Terraform"
    items:
      - "Creates infrastructure"
      - "Servers, networks, databases"
      - "Tracks state"
  - title: "Ansible"
    items:
      - "Configures what runs on it"
      - "Packages, files, services"
      - "Agentless over SSH"
```

## Common mistakes

- Fixing a server by hand, so it drifts from the code.
- Tasks that are not idempotent, such as raw shell commands that always change something.
- Plain-text secrets in playbooks instead of Vault.

## Try it yourself

Write a playbook that installs nginx and starts it, run it with `--check`, then run it twice.
