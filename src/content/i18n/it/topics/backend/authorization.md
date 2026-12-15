---
title: "Autorizzazione"
summary: 'L''autorizzazione risponde: cosa ti è permesso fare? Viene eseguita dopo l''autenticazione, a ogni richiesta.'
---

## Chi può fare cosa

Sapere chi è l'utente non significa che possa fare tutto. Controlla i permessi sul **server**, per ogni azione e ogni risorsa.

```js
const permissions = {
  admin:  ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
};

function can(user, action) {
  return permissions[user.role]?.includes(action) ?? false;
}

// Check the role AND the ownership
app.delete('/posts/:id', requireAuth, async (req, res) => {
  const post = await getPost(req.params.id);
  if (!post) return res.status(404).end();

  const isOwner = post.authorId === req.user.id;
  if (!isOwner && !can(req.user, 'delete')) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  await removePost(post.id);
  res.status(204).end();
});
```

```figure
type: flow
caption: "Due controlli separati."
items:
  - label: "Autenticazione"
    note: "Chi sei?"
    icon: user
  - label: "Autorizzazione"
    note: "Puoi farlo?"
    icon: lock
  - label: "Azione"
    note: "Permessa, o 403."
    icon: check
```

```figure
type: compare
caption: "Basata sul ruolo o sulla proprietà?"
columns:
  - title: "Basata sul ruolo"
    items:
      - "admin, editor, viewer"
      - "Semplice da gestire"
      - "Buona per le funzioni"
  - title: "Basata sulla proprietà"
    items:
      - "Solo l'autore può modificare"
      - "Controlla la risorsa"
      - "Necessaria per i dati degli utenti"
```

## Errori comuni

- Nascondere un pulsante nell'interfaccia e chiamarla sicurezza. Anche l'API deve controllare.
- Fidarsi di un `id` o `role` inviato dal client.
- Dimenticare il controllo di proprietà, così gli utenti leggono i dati altrui.

## Provalo tu stesso

Per un'API di note, scrivi la regola su chi può leggere, modificare ed eliminare una nota. Poi verifica che l'utente B non possa toccare la nota dell'utente A.
