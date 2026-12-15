---
title: "Carga de datos"
summary: 'Carga datos de un servidor en React con un efecto y muestra siempre los estados de carga y error. Las librerías pueden hacer gran parte por ti.'
---

## Pide y luego muestra

Un componente necesita tres estados para los datos: cargando, error y éxito. La petición va en un efecto, con una bandera para ignorar respuestas que llegan tarde.

```jsx
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;                       // avoid old answers

    async function load() {
      try {
        const res = await fetch('/api/users');
        if (!res.ok) throw new Error('Status ' + res.status);
        const data = await res.json();
        if (!ignore) setUsers(data);
      } catch (e) {
        if (!ignore) setError(e.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => { ignore = true; };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

```figure
type: flow
caption: "Una petición de datos en React."
items:
  - label: "Render"
    note: "Muestra Loading."
    icon: browser
  - label: "Efecto"
    note: "Llama al servidor."
    icon: gear
  - label: "Respuesta"
    note: "Se guarda en el estado."
    icon: database
  - label: "Render otra vez"
    note: "Muestra la lista."
    icon: check
```

```figure
type: compare
caption: "¿A mano o con una librería?"
columns:
  - title: "A mano"
    items:
      - "Bueno para aprender cómo funciona"
      - "Escribes carga, error, caché"
      - "Fácil equivocarse"
  - title: "Librería (React Query, SWR)"
    items:
      - "Caché y reintentos incluidos"
      - "Menos código"
      - "Mejor para apps reales"
```

## Errores comunes

- Olvidar los estados de carga y error.
- Sin limpieza, una petición vieja reemplaza a una más nueva.
- Pedir datos en muchos sitios que podrían compartir una sola petición.

## Pruébalo tú mismo

Pide una lista a una API pública, muestra estados de carga y error, y añade un buscador que vuelva a pedir cuando cambie el texto.
