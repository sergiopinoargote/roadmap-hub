---
title: 'Routing'
summary: 'Routing shows a different component for each URL, without reloading the page. React Router is the most common library for it.'
resources:
  - type: docs
    title: 'React Router'
    url: https://reactrouter.com/
  - type: docs
    title: 'Start a new React project'
    url: https://react.dev/learn/start-a-new-react-project
---

## One page, many URLs

A single-page app loads once. The router watches the address bar and swaps the component to show. `Link` changes the URL without a full reload.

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
caption: "What happens on a click."
items:
  - label: "Click a Link"
    note: "URL changes, no reload."
    icon: user
  - label: "Router matches"
    note: "Finds the route."
    icon: gear
  - label: "Component shows"
    note: "The page area updates."
    icon: check
```

```figure
type: compare
caption: "Link or a?"
columns:
  - title: "Link"
    items:
      - "Changes URL in the app"
      - "No page reload"
      - "Keeps state"
  - title: "a href"
    items:
      - "Loads a new page"
      - "Full reload"
      - "Use for other websites"
```

Frameworks such as Next.js and Remix build routes from your folder structure, so you write less setup code.

## Common mistakes

- Using `a href` for internal links, which reloads the page.
- Forgetting a catch-all route for unknown URLs.
- Hosting without a rule that sends every URL to `index.html`, causing 404 on refresh.

## Try it yourself

Create three pages (Home, About and Product with an id in the URL) and a navigation bar that links to them.
