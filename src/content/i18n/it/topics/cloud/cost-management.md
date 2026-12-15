---
title: "Gestione dei costi"
summary: 'Le bollette del cloud crescono in silenzio. Etichetta le risorse, imposta budget e allarmi, ridimensiona, spegni ciò che è inattivo e usa sconti per i carichi stabili.'
---

## Tieni d'occhio il contatore

```text
Cloud costs: pay-as-you-go can surprise you

Big cost drivers: compute (VMs), data transfer OUT of the cloud, storage that grows forever,
managed databases, idle resources, unused disks and IP addresses

How to control it
1. TAG everything: team, project, environment  ->  see who spends what
2. Set budgets and alerts BEFORE you need them (e.g. alert at 80% of $500/month)
3. Right-size: a 4 vCPU server at 5% load should be 1 vCPU
4. Turn off non-production at night and on weekends
5. Autoscale instead of sizing for the peak
6. Commitments: Savings Plans / Reserved Instances (1 to 3 years) save 30-70% on steady load
7. Spot / preemptible instances for fault-tolerant jobs (up to ~90% cheaper)
8. Storage lifecycle: move old data to cold storage, delete what you do not need
9. Watch data transfer: keep traffic inside one region, use a CDN

# Tag and find idle resources (AWS CLI)
aws ec2 create-tags --resources i-0abc123 --tags Key=team,Value=shop Key=env,Value=dev
aws ec2 describe-volumes --filters Name=status,Values=available   # disks attached to nothing

Practice: FinOps = engineers, finance and product review the bill together every month.
```

```figure
type: flow
caption: "Ciclo dei costi."
items:
  - label: "Etichetta e misura"
    note: "Chi spende cosa."
    icon: file
  - label: "Trova gli sprechi"
    note: "Inattivo e sovradimensionato."
    icon: warning
  - label: "Ottimizza"
    note: "Ridimensiona, pianifica, vincola."
    icon: gear
  - label: "Rivedi ogni mese"
    note: "Ripeti."
    icon: check
```

```figure
type: layers
caption: "Principali risparmi."
items:
  - label: "Ridimensiona"
    note: "In base all'uso reale."
    icon: server
  - label: "Pianifica lo spegnimento"
    note: "Notti e fine settimana."
    icon: gear
  - label: "Impegni"
    note: "Sconti per carico stabile."
    icon: database
  - label: "Istanze spot"
    note: "Economiche e interrompibili."
    icon: cloud
```

## Errori comuni

- Nessun allarme di budget, così il primo segnale è la fattura.
- Dimenticare ambienti di test, dischi scollegati e vecchi snapshot.
- Ignorare i costi di trasferimento dati.

## Provalo tu stesso

Crea un allarme di budget mensile nel tuo account cloud ed etichetta una risorsa per team.
