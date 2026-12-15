---
title: "pip y paquetes"
summary: 'pip descarga e instala paquetes de Python desde PyPI. Fija las versiones para que tu proyecto se instale igual siempre.'
---

## El instalador de paquetes de Python

```bash
pip install requests                 # latest version
pip install "requests>=2.31,<3"      # allowed range
pip install -r requirements.txt      # everything in a file
pip list                             # what is installed
pip show requests                    # details of one package
pip install --upgrade requests
pip uninstall requests

# requirements.txt
requests==2.32.3
rich>=13

# Always run pip through the same Python you use
python -m pip install requests
```

```figure
type: flow
caption: "Qué hace pip."
items:
  - label: "pip install x"
    note: "Pides un paquete."
    icon: terminal
  - label: "PyPI"
    note: "Índice público de paquetes."
    icon: cloud
  - label: "Descarga"
    note: "Con sus dependencias."
    icon: gear
  - label: "Instalado"
    note: "En el venv activo."
    icon: check
```

```figure
type: compare
caption: "¿Versiones fijas o abiertas?"
columns:
  - title: "==2.32.3"
    items:
      - "Versión exacta"
      - "Mismo resultado para todos"
      - "Lo mejor para apps"
  - title: ">=2.31"
    items:
      - "Cualquier versión más nueva"
      - "Recibe arreglos, arriesga sorpresas"
      - "Común en librerías"
```

## Errores comunes

- Ejecutar `pip` fuera de un venv y cambiar el Python del sistema.
- Instalar un paquete cuyo nombre recuerdas a medias. El typo-squatting existe: revisa el nombre.
- No actualizar nunca y mantener problemas de seguridad conocidos.

## Pruébalo tú mismo

Dentro de un venv, instala `rich`, imprime una tabla de colores con ella y regístrala en `requirements.txt`.
