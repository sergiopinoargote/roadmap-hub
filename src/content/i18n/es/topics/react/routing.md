---
title: "Enrutamiento"
summary: 'El enrutamiento muestra un componente distinto para cada URL, sin recargar la página. React Router es la librería más común para ello.'
---

## Una página, muchas URL

Una app de una sola página se carga una vez. El router vigila la barra de direcciones y cambia el componente mostrado. `Link` cambia la URL sin una recarga completa.

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/users/7">User 7</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function User() {
  const { id } = useParams();
  return <h1>User {id}</h1>;
}
```

```figure
type: flow
caption: "Qué pasa al hacer clic."
items:
  - label: "Clic en un Link"
    note: "La URL cambia, sin recarga."
    icon: user
  - label: "El router compara"
    note: "Encuentra la ruta."
    icon: gear
  - label: "Se muestra el componente"
    note: "Se actualiza el área de la página."
    icon: check
```

```figure
type: compare
caption: "¿Link o a?"
columns:
  - title: "Link"
    items:
      - "Cambia la URL dentro de la app"
      - "Sin recarga de página"
      - "Conserva el estado"
  - title: "a href"
    items:
      - "Carga una página nueva"
      - "Recarga completa"
      - "Úsalo para otros sitios web"
```

Frameworks como Next.js y Remix crean rutas a partir de tu estructura de carpetas, así que escribes menos configuración.

## Errores comunes

- Usar `a href` para enlaces internos, lo que recarga la página.
- Olvidar una ruta comodín para URL desconocidas.
- Alojar sin una regla que envíe cada URL a `index.html`, causando 404 al refrescar.

## Pruébalo tú mismo

Crea tres páginas (Home, About y Product con un id en la URL) y una barra de navegación que enlace a ellas.
