---
title: "Seguridad en la nube"
summary: 'En la nube la seguridad es compartida: el proveedor protege la plataforma y tú proteges tus cuentas, configuraciones y datos. La mayoría de las brechas son errores de configuración.'
---

## Tu parte del trato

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
caption: "Responsabilidad compartida."
items:
  - label: "Proveedor"
    note: "Centros de datos, hardware, hipervisor."
    icon: cloud
  - label: "Tú"
    note: "Identidades, permisos, reglas de red."
    icon: user
  - label: "Tú"
    note: "Tus datos, cifrado, código de la aplicación."
    icon: database
```

```figure
type: flow
caption: "Primeros pasos en una cuenta nueva."
items:
  - label: "MFA en root"
    note: "Y deja de usar root."
    icon: lock
  - label: "Roles y mínimo privilegio"
    note: "Sin políticas comodín."
    icon: user
  - label: "Logs de auditoría activos"
    note: "En todas las regiones."
    icon: file
  - label: "Bloquea el almacenamiento público"
    note: "A nivel de cuenta."
    icon: warning
```

## Errores comunes

- Buckets públicos y puertos de bases de datos abiertos.
- Claves de acceso subidas a Git.
- No revisar nunca quién tiene qué permisos.

## Pruébalo tú mismo

Usa el verificador de seguridad de tu proveedor (Security Hub, Security Command Center o similar) y arregla los tres hallazgos más graves.
