---
title: "Progettazione offline-first"
summary: 'Le app offline-first funzionano senza connessione. La schermata legge dal database locale e un processo in background sincronizza con il server quando torna la rete.'
---

## La rete è opzionale

```kotlin
// Offline-first: the local database is the source of truth for the UI.
// The network only syncs it.

class NoteRepository(private val dao: NoteDao, private val api: NoteApi) {
    val notes: Flow<List<Note>> = dao.all()                       // UI always reads local data

    suspend fun add(text: String) {
        val note = Note(id = UUID.randomUUID().toString(), text = text, synced = false)
        dao.save(note)                                            // works with no network
        scheduleSync()                                            // WorkManager: runs when online
    }

    suspend fun sync() {
        dao.unsynced().forEach { n -> api.push(n); dao.save(n.copy(synced = true)) }
        dao.saveAll(api.changesSince(lastSyncTime()))             // pull server changes
    }
}

// Decide in advance
//  - IDs created on the device (UUID) so new items need no server round trip
//  - Conflict rule: last write wins, or merge fields, or ask the user
//  - Show sync status (offline banner, pending icon)
//  - Retry in the background with backoff
```

```figure
type: flow
caption: "Flusso di sincronizzazione."
items:
  - label: "L'utente agisce"
    note: "Funziona offline."
    icon: user
  - label: "Salva in locale"
    note: "Segna come in sospeso."
    icon: database
  - label: "Torna la rete"
    note: "Sincronizzazione in background."
    icon: cloud
  - label: "Segna come sincronizzato"
    note: "Scarica le modifiche del server."
    icon: check
```

```figure
type: compare
caption: "Solo online o offline-first?"
columns:
  - title: "Solo online"
    items:
      - "Semplice"
      - "Fallisce in una galleria"
      - "Spinner ovunque"
  - title: "Offline-first"
    items:
      - "Istantaneo e affidabile"
      - "Richiede sincronizzazione e regole sui conflitti"
      - "Migliore esperienza nel mondo reale"
```

## Errori comuni

- Nessuna regola sui conflitti quando due dispositivi modificano lo stesso elemento.
- Sincronizzazione che riprova subito e scarica la batteria.
- Nessun segnale per l'utente che le modifiche sono ancora in sospeso.

## Provalo tu stesso

Crea un'app di note che salva in un database locale, poi attiva la modalità aereo e aggiungi note.
