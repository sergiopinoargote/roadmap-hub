---
title: "Máquinas virtuales"
summary: 'Una máquina virtual es un computador completo que alquilas en la nube. Eliges tamaño, sistema y red, y gestionas el SO y lo que corre en él.'
---

## Un computador bajo demanda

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
caption: "Decisiones."
items:
  - label: "Imagen"
    note: "SO y software."
    icon: file
  - label: "Tipo de instancia"
    note: "CPU y memoria."
    icon: server
  - label: "Almacenamiento"
    note: "Discos y snapshots."
    icon: database
  - label: "Red y firewall"
    note: "Subred, grupo de seguridad."
    icon: lock
```

```figure
type: flow
caption: "Servidores reemplazables."
items:
  - label: "Imagen dorada"
    note: "Lista para ejecutar."
    icon: box
  - label: "Grupo de autoescalado"
    note: "Mantiene N copias."
    icon: gear
  - label: "Falla una instancia"
    note: "Detectada."
    icon: warning
  - label: "Nueva desde la imagen"
    note: "Sin reparar a mano."
    icon: check
```

## Errores comunes

- Abrir SSH a todo internet.
- Configurar a mano un servidor especial que nadie puede reconstruir.
- Olvidar servidores y discos detenidos o sin uso que siguen costando.

## Pruébalo tú mismo

Lanza una VM pequeña con un script de inicio que instale nginx, abre solo el puerto 80 y carga la página.
