---
title: "OWASP Top Ten"
summary: 'El OWASP Top 10 es una lista respetada de los riesgos más comunes y graves de las aplicaciones web. Es el mejor mapa para empezar a aprender seguridad.'
---

## Los sospechosos habituales

```text
OWASP Top 10 (web), in plain words

1. Broken access control   You can open other people's data by changing an ID.
2. Cryptographic failures  Weak or missing encryption, passwords stored badly.
3. Injection               User text becomes SQL or commands.
4. Insecure design         The idea itself is unsafe.
5. Security misconfig      Default passwords, debug mode on, open buckets.
6. Vulnerable components   Old libraries with known holes.
7. Authentication failures Weak login, no rate limit, bad sessions.
8. Integrity failures      Unsigned updates, unsafe deserialization.
9. Logging failures        You cannot see the attack happening.
10. SSRF                   The server is tricked into calling internal URLs.
```

```figure
type: layers
caption: "Grupos de problemas."
items:
  - label: "Acceso e identidad"
    note: "Control de acceso roto, autenticación."
    icon: lock
  - label: "Datos y código"
    note: "Inyección, criptografía, integridad."
    icon: code
  - label: "Configuración y piezas"
    note: "Mala configuración, librerías viejas."
    icon: gear
  - label: "Diseño y visibilidad"
    note: "Diseño inseguro, sin registros."
    icon: warning
```

```figure
type: flow
caption: "Cómo usar la lista."
items:
  - label: "Lee cada punto"
    note: "Entiende la idea."
    icon: file
  - label: "Búscalo en tu app"
    note: "Revisa tu código."
    icon: code
  - label: "Arregla y prueba"
    note: "Añade una defensa."
    icon: gear
  - label: "Repite"
    note: "En cada versión."
    icon: check
```

La lista se actualiza cada pocos años. Consulta owasp.org para la versión actual y las guías completas.

## Errores comunes

- Tratar la lista como un checklist completo. Es un punto de partida.
- Arreglar solo el primer punto e ignorar el resto.
- Leerla una vez y no volver a mirarla.

## Pruébalo tú mismo

Toma tu propio proyecto y escribe un ejemplo de dónde podría ocurrir cada uno de los cinco primeros riesgos.
