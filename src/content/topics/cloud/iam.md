---
title: 'Identity and access management'
summary: 'IAM controls who can do what on which resource. Give each person and service only the permissions it needs, use roles instead of long-lived keys, and turn on MFA.'
resources:
  - type: docs
    title: 'AWS IAM user guide'
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
  - type: docs
    title: 'Azure training'
    url: https://learn.microsoft.com/en-us/training/azure/
---

## Least privilege

```json
IAM (Identity and Access Management): who can do what on which resource

Pieces
- Principal: a user, a group, or a ROLE (an identity that code or services assume)
- Policy: JSON rules (allow / deny, actions, resources)
- Least privilege: grant only what is needed, nothing more

// Policy: read objects in ONE bucket, nothing else
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::myshop-assets/*"
  }]
}

Good habits
1. Do not use the root account for daily work; protect it with MFA and lock it away
2. People: single sign-on + MFA. Groups for permissions, not per-person grants
3. Apps: use ROLES (temporary credentials), never long-lived access keys in code
4. Start with no access, add permissions as needed; review unused ones
5. Separate accounts for prod and dev
6. Turn on audit logs (CloudTrail) and alert on suspicious actions

# Leaked key? Disable it at once, rotate, check the audit log.
Explicit Deny always wins over Allow.
```

```figure
type: flow
caption: "An access decision."
items:
  - label: "Principal"
    note: "User or role."
    icon: user
  - label: "Action on resource"
    note: "Read a bucket."
    icon: cloud
  - label: "Policy check"
    note: "Allow or deny."
    icon: lock
  - label: "Result"
    note: "Granted or refused."
    icon: check
```

```figure
type: layers
caption: "Good habits."
items:
  - label: "MFA and SSO"
    note: "Protect people."
    icon: lock
  - label: "Roles for apps"
    note: "Temporary credentials."
    icon: gear
  - label: "Least privilege"
    note: "Only what is needed."
    icon: check
  - label: "Audit logs"
    note: "See who did what."
    icon: file
```

## Common mistakes

- Using the root account or admin rights for everything.
- Access keys written in code or committed to git.
- Wildcard permissions such as all actions on all resources.

## Try it yourself

Write a policy that lets an app read one storage bucket only, and attach it to a role.
