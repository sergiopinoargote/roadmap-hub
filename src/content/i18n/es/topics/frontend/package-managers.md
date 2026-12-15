---
title: "Gestores de paquetes"
summary: 'Un gestor de paquetes como npm descarga y actualiza librerías de código para tu proyecto y registra qué versiones usas.'
---

## No lo escribas todo tú

Otras personas comparten código útil en forma de **paquetes**: ayudas para fechas, librerías de interfaz, herramientas de construcción. Un **gestor de paquetes** los descarga por ti y lleva la cuenta. El más común es **npm**, que viene con Node.js.

```figure
type: flow
caption: "Cómo llega un paquete a tu proyecto."
items:
  - label: Ejecutas npm install
    note: Con el nombre del paquete que quieres.
    icon: terminal
  - label: npm consulta el registro
    note: Una biblioteca gigante en línea.
    icon: cloud
  - label: Se descargan los archivos
    note: En la carpeta node_modules.
    icon: box
  - label: Lo importas
    note: Y lo usas en tu código.
    icon: code
```

## Empieza un proyecto

```bash
npm init -y                 # crea package.json
npm install dayjs           # añade un paquete
```

```js
import dayjs from 'dayjs';

console.log(dayjs().format('YYYY-MM-DD'));
```

## Los archivos importantes

```figure
type: layers
caption: "Lo que npm crea en tu proyecto."
items:
  - label: package.json
    note: El nombre, los scripts y las dependencias.
    icon: file
  - label: package-lock.json
    note: Las versiones exactas instaladas.
    icon: lock
  - label: node_modules
    note: El código descargado. Enorme. Nunca lo subas.
    icon: box
```

`package.json` puede verse así:

```json
{
  "name": "my-app",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

- `dependencies` se necesitan cuando el sitio funciona.
- `devDependencies` son herramientas que solo hacen falta al construir.
- `scripts` son atajos: `npm run dev`.

## Comandos de cada día

```bash
npm install                 # instala todo lo de package.json
npm install lodash          # añade un paquete
npm install -D vitest       # añade una herramienta de desarrollo
npm uninstall lodash        # quita un paquete
npm run build               # ejecuta un script
```

## Errores comunes

- Subir la carpeta `node_modules` a Git. Añádela a `.gitignore`.
- Borrar `package-lock.json` y obtener versiones distintas en otro computador.
- Instalar un paquete que no conoces. Revisa antes su nombre, descargas y origen.

## Pruébalo tú mismo

Crea un proyecto con `npm init -y`, instala `dayjs` e imprime la fecha de hoy en un archivo de Node con `node index.js`.
