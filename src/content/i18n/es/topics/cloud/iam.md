---
title: "Gestión de identidades y accesos"
summary: 'IAM controla quién puede hacer qué en qué recurso. Da a cada persona y servicio solo los permisos que necesita, usa roles en vez de claves de larga duración y activa MFA.'
---

## Mínimo privilegio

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
caption: "Una decisión de acceso."
items:
  - label: "Principal"
    note: "Usuario o rol."
    icon: user
  - label: "Acción sobre un recurso"
    note: "Leer un bucket."
    icon: cloud
  - label: "Comprobación de política"
    note: "Permitir o denegar."
    icon: lock
  - label: "Resultado"
    note: "Concedido o rechazado."
    icon: check
```

```figure
type: layers
caption: "Buenos hábitos."
items:
  - label: "MFA y SSO"
    note: "Protegen a las personas."
    icon: lock
  - label: "Roles para apps"
    note: "Credenciales temporales."
    icon: gear
  - label: "Mínimo privilegio"
    note: "Solo lo necesario."
    icon: check
  - label: "Logs de auditoría"
    note: "Ver quién hizo qué."
    icon: file
```

## Errores comunes

- Usar la cuenta raíz o permisos de administrador para todo.
- Claves de acceso escritas en el código o subidas a git.
- Permisos comodín como todas las acciones sobre todos los recursos.

## Pruébalo tú mismo

Escribe una política que permita a una app leer un solo bucket de almacenamiento y asígnala a un rol.
