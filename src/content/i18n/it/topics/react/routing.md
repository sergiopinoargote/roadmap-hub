---
title: "Routing"
summary: 'Il routing mostra un componente diverso per ogni URL, senza ricaricare la pagina. React Router è la libreria più comune per questo.'
---

## Una pagina, molti URL

Un'app a pagina singola si carica una volta. Il router osserva la barra degli indirizzi e cambia il componente mostrato. `Link` cambia l'URL senza un ricaricamento completo.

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
caption: "Cosa succede a un clic."
items:
  - label: "Clic su un Link"
    note: "L'URL cambia, senza ricaricamento."
    icon: user
  - label: "Il router confronta"
    note: "Trova la rotta."
    icon: gear
  - label: "Appare il componente"
    note: "L'area della pagina si aggiorna."
    icon: check
```

```figure
type: compare
caption: "Link o a?"
columns:
  - title: "Link"
    items:
      - "Cambia l'URL dentro l'app"
      - "Nessun ricaricamento"
      - "Mantiene lo stato"
  - title: "a href"
    items:
      - "Carica una nuova pagina"
      - "Ricaricamento completo"
      - "Usalo per altri siti"
```

Framework come Next.js e Remix creano le rotte dalla struttura delle cartelle, così scrivi meno configurazione.

## Errori comuni

- Usare `a href` per i link interni, il che ricarica la pagina.
- Dimenticare una rotta jolly per gli URL sconosciuti.
- Ospitare senza una regola che invii ogni URL a `index.html`, causando 404 al refresh.

## Provalo tu stesso

Crea tre pagine (Home, About e Product con un id nell'URL) e una barra di navigazione che le colleghi.
