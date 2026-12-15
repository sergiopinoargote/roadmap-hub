---
title: "Almacenamiento local"
summary: 'Los teléfonos guardan datos en el dispositivo: ajustes pequeños, registros estructurados, secretos y archivos. Elige el almacén adecuado para cada uno.'
---

## El cajón correcto para cada cosa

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
caption: "Dónde guardar qué."
items:
  - label: "Clave-valor"
    note: "Ajustes pequeños e indicadores."
    icon: box
  - label: "SQLite (Room, Core Data)"
    note: "Listas y relaciones."
    icon: database
  - label: "Keystore y Keychain"
    note: "Tokens y secretos."
    icon: lock
  - label: "Archivos"
    note: "Fotos y descargas."
    icon: file
```

```figure
type: compare
caption: "¿Preferencias o base de datos?"
columns:
  - title: "Preferencias / UserDefaults"
    items:
      - "Unos pocos valores simples"
      - "Rápido de usar"
      - "Malo para datos grandes o relacionados"
  - title: "Base de datos"
    items:
      - "Muchos registros"
      - "Consultas y orden"
      - "Necesita esquema y migraciones"
```

## Errores comunes

- Poner tokens de autenticación en preferencias sin protección.
- Omitir migraciones de la base de datos, y que las actualizaciones fallen o borren datos.
- Guardar imágenes grandes dentro de la base de datos.

## Pruébalo tú mismo

Crea una pantalla de notas que guarde notas en una base de datos local y las muestre de nuevo al reiniciar la app.
