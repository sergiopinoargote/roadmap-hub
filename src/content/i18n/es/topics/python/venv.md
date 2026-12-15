---
title: "Entornos virtuales"
summary: 'Un entorno virtual es una carpeta privada de paquetes para un proyecto, así los proyectos nunca chocan entre sí.'
---

## Un proyecto, una caja de herramientas

El proyecto A necesita `requests 2.28` y el B necesita `2.32`. Instalar ambos de forma global rompe uno. Un **venv** da a cada proyecto su propia copia.

```bash
python3 -m venv .venv              # create an isolated environment
source .venv/bin/activate          # Windows: .venv\Scripts\activate
which python                       # now points inside .venv

pip install requests
pip freeze > requirements.txt      # record exact versions
deactivate                         # leave the environment

# Later, on another computer:
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

```figure
type: flow
caption: "Usar un venv."
items:
  - label: "Crear"
    note: "python3 -m venv .venv"
    icon: terminal
  - label: "Activar"
    note: "Tu shell ahora lo usa."
    icon: gear
  - label: "Instalar"
    note: "Los paquetes van dentro."
    icon: cloud
  - label: "Congelar"
    note: "Guarda la lista."
    icon: file
```

```figure
type: compare
caption: "¿Global o venv?"
columns:
  - title: "Instalación global"
    items:
      - "Un conjunto compartido"
      - "Las versiones chocan"
      - "Python del sistema desordenado"
  - title: "Un venv por proyecto"
    items:
      - "Conjuntos aislados"
      - "Reproducible"
      - "El sistema queda limpio"
```

## Errores comunes

- Instalar paquetes sin activar el venv.
- Subir `.venv` a Git. Añádelo a `.gitignore`.
- Olvidar actualizar `requirements.txt`.

## Pruébalo tú mismo

Crea un venv, instala `requests`, escribe un script que lo use y congela los requisitos.
