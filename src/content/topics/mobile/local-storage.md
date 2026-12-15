---
title: 'Local storage'
summary: 'Phones keep data on the device: small settings, structured records, secrets and files. Choose the right store for each.'
resources:
  - type: docs
    title: 'Android data storage'
    url: https://developer.android.com/training/data-storage
  - type: docs
    title: 'SQLite documentation'
    url: https://www.sqlite.org/docs.html
---

## The right drawer for each thing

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
caption: "Where to store what."
items:
  - label: "Key-value"
    note: "Small settings and flags."
    icon: box
  - label: "SQLite (Room, Core Data)"
    note: "Lists and relations."
    icon: database
  - label: "Keystore and Keychain"
    note: "Tokens and secrets."
    icon: lock
  - label: "Files"
    note: "Photos and downloads."
    icon: file
```

```figure
type: compare
caption: "Preferences or database?"
columns:
  - title: "Preferences / UserDefaults"
    items:
      - "A few simple values"
      - "Fast to use"
      - "Poor for big or related data"
  - title: "Database"
    items:
      - "Many records"
      - "Queries and sorting"
      - "Needs a schema and migrations"
```

## Common mistakes

- Putting auth tokens in plain preferences.
- Skipping database migrations, so updates crash or erase data.
- Storing large images inside the database.

## Try it yourself

Create a notes screen that saves notes in a local database and shows them again after the app restarts.
