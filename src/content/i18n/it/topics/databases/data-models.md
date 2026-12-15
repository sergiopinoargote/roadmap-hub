---
title: "Modelli di dati"
summary: 'Un modello dei dati è il progetto dei tuoi dati: quali cose esistono, cosa salvi di ciascuna e come si relazionano. Disegnalo prima di creare le tabelle.'
---

## Disegna prima di costruire

Parti dalle domande a cui l'app deve rispondere. Elenca le **entità** (cose), i loro **attributi** (dettagli) e le **relazioni** tra loro.

```text
Blog example

ENTITIES                 RELATIONSHIPS
User  (id, name)         User 1 --- N Post       (a user writes many posts)
Post  (id, title, body)  Post N --- N Tag        (needs a post_tags table)
Tag   (id, label)        Post 1 --- N Comment

-- SQL
CREATE TABLE post_tags (
  post_id INTEGER REFERENCES posts(id),
  tag_id  INTEGER REFERENCES tags(id),
  PRIMARY KEY (post_id, tag_id)
);
```

```figure
type: flow
caption: "Passi della modellazione."
items:
  - label: "Elenca le entità"
    note: "Utente, Post, Tag."
    icon: box
  - label: "Aggiungi attributi"
    note: "Nome, titolo."
    icon: file
  - label: "Disegna le relazioni"
    note: "Uno a molti, molti a molti."
    icon: database
  - label: "Crea le tabelle"
    note: "Chiavi e vincoli."
    icon: code
```

```figure
type: layers
caption: "Livelli di un modello."
items:
  - label: "Concettuale"
    note: "Idee, per tutti."
    icon: globe
  - label: "Logico"
    note: "Entità e chiavi."
    icon: box
  - label: "Fisico"
    note: "Tabelle e tipi reali."
    icon: database
```

## Errori comuni

- Aprire l'editor e creare tabelle senza piano.
- Modellare le schermate invece delle cose del mondo reale.
- Ignorare come verranno interrogati i dati.

## Provalo tu stesso

Disegna il modello di una biblioteca: libri, soci e prestiti. Trova la relazione molti a molti.
