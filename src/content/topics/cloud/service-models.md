---
title: 'IaaS, PaaS and SaaS'
summary: 'IaaS gives you virtual machines, PaaS runs your code for you, and SaaS is a finished app. The higher the model, the less you manage and the less control you have.'
resources:
  - type: docs
    title: 'What is cloud computing'
    url: https://aws.amazon.com/what-is-cloud-computing/
  - type: course
    title: 'Azure fundamentals training'
    url: https://learn.microsoft.com/en-us/training/azure/
---

## How much do you manage?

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
caption: "Pick a level."
items:
  - label: "SaaS"
    note: "Use a finished app."
    icon: browser
  - label: "PaaS"
    note: "Deploy code only."
    icon: code
  - label: "IaaS"
    note: "Manage OS and runtime."
    icon: server
  - label: "On-premises"
    note: "Everything yours."
    icon: database
```

```figure
type: compare
caption: "Control or convenience?"
columns:
  - title: "IaaS"
    items:
      - "Maximum control"
      - "Manage OS and patches"
      - "More operations work"
  - title: "PaaS and SaaS"
    items:
      - "Less to manage"
      - "Faster to start"
      - "Less flexibility"
```

## Common mistakes

- Choosing IaaS when a PaaS would do, and taking on needless maintenance.
- Building your own version of a tool that a SaaS provides well.
- Ignoring lock-in when a platform has unique features.

## Try it yourself

Deploy the same small app on a VM (IaaS) and on a PaaS and compare the steps.
