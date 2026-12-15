---
title: "Gestión de secretos"
summary: 'Los secretos son claves y contraseñas que abren sistemas. Mantenlos fuera del código, entrégalos a la app en tiempo de ejecución y rótalos.'
---

## Nunca en el repositorio

```bash
# Rules for secrets (API keys, DB passwords, tokens)

# 1. Never in Git. Ignore the file and check history
echo ".env" >> .gitignore
git log -p -S"sk_live_" --all              # was one ever committed?

# 2. Local development: .env file, plus a safe example committed
#    .env.example:  DATABASE_URL=postgres://user:pass@localhost/dev
#    code reads:    process.env.DATABASE_URL

# 3. Production: a secrets manager, not files in the repo
#    AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault, Doppler...

# 4. Scan automatically before commits and in CI
gitleaks detect --source .
# pre-commit hook or GitHub secret scanning

# 5. If one leaks: REVOKE and rotate it at once. Deleting the commit is not enough.
```

```figure
type: flow
caption: "Dónde vive un secreto."
items:
  - label: "Gestor de secretos"
    note: "Guardado y cifrado."
    icon: lock
  - label: "Inyectado al arrancar"
    note: "Variable de entorno."
    icon: gear
  - label: "La app lo usa"
    note: "Solo en memoria."
    icon: server
  - label: "Se rota a menudo"
    note: "Los valores viejos dejan de funcionar."
    icon: check
```

```figure
type: compare
caption: "Lugares seguros e inseguros."
columns:
  - title: "Inseguros"
    items:
      - "Código fuente e historial de Git"
      - "Mensajes de chat y tickets"
      - "Bundles del frontend"
  - title: "Más seguros"
    items:
      - "Gestor de secretos"
      - "Variables de entorno puestas por la plataforma"
      - "Tokens de vida corta"
```

Todo lo que llega al navegador es público. Nunca pongas una clave secreta en código de frontend.

## Errores comunes

- Subir `.env` y luego borrarlo. Sigue en el historial.
- Una clave compartida para todos los entornos.
- No rotar tras la salida de un compañero.

## Pruébalo tú mismo

Ejecuta `gitleaks` en uno de tus repositorios y mira si encuentra algo.
