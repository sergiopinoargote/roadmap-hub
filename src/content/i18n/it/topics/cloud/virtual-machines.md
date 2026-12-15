---
title: "Macchine virtuali"
summary: 'Una macchina virtuale è un computer completo che noleggi nel cloud. Scegli dimensione, sistema e rete, e gestisci il SO e ciò che ci gira.'
---

## Un computer su richiesta

```bash
Virtual machines (EC2, Compute Engine, Azure VM): a full computer, rented by the second

Choose
- Image (AMI): the operating system and preinstalled software
- Instance type: CPU, RAM, network (t3.micro small; c7 compute; r7 memory; g5 GPU)
- Storage: network disk (EBS), snapshots for backup
- Network: subnet, security group (firewall), public or private IP
- Pricing: on-demand, reserved/savings plan (steady use), spot (cheap, can be interrupted)

# Launch (AWS CLI)
aws ec2 run-instances --image-id ami-0abc1234 --instance-type t3.small \
  --subnet-id subnet-0a1 --security-group-ids sg-0b2 --key-name my-key \
  --user-data file://setup.sh --tag-specifications 'ResourceType=instance,Tags=[{Key=env,Value=dev}]'

# setup.sh (runs on first boot)
#!/bin/bash
apt-get update && apt-get install -y nginx
systemctl enable --now nginx

Operate it
- Connect with SSH keys, or better a browser-based session manager (no open port 22)
- Patch the OS regularly; use a golden image so new servers start ready
- Autoscaling group: keep N healthy copies, add more under load
- Snapshots and monitoring; stop instances you do not use (stopped VMs still pay for disks)
Pets vs cattle: do not hand-tune one special server; make servers replaceable.
```

```figure
type: layers
caption: "Scelte."
items:
  - label: "Immagine"
    note: "SO e software."
    icon: file
  - label: "Tipo di istanza"
    note: "CPU e memoria."
    icon: server
  - label: "Archiviazione"
    note: "Dischi e snapshot."
    icon: database
  - label: "Rete e firewall"
    note: "Subnet, security group."
    icon: lock
```

```figure
type: flow
caption: "Server sostituibili."
items:
  - label: "Golden image"
    note: "Pronta all'uso."
    icon: box
  - label: "Gruppo di autoscaling"
    note: "Mantiene N copie."
    icon: gear
  - label: "Un'istanza si guasta"
    note: "Rilevata."
    icon: warning
  - label: "Una nuova dall'immagine"
    note: "Nessuna riparazione a mano."
    icon: check
```

## Errori comuni

- Aprire SSH a tutto internet.
- Configurare a mano un server speciale che nessuno sa ricostruire.
- Dimenticare server e dischi fermi o inutilizzati che costano ancora.

## Provalo tu stesso

Avvia una piccola VM con uno script di avvio che installa nginx, apri solo la porta 80 e carica la pagina.
