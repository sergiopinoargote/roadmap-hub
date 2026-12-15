---
title: 'Shared responsibility'
summary: 'In the cloud, the provider secures the infrastructure and you secure what you build on it: your data, access, configuration and code.'
resources:
  - type: docs
    title: 'Shared responsibility model'
    url: https://aws.amazon.com/compliance/shared-responsibility-model/
  - type: docs
    title: 'Cloud Security Alliance'
    url: https://cloudsecurityalliance.org/
---

## Who protects what

```text
Shared responsibility model: the provider secures THE CLOUD, you secure WHAT YOU PUT IN IT

Provider is responsible for                 You are responsible for
Physical data centers, power, cooling       Your data and who can access it
Hardware, network, hypervisor               Identity and access (IAM, MFA, keys)
Managed service software and its patches    Network rules (security groups, public access)
                                            Guest OS patches (on VMs), your app code
                                            Encryption settings, backups choices, logging

It shifts with the service model
- IaaS (VM):          you patch the OS, firewall, app
- PaaS:               provider patches OS and runtime; you secure code, config, data
- SaaS:               provider runs the app; you manage users, sharing and data

Most cloud breaches are CUSTOMER misconfigurations, not provider hacks:
[ ] A storage bucket made public          [ ] Database open to 0.0.0.0/0
[ ] Access keys in git                    [ ] Admin rights for everyone
[ ] No MFA on the root account            [ ] Logs turned off

# Find public buckets or open ports automatically
Use the provider's config checkers (AWS Config, Security Hub, Defender for Cloud) and scan IaC in CI.
```

```figure
type: compare
caption: "Two halves."
columns:
  - title: "Provider"
    items:
      - "Data centers and hardware"
      - "Network and virtualization"
      - "Managed service software"
  - title: "You"
    items:
      - "Data and access control"
      - "Configuration and network rules"
      - "Your code and OS patches"
```

```figure
type: layers
caption: "It shifts by model."
items:
  - label: "SaaS"
    note: "You manage users and data."
    icon: browser
  - label: "PaaS"
    note: "You manage code and config."
    icon: code
  - label: "IaaS"
    note: "You also manage the OS."
    icon: server
```

## Common mistakes

- Assuming the provider keeps your data private by default.
- A public bucket or open database port.
- No MFA and no audit logs.

## Try it yourself

List five security settings you control in your cloud account and check each one today.
