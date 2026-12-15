---
title: "npm y herramientas"
summary: 'npm instala librerías hechas por otras personas y ejecuta los scripts de tu proyecto. package.json es el archivo que lo describe todo.'
---

## Una tienda de código ya hecho

npm es el gestor de paquetes de Node. Puedes añadir una librería con un comando en vez de escribirlo todo tú.

```bash
npm init -y              # create package.json
npm install dayjs        # add a library
npm install -D vitest    # add a tool for development only
npm run dev              # run a script from package.json
npm test                 # shortcut for the test script
```

```figure
type: flow
caption: "Qué hace `npm install`."
items:
  - label: "package.json"
    note: "Lista lo que necesitas."
    icon: file
  - label: "npm install"
    note: "Lo descarga."
    icon: cloud
  - label: "node_modules"
    note: "Guarda las librerías."
    icon: box
```

## package.json

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node index.js",
    "test": "vitest run"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vitest": "^2.0.0"
  }
}
```

```figure
type: compare
caption: "Dos tipos de dependencia."
columns:
  - title: "dependencies"
    items:
      - "Necesarias cuando la app corre"
      - "npm install nombre"
      - "Ejemplo: dayjs"
  - title: "devDependencies"
    items:
      - "Necesarias solo al construir"
      - "npm install -D nombre"
      - "Ejemplo: vitest"
```

El `^` antes de una versión significa "esta versión o una más nueva compatible". El archivo lock guarda las versiones exactas instaladas.

## Errores comunes

- Subir `node_modules` a Git. Añádelo a `.gitignore`.
- Borrar el archivo lock. Mantiene a todos en las mismas versiones.
- Instalar paquetes que no conoces. Compruébalos antes.

## Pruébalo tú mismo

Crea una carpeta nueva, ejecuta `npm init -y`, instala `dayjs` e imprime la fecha de hoy formateada con ella.
