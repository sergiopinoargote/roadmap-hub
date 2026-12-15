---
title: "Frameworks de React"
summary: 'React es una librería para construir pantallas. Un framework añade enrutamiento, carga de datos y renderizado en servidor. Elige según lo que necesite tu proyecto.'
---

## ¿Librería o framework?

React solo te da componentes y estado. Las apps reales también necesitan enrutamiento, carga de datos, compilación y a menudo renderizado en servidor. Un **framework** te da esas piezas juntas.

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

```figure
type: compare
caption: "Opciones comunes."
columns:
  - title: "Vite + React"
    items:
      - "Inicio rápido y simple"
      - "Añades tú el enrutamiento y los datos"
      - "Bueno para aprender y apps de una página"
  - title: "Next.js o Remix"
    items:
      - "Enrutamiento y renderizado en servidor incluidos"
      - "Carga de datos integrada"
      - "Bueno para sitios que necesitan SEO"
```

```figure
type: layers
caption: "Qué añade un framework."
items:
  - label: "Enrutamiento"
    note: "Páginas a partir de carpetas."
    icon: globe
  - label: "Renderizado en servidor"
    note: "HTML listo para los buscadores."
    icon: server
  - label: "Carga de datos"
    note: "Pide antes de mostrar la página."
    icon: database
  - label: "Compilación y despliegue"
    note: "Resultado optimizado."
    icon: cloud
```

Empieza con Vite para aprender React en sí. Pasa a un framework cuando necesites SEO, renderizado en servidor o rutas basadas en archivos.

## Errores comunes

- Elegir un framework antes de saber por qué lo necesitas.
- Mezclar código que solo corre en el servidor con código solo del navegador.
- Comparar herramientas por la moda en lugar de por lo que necesita tu proyecto.

## Pruébalo tú mismo

Crea un proyecto React con Vite, ejecútalo y cambia el texto en `App.jsx`. Luego lee la primera página del tutorial de Next.js y lista tres cosas que añade.
