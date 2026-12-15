---
title: "Git y control de versiones"
summary: 'Git guarda instantáneas de tu proyecto para que puedas volver atrás, probar ideas con seguridad y trabajar con otras personas.'
---

## Un botón de guardar para todo tu proyecto

Git recuerda cada versión de tus archivos. Si rompes algo, puedes volver atrás. Si quieres probar una idea, puedes hacerlo en una línea de trabajo separada y quedarte con ella solo si funciona.

```figure
type: flow
caption: "El ciclo diario de Git."
items:
  - label: Edita archivos
    note: Trabaja como siempre.
    icon: code
  - label: git add
    note: Elige qué guardar.
    icon: box
  - label: git commit
    note: Guarda una instantánea con un mensaje.
    icon: check
  - label: git push
    note: Envíala a GitHub.
    icon: cloud
```

## Empieza un proyecto

```bash
git init                  # convierte esta carpeta en un proyecto Git
git status                # ¿qué ha cambiado?
git add index.html        # elige un archivo (o "git add ." para todos)
git commit -m "Añade la página de inicio"
```

Un **commit** es una instantánea con un mensaje corto. Escribe mensajes que digan qué cambió, como `Añade formulario de contacto`.

## Mira tu historial

```bash
git log --oneline
```

```text
a1b2c3d Añade formulario de contacto
9f8e7d6 Añade la página de inicio
```

## Ramas: prueba ideas con seguridad

```figure
type: layers
caption: "Una rama es una línea de trabajo separada."
items:
  - label: main
    note: La versión estable.
    icon: check
  - label: rama de la función
    note: Aquí vive tu experimento.
    icon: gear
  - label: merge
    note: Tráelo de vuelta cuando funcione.
    icon: box
```

```bash
git switch -c new-menu    # crea y pasa a una rama nueva
# ... edita y haz commits ...
git switch main           # vuelve a main
git merge new-menu        # trae el trabajo
```

## Trabaja con GitHub

```bash
git remote add origin https://github.com/you/my-project.git
git push -u origin main   # primer envío
git pull                  # trae los cambios de otras personas
```

GitHub guarda una copia de tu proyecto en línea. Es tu copia de seguridad y el lugar para compartir el trabajo.

## Deshacer cosas

```bash
git restore index.html    # descarta los cambios que no has confirmado
git revert a1b2c3d        # crea un commit nuevo que deshace uno antiguo
```

## Errores comunes

- Hacer commits enormes con cambios sin relación. Haz commits pequeños y frecuentes.
- Subir secretos como contraseñas o claves de API. Usa un archivo `.gitignore` para archivos como `.env`.
- Olvidar hacer `git pull` antes de empezar a trabajar.

## Pruébalo tú mismo

Crea una carpeta, ejecuta `git init`, añade un archivo, haz commit, cambia el archivo, haz commit otra vez y lee `git log --oneline`.
