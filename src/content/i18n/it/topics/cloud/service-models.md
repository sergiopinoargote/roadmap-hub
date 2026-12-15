---
title: "IaaS, PaaS e SaaS"
summary: 'IaaS ti dà macchine virtuali, PaaS esegue il tuo codice per te e SaaS è un''app finita. Più alto è il modello, meno gestisci e meno controllo hai.'
---

## Quanto gestisci tu?

```text
IaaS, PaaS, SaaS: how much do YOU manage?

            On-premises   IaaS            PaaS            SaaS
Application   you          you             you             provider
Runtime       you          you             provider        provider
OS            you          you             provider        provider
Virtual m.    you          provider        provider        provider
Hardware      you          provider        provider        provider

IaaS  Infrastructure as a Service   virtual machines, disks, networks (EC2, Compute Engine)
      You manage the OS, patches and runtime. Most control.
PaaS  Platform as a Service         you deploy code, the platform runs it (Heroku, App Service, Cloud Run, Elastic Beanstalk)
      Least operations work for your own app.
SaaS  Software as a Service         finished apps (Gmail, Slack, Salesforce, Notion). You just use them.
FaaS  Functions as a Service        serverless functions (Lambda)

# PaaS: deploy is one command
git push heroku main
gcloud run deploy shop --source . --region europe-west1

Choosing: start as high as you can (PaaS or serverless), go lower (IaaS) only when you
need control the platform does not give you. Buy SaaS instead of building common tools.
```

```figure
type: layers
caption: "Scegli un livello."
items:
  - label: "SaaS"
    note: "Usa un'app finita."
    icon: browser
  - label: "PaaS"
    note: "Distribuisci solo codice."
    icon: code
  - label: "IaaS"
    note: "Gestisci SO e runtime."
    icon: server
  - label: "On-premises"
    note: "Tutto tuo."
    icon: database
```

```figure
type: compare
caption: "Controllo o comodità?"
columns:
  - title: "IaaS"
    items:
      - "Controllo massimo"
      - "Gestisci SO e patch"
      - "Più lavoro operativo"
  - title: "PaaS e SaaS"
    items:
      - "Meno da gestire"
      - "Più veloce da avviare"
      - "Meno flessibilità"
```

## Errori comuni

- Scegliere IaaS quando bastava un PaaS, assumendo manutenzione inutile.
- Costruire la propria versione di uno strumento che un SaaS offre bene.
- Ignorare il lock-in quando una piattaforma ha funzioni uniche.

## Provalo tu stesso

Distribuisci la stessa piccola app su una VM (IaaS) e su un PaaS e confronta i passaggi.
