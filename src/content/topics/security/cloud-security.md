---
title: 'Cloud security'
summary: 'In the cloud, security is shared: the provider protects the platform, and you protect your accounts, settings and data. Most breaches are misconfigurations.'
resources:
  - type: docs
    title: 'Shared responsibility model'
    url: https://aws.amazon.com/compliance/shared-responsibility-model/
  - type: docs
    title: 'Cloud Security Alliance'
    url: https://cloudsecurityalliance.org/
---

## Your side of the deal

```json
// Typical cloud mistakes, and the fix

// 1. A public storage bucket
//    Fix: block public access at the account level; use signed URLs for sharing.

// 2. An IAM policy that allows everything
{ "Effect": "Allow", "Action": "*", "Resource": "*" }          // BAD
{ "Effect": "Allow", "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::my-app-uploads/*" }                // GOOD: one action, one place

// 3. Long-lived access keys on laptops or in code
//    Fix: use roles and short-lived credentials (SSO).

// 4. Root account used daily
//    Fix: lock it with MFA, use named users or roles instead.

// 5. No logs
//    Fix: turn on audit logging (CloudTrail, Cloud Audit Logs) in every region.
```

```figure
type: layers
caption: "Shared responsibility."
items:
  - label: "Provider"
    note: "Data centers, hardware, hypervisor."
    icon: cloud
  - label: "You"
    note: "Identities, permissions, network rules."
    icon: user
  - label: "You"
    note: "Your data, encryption, application code."
    icon: database
```

```figure
type: flow
caption: "First steps in a new account."
items:
  - label: "MFA on root"
    note: "Then stop using root."
    icon: lock
  - label: "Roles and least privilege"
    note: "No wildcard policies."
    icon: user
  - label: "Audit logs on"
    note: "All regions."
    icon: file
  - label: "Block public storage"
    note: "Account-wide."
    icon: warning
```

## Common mistakes

- Public buckets and open database ports.
- Access keys committed to Git.
- Never reviewing who has which permissions.

## Try it yourself

Use your provider's security checker (Security Hub, Security Command Center or similar) and fix the three most serious findings.
