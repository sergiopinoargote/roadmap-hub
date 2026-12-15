---
title: "IaaS, PaaS y SaaS"
summary: 'IaaS te da máquinas virtuales, PaaS ejecuta tu código por ti y SaaS es una app terminada. Cuanto más alto el modelo, menos gestionas y menos control tienes.'
---

## ¿Cuánto gestionas tú?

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
caption: "Elige un nivel."
items:
  - label: "SaaS"
    note: "Usa una app terminada."
    icon: browser
  - label: "PaaS"
    note: "Solo despliegas código."
    icon: code
  - label: "IaaS"
    note: "Gestionas SO y runtime."
    icon: server
  - label: "On-premises"
    note: "Todo es tuyo."
    icon: database
```

```figure
type: compare
caption: "¿Control o comodidad?"
columns:
  - title: "IaaS"
    items:
      - "Control máximo"
      - "Gestionas SO y parches"
      - "Más trabajo operativo"
  - title: "PaaS y SaaS"
    items:
      - "Menos que gestionar"
      - "Más rápido de empezar"
      - "Menos flexibilidad"
```

## Errores comunes

- Elegir IaaS cuando bastaba un PaaS, y asumir mantenimiento innecesario.
- Construir tu propia versión de una herramienta que un SaaS ofrece bien.
- Ignorar el vendor lock-in cuando una plataforma tiene funciones únicas.

## Pruébalo tú mismo

Despliega la misma app pequeña en una VM (IaaS) y en un PaaS y compara los pasos.
