---
title: 'Virtual machines'
summary: 'A virtual machine is a full computer you rent in the cloud. You choose the size, system and network, and you manage the OS and what runs on it.'
resources:
  - type: docs
    title: 'Amazon EC2'
    url: https://docs.aws.amazon.com/ec2/
  - type: docs
    title: 'Azure virtual machines'
    url: https://learn.microsoft.com/en-us/azure/virtual-machines/
---

## A computer on demand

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
caption: "Choices."
items:
  - label: "Image"
    note: "OS and software."
    icon: file
  - label: "Instance type"
    note: "CPU and memory."
    icon: server
  - label: "Storage"
    note: "Disks and snapshots."
    icon: database
  - label: "Network and firewall"
    note: "Subnet, security group."
    icon: lock
```

```figure
type: flow
caption: "Replaceable servers."
items:
  - label: "Golden image"
    note: "Ready to run."
    icon: box
  - label: "Autoscaling group"
    note: "Keeps N copies."
    icon: gear
  - label: "Instance fails"
    note: "Detected."
    icon: warning
  - label: "New one from image"
    note: "No hand repair."
    icon: check
```

## Common mistakes

- Opening SSH to the whole internet.
- Hand-configuring one special server nobody can rebuild.
- Forgetting stopped or unused servers and disks that still cost money.

## Try it yourself

Launch a small VM with a start-up script that installs nginx, open port 80 only, and load the page.
