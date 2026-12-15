---
title: "Modelado de amenazas"
summary: 'El modelado de amenazas es pensar qué puede salir mal antes de construir, para poner defensas donde más importan.'
---

## Cuatro preguntas

¿Qué estamos construyendo? ¿Qué puede salir mal? ¿Qué haremos al respecto? ¿Lo hicimos bien? Hazlas en una reunión corta, con un dibujo.

```text
Threat model for: "Users upload a profile photo"

1. What are we building?   Browser -> API -> storage bucket -> shown to other users
2. What can go wrong? (STRIDE)
   S Spoofing        someone uploads as another user
   T Tampering       file changed after upload
   R Repudiation     no record of who uploaded
   I Info disclosure private photos reachable by URL
   D Denial of svc   100 GB uploads fill the disk
   E Elevation       an uploaded file runs as code
3. What do we do?
   - check the session and the owner on every request
   - limit size and type, re-encode the image, random file names
   - store outside the web root, private bucket with signed URLs
   - log uploads with user id and time
4. Did it work? Test each defense.
```

```figure
type: layers
caption: "STRIDE: tipos de amenazas."
items:
  - label: "Suplantación"
    note: "Hacerse pasar por alguien."
    icon: user
  - label: "Manipulación"
    note: "Cambiar datos."
    icon: warning
  - label: "Repudio"
    note: "Negar una acción."
    icon: file
  - label: "Divulgación de información"
    note: "Fugas."
    icon: lock
  - label: "Denegación de servicio"
    note: "Dejarlo no disponible."
    icon: server
  - label: "Elevación de privilegios"
    note: "Obtener derechos extra."
    icon: gear
```

```figure
type: flow
caption: "El ciclo."
items:
  - label: "Dibuja"
    note: "Flujos de datos y fronteras de confianza."
    icon: box
  - label: "Encuentra amenazas"
    note: "STRIDE por parte."
    icon: warning
  - label: "Elige defensas"
    note: "Reduce los mayores riesgos."
    icon: lock
  - label: "Verifica"
    note: "Prueba y revisa."
    icon: check
```

## Errores comunes

- Hacerlo una vez y no actualizarlo cuando cambia el diseño.
- Listar amenazas sin decidir qué hacer.
- Intentar arreglar todo en vez de priorizar riesgos.

## Pruébalo tú mismo

Dibuja el flujo de inicio de sesión de tu app y encuentra una amenaza por cada letra de STRIDE.
