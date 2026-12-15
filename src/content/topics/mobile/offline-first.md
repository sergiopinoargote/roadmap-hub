---
title: 'Offline-first design'
summary: 'Offline-first apps work without a connection. The screen reads from the local database, and a background process syncs with the server when the network returns.'
resources:
  - type: docs
    title: 'Offline-first architecture'
    url: https://developer.android.com/topic/architecture/data-layer/offline-first
  - type: docs
    title: 'Expo documentation'
    url: https://docs.expo.dev/
---

## The network is optional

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
caption: "Sync flow."
items:
  - label: "User acts"
    note: "Works offline."
    icon: user
  - label: "Save locally"
    note: "Mark as pending."
    icon: database
  - label: "Network returns"
    note: "Background sync."
    icon: cloud
  - label: "Mark synced"
    note: "Pull server changes."
    icon: check
```

```figure
type: compare
caption: "Online-only or offline-first?"
columns:
  - title: "Online-only"
    items:
      - "Simple"
      - "Fails in a tunnel"
      - "Spinners everywhere"
  - title: "Offline-first"
    items:
      - "Instant and reliable"
      - "Needs sync and conflict rules"
      - "Better real-world experience"
```

## Common mistakes

- No conflict rule when two devices edit the same item.
- Sync that retries instantly and drains the battery.
- No sign for the user that changes are still pending.

## Try it yourself

Make a notes app that saves in a local database, then turn on airplane mode and add notes.
