---
title: "Cross-site request forgery"
summary: 'CSRF engaña a tu navegador para enviar una petición a un sitio donde tienes la sesión iniciada. El sitio debe comprobar que la petición viene realmente de sus propias páginas.'
---

## El navegador envía las cookies por ti

```html
<!-- Evil page, while you are logged in to bank.example in another tab -->
<form action="https://bank.example/transfer" method="POST" id="f">
  <input name="to" value="attacker"> <input name="amount" value="1000">
</form>
<!-- The browser sends your bank cookie automatically with this request -->

// Defenses (server side)
// 1. SameSite cookies: Lax or Strict stops most cross-site sends
res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' });

// 2. CSRF token: a secret value the attacker's page cannot know
// <input type="hidden" name="_csrf" value="{{ token }}">
if (req.body._csrf !== req.session.csrfToken) return res.status(403).end();

// 3. Never change data with GET. Use POST, PUT, DELETE.
// 4. For APIs using Authorization headers (not cookies) CSRF does not apply.
```

```figure
type: flow
caption: "Un ataque CSRF."
items:
  - label: "Tienes sesión iniciada"
    note: "Cookie del banco en el navegador."
    icon: user
  - label: "Visitas una página maliciosa"
    note: "Formulario oculto."
    icon: warning
  - label: "El navegador envía la petición"
    note: "Con tu cookie."
    icon: browser
  - label: "El banco obedece"
    note: "El dinero se mueve."
    icon: database
```

```figure
type: layers
caption: "Defensas."
items:
  - label: "Cookies SameSite"
    note: "Lax o Strict."
    icon: lock
  - label: "Tokens CSRF"
    note: "Secreto por sesión."
    icon: check
  - label: "Revisar la cabecera Origin"
    note: "Rechazar orígenes ajenos."
    icon: globe
  - label: "Sin cambios de estado en GET"
    note: "Usa POST o PUT."
    icon: gear
```

## Errores comunes

- Usar enlaces GET para acciones como borrar o transferir.
- Compartir un token CSRF fijo para todos.
- Apagar la protección CSRF del framework para "arreglar" un error.

## Pruébalo tú mismo

Encuentra dónde tu framework activa la protección CSRF y envía un formulario sin el token para ver cómo lo rechaza.
