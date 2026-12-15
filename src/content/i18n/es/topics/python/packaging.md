---
title: "Empaquetado y publicación"
summary: 'Empaquetar convierte tu código en algo que otros pueden instalar con pip. pyproject.toml es el único archivo que lo describe.'
---

## De carpeta a paquete instalable

```toml
# Project layout
my_tool/
├── pyproject.toml
├── README.md
├── src/
│   └── my_tool/
│       ├── __init__.py
│       └── cli.py
└── tests/

# pyproject.toml
[project]
name = "my-tool"
version = "0.1.0"
description = "Does one useful thing"
requires-python = ">=3.10"
dependencies = ["requests>=2.31"]

[project.scripts]
my-tool = "my_tool.cli:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

```figure
type: flow
caption: "Publicar un paquete."
items:
  - label: "pyproject.toml"
    note: "Describe el proyecto."
    icon: file
  - label: "Compilar"
    note: "Crea wheel y sdist."
    icon: gear
  - label: "Subir"
    note: "A PyPI."
    icon: cloud
  - label: "pip install"
    note: "Cualquiera puede usarlo."
    icon: check
```

```figure
type: layers
caption: "Qué va en el archivo."
items:
  - label: "[project]"
    note: "Nombre, versión, dependencias."
    icon: box
  - label: "[project.scripts]"
    note: "Puntos de entrada de línea de comandos."
    icon: terminal
  - label: "[build-system]"
    note: "Qué herramienta lo compila."
    icon: gear
```

Durante el desarrollo, instala tu propio paquete en modo editable con `pip install -e .` para que los cambios se apliquen al instante.

## Errores comunes

- Olvidar `__init__.py` o usar una mala estructura de carpetas.
- Dejar dependencias fuera de `pyproject.toml`.
- Subir secretos sin querer. Revisa los archivos de la compilación.

## Pruébalo tú mismo

Convierte un script pequeño en un paquete con un punto de entrada de línea de comandos e instálalo con `pip install -e .`.
