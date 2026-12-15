---
title: "Sicurezza dei database"
summary: 'La sicurezza del database significa che solo le persone e le app giuste raggiungono i dati, e ciò che inviano non può fare danni. Più livelli di protezione funzionano meglio.'
---

## Proteggi i dati

```sql
-- 1. Least privilege: the app user can only do what it needs
CREATE ROLE app_user LOGIN PASSWORD 'use-a-secret-manager';
GRANT SELECT, INSERT, UPDATE ON orders, customers TO app_user;
-- no DROP, no ALTER, no access to other tables

-- 2. Never build SQL from user input
-- BAD (JavaScript):
db.query("SELECT * FROM users WHERE email = '" + email + "'");   // SQL injection
-- GOOD: parameters
db.query('SELECT * FROM users WHERE email = $1', [email]);

-- 3. Hash passwords in the app (argon2 or bcrypt), never store plain text
-- 4. Turn on TLS for connections and encrypt backups
-- 5. Keep the database off the public internet (private network only)
```

```figure
type: layers
caption: "Livelli di protezione."
items:
  - label: "Rete"
    note: "Database non pubblico."
    icon: globe
  - label: "Accesso"
    note: "Ruoli con minimo privilegio."
    icon: lock
  - label: "Query"
    note: "Parametri, niente injection."
    icon: code
  - label: "Dati"
    note: "Cifra e fai l'hash."
    icon: database
  - label: "Audit"
    note: "Registra chi ha fatto cosa."
    icon: file
```

```figure
type: flow
caption: "SQL injection."
items:
  - label: "L'utente scrive testo"
    note: "Come ' OR 1=1 --"
    icon: user
  - label: "L'app unisce stringhe"
    note: "Il testo diventa SQL."
    icon: warning
  - label: "Il DB lo esegue"
    note: "I dati escono."
    icon: database
```

## Errori comuni

- Usare l'account amministratore nell'applicazione.
- Concatenare l'input dell'utente nell'SQL.
- Lasciare password predefinite o una porta aperta su internet.

## Provalo tu stesso

Crea un utente di sola lettura, connettiti con esso e conferma che un `INSERT` viene negato.
