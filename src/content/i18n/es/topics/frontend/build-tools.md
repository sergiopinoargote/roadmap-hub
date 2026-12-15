---
title: "Herramientas de compilación"
summary: 'Las herramientas de construcción convierten el código que escribes en archivos rápidos que los navegadores pueden cargar, y te dan un servidor de desarrollo con actualizaciones instantáneas.'
---

## Por qué las necesitamos

Los proyectos modernos usan muchos archivos, módulos, TypeScript y frameworks. Los navegadores no pueden cargar todo eso directamente. Una **herramienta de construcción** (build tool) lee tu proyecto, junta y reduce los archivos, y le da al navegador algo rápido de cargar.

```figure
type: flow
caption: "De tu código fuente a un sitio listo para publicar."
items:
  - label: Tu código fuente
    note: Muchos archivos, módulos, TypeScript.
    icon: code
  - label: Herramienta de construcción
    note: Vite, webpack, esbuild.
    icon: gear
  - label: Archivos empaquetados
    note: Pocos, pequeños, optimizados.
    icon: box
  - label: El navegador los carga
    note: Rápido.
    icon: browser
```

## Qué hace una herramienta de construcción

- **Empaqueta** muchos módulos en pocos archivos.
- **Minifica** el código quitando espacios y acortando nombres, para que los archivos pesen menos.
- **Transforma** la sintaxis nueva o TypeScript en código que los navegadores entienden.
- **Sirve** tu proyecto en local y recarga la página cuando guardas.

## Empieza un proyecto con Vite

```bash
npm create vite@latest my-app
cd my-app
npm install
npm run dev
```

Abre la dirección que imprime, normalmente `http://localhost:5173`. Edita un archivo y guarda: el navegador se actualiza solo.

## Los dos comandos que usarás

```figure
type: compare
caption: "Desarrollo frente a producción."
columns:
  - title: npm run dev
    items:
      - Servidor local
      - Actualizaciones instantáneas mientras programas
      - No está optimizado en tamaño
  - title: npm run build
    items:
      - Crea una carpeta dist
      - Minificado y empaquetado
      - Lo que subes a un alojamiento
```

```bash
npm run build     # crea la carpeta dist/
npm run preview   # prueba en local el sitio ya construido
```

## ¿Cuál debo elegir?

Vite es la opción amable por defecto para la mayoría de proyectos nuevos. Next.js, Astro y otros frameworks ya incluyen su propio paso de construcción, así que no lo configuras tú.

## Errores comunes

- Subir la carpeta `src` en lugar de la carpeta `dist`.
- Editar archivos dentro de `dist`. Se sobrescriben en cada construcción.
- Olvidar que las variables de entorno deben seguir las reglas de nombres de la herramienta.

## Pruébalo tú mismo

Crea un proyecto con Vite, cambia el texto del título y mira cómo se recarga el navegador. Luego ejecuta `npm run build` y abre la carpeta `dist` para ver el resultado.
