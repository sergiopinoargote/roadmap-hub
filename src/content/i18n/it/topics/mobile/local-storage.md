---
title: "Archiviazione locale"
summary: 'I telefoni conservano dati sul dispositivo: piccole impostazioni, record strutturati, segreti e file. Scegli l''archivio giusto per ciascuno.'
---

## Il cassetto giusto per ogni cosa

```kotlin
// Pick storage by what you keep

// 1. Small settings (theme, onboarding done): key-value
//    Android DataStore / iOS UserDefaults / React Native AsyncStorage
val Context.dataStore by preferencesDataStore("settings")
suspend fun setDark(ctx: Context, on: Boolean) =
    ctx.dataStore.edit { it[booleanPreferencesKey("dark")] = on }

// 2. Structured data (lists, relations, search): SQLite via Room / Core Data / SwiftData
@Entity data class Note(@PrimaryKey val id: Long, val title: String, val updatedAt: Long)
@Dao interface NoteDao {
    @Query("SELECT * FROM Note ORDER BY updatedAt DESC") fun all(): Flow<List<Note>>
    @Upsert suspend fun save(note: Note)
}

// 3. Secrets (tokens, passwords): Keystore (Android) / Keychain (iOS). Never plain preferences.
// 4. Big files (photos, downloads): app files directory, with cleanup of old files.

// Plan migrations: the user's database must survive every app update.
```

```figure
type: layers
caption: "Dove salvare cosa."
items:
  - label: "Chiave-valore"
    note: "Piccole impostazioni e flag."
    icon: box
  - label: "SQLite (Room, Core Data)"
    note: "Liste e relazioni."
    icon: database
  - label: "Keystore e Keychain"
    note: "Token e segreti."
    icon: lock
  - label: "File"
    note: "Foto e download."
    icon: file
```

```figure
type: compare
caption: "Preferenze o database?"
columns:
  - title: "Preferenze / UserDefaults"
    items:
      - "Pochi valori semplici"
      - "Veloci da usare"
      - "Scarse per dati grandi o correlati"
  - title: "Database"
    items:
      - "Molti record"
      - "Query e ordinamento"
      - "Richiede schema e migrazioni"
```

## Errori comuni

- Mettere i token di autenticazione in preferenze non protette.
- Saltare le migrazioni del database, così gli aggiornamenti vanno in crash o cancellano dati.
- Salvare immagini grandi dentro il database.

## Provalo tu stesso

Crea una schermata di note che salva le note in un database locale e le mostra di nuovo dopo il riavvio dell'app.
