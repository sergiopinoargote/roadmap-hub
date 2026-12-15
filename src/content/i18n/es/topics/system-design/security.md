---
title: "Seguridad en el diseño"
summary: 'Los sistemas seguros usan varias capas: identidad fuerte, comprobaciones de acceso en el servidor, cifrado, validación de entrada, redes privadas, secretos protegidos y buenos logs.'
---

## Defensa en profundidad

```javascript
Security in system design: layers of defense

1. Identity   AuthN (who are you?) -> passwords hashed with Argon2/bcrypt, MFA, OAuth/OIDC
2. Access     AuthZ (what may you do?) -> check on the SERVER for every request
3. Transport  HTTPS/TLS everywhere, including between internal services
4. Data       encrypt at rest, minimal data, never log secrets, backups encrypted
5. Input      validate and escape everything; parameterized queries (no SQL injection)
6. Network    private subnets, only the load balancer is public, firewall rules, WAF
7. Secrets    in a vault / secrets manager, never in git; rotate keys
8. Limits     rate limiting, quotas, DDoS protection
9. Audit      log who did what; alert on strange activity
10. Updates   patch dependencies, scan for vulnerabilities

// Authorization on every request (Express)
app.delete('/documents/:id', requireAuth, async (req, res) => {
  const doc = await db.documents.find(req.params.id);
  if (!doc) return res.sendStatus(404);
  if (doc.ownerId !== req.user.id) return res.sendStatus(403);   // never trust the client
  await db.documents.delete(doc.id);
  res.sendStatus(204);
});

Principles: least privilege, defense in depth, fail closed, assume breach.
```

```figure
type: layers
caption: "Capas de defensa."
items:
  - label: "Identidad y acceso"
    note: "Quién eres y qué puedes hacer."
    icon: user
  - label: "Cifrado"
    note: "En tránsito y en reposo."
    icon: lock
  - label: "Entrada y red"
    note: "Valida, aísla."
    icon: globe
  - label: "Secretos y actualizaciones"
    note: "Bóveda, parches."
    icon: gear
  - label: "Auditoría"
    note: "Logs y alertas."
    icon: file
```

```figure
type: compare
caption: "Frontera de confianza."
columns:
  - title: "Nunca confíes"
    items:
      - "En nada que venga del cliente"
      - "En precios, roles o ids enviados por usuarios"
      - "En entradas sin validar"
  - title: "Hazlo siempre en el servidor"
    items:
      - "Comprobar propiedad y rol"
      - "Validar y escapar"
      - "Registrar acciones sensibles"
```

## Errores comunes

- Comprobar permisos solo en la interfaz.
- Dejar un servicio interno o una base de datos abierta a internet.
- Secretos subidos a git o escritos en logs.

## Pruébalo tú mismo

Revisa un endpoint y lista quién puede llamarlo, qué puede tocar y dónde se valida la entrada.
