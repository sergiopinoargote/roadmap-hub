---
title: "Rete e API"
summary: 'Le reti mobili sono lente e inaffidabili. Imposta timeout, gestisci ogni tipo di errore, usa la paginazione, la cache e mostra sempre stati di caricamento ed errore.'
---

## Aspettati che la rete fallisca

```kotlin
// Networking on a phone: slow, unstable, battery-limited. Plan for failure.

// Retrofit + coroutines (Android)
interface Api { @GET("products") suspend fun products(@Query("page") page: Int): List<ProductDto> }

val client = OkHttpClient.Builder()
    .callTimeout(15, TimeUnit.SECONDS)                       // never wait forever
    .addInterceptor { chain -> chain.proceed(chain.request().newBuilder()
        .header("Authorization", "Bearer $token").build()) }
    .build()

suspend fun load(page: Int): Result<List<Product>> = try {
    Result.success(api.products(page).map { it.toModel() })
} catch (e: IOException) { Result.failure(e) }               // offline, timeout
  catch (e: HttpException) { Result.failure(e) }             // 4xx / 5xx

// Swift
let (data, response) = try await URLSession.shared.data(from: url)
guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw ApiError.bad }
let items = try JSONDecoder().decode([Product].self, from: data)

// Rules: timeouts, retry with backoff for GET only, pagination, compress, cache,
// show loading / error / empty states, cancel requests when the screen closes.
```

```figure
type: flow
caption: "Una richiesta."
items:
  - label: "Mostra il caricamento"
    note: "Spinner o skeleton."
    icon: gear
  - label: "Invia con timeout"
    note: "Non aspettare per sempre."
    icon: cloud
  - label: "Successo"
    note: "Elabora e mostra."
    icon: check
  - label: "Errore"
    note: "Riprova o spiega."
    icon: warning
```

```figure
type: layers
caption: "Buone abitudini."
items:
  - label: "Timeout e nuovi tentativi"
    note: "Backoff, solo richieste sicure."
    icon: gear
  - label: "Paginazione"
    note: "Pagine piccole."
    icon: database
  - label: "Cache"
    note: "Non richiedere inutilmente."
    icon: box
  - label: "Annulla"
    note: "Ferma alla chiusura della schermata."
    icon: warning
```

## Errori comuni

- Nessun timeout, così l'app aspetta per sempre.
- Bloccare il thread principale con chiamate di rete.
- Mostrare una schermata vuota in caso di errore invece di un messaggio e un pulsante di riprova.

## Provalo tu stesso

Attiva la modalità aereo a metà di una richiesta e assicurati che l'app mostri un errore chiaro con un pulsante di riprova.
