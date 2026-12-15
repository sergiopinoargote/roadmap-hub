---
title: "Diseño offline-first"
summary: 'Las apps offline-first funcionan sin conexión. La pantalla lee de la base de datos local y un proceso en segundo plano sincroniza con el servidor cuando vuelve la red.'
---

## La red es opcional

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
caption: "Flujo de sincronización."
items:
  - label: "El usuario actúa"
    note: "Funciona sin conexión."
    icon: user
  - label: "Guarda localmente"
    note: "Marca como pendiente."
    icon: database
  - label: "Vuelve la red"
    note: "Sincronización en segundo plano."
    icon: cloud
  - label: "Marca como sincronizado"
    note: "Trae cambios del servidor."
    icon: check
```

```figure
type: compare
caption: "¿Solo online u offline-first?"
columns:
  - title: "Solo online"
    items:
      - "Simple"
      - "Falla en un túnel"
      - "Spinners por todos lados"
  - title: "Offline-first"
    items:
      - "Instantáneo y fiable"
      - "Necesita sincronización y reglas de conflicto"
      - "Mejor experiencia en el mundo real"
```

## Errores comunes

- Sin regla de conflicto cuando dos dispositivos editan el mismo elemento.
- Sincronización que reintenta al instante y gasta batería.
- Sin señal para el usuario de que los cambios siguen pendientes.

## Pruébalo tú mismo

Crea una app de notas que guarde en una base de datos local, luego activa el modo avión y añade notas.
