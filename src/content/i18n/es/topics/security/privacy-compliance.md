---
title: "Privacidad y cumplimiento normativo"
summary: 'Las leyes de privacidad, como el GDPR de la UE, fijan reglas para los datos personales. Construirlas desde el inicio es más fácil que arreglarlo después. Esto es una visión técnica, no asesoría legal.'
---

## Respeta a la persona detrás de los datos

```text
Privacy basics (GDPR in the EU; similar ideas in other laws)

PRINCIPLES
- Lawful basis    You need a valid reason to process personal data (consent, contract...).
- Minimization    Collect only what you need.
- Purpose limit   Use it only for the stated purpose.
- Retention       Delete it when no longer needed.
- Security        Protect it (encryption, access control, logs).
- Transparency    Tell people clearly what you do (privacy policy).

USER RIGHTS (you must be able to do these)
- Access the data   - Correct it   - Delete it   - Export it   - Object / withdraw consent

IN CODE
- Consent banner that really blocks non-essential trackers until accepted
- Endpoint to export a user's data, endpoint to delete an account and its data
- Do not put personal data in logs, URLs or analytics events
- Data processing agreements with vendors; know where data is stored
```

```figure
type: layers
caption: "Principios básicos."
items:
  - label: "Minimizar"
    note: "Recoge solo lo necesario."
    icon: check
  - label: "Finalidad"
    note: "Úsalo para el motivo declarado."
    icon: file
  - label: "Retención"
    note: "Borra a tiempo."
    icon: gear
  - label: "Seguridad"
    note: "Protege lo que guardas."
    icon: lock
  - label: "Transparencia"
    note: "Di lo que haces."
    icon: globe
```

```figure
type: flow
caption: "Una solicitud de borrado."
items:
  - label: "El usuario lo pide"
    note: "Desde ajustes o por email."
    icon: user
  - label: "Verifica su identidad"
    note: "Asegúrate de que es él."
    icon: lock
  - label: "Borra en todas partes"
    note: "BD, backups, proveedores."
    icon: database
  - label: "Confirma"
    note: "Dentro del plazo legal."
    icon: check
```

## Errores comunes

- Recoger datos "por si acaso".
- Un banner de consentimiento que carga rastreadores antes de que el usuario responda.
- Guardar datos para siempre, o no tener forma de borrar a un usuario.

## Pruébalo tú mismo

Lista cada dato personal que guarda tu app y, para cada uno, escribe por qué lo necesitas y cuánto tiempo lo conservas.
