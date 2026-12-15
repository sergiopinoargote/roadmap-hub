---
title: "Redes y APIs"
summary: 'Las redes móviles son lentas y poco fiables. Pon timeouts, maneja cada tipo de fallo, pagina, usa caché y muestra siempre estados de carga y error.'
---

## Espera que la red falle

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
caption: "Una petición."
items:
  - label: "Muestra carga"
    note: "Spinner o skeleton."
    icon: gear
  - label: "Envía con timeout"
    note: "Nunca esperes para siempre."
    icon: cloud
  - label: "Éxito"
    note: "Procesa y muestra."
    icon: check
  - label: "Fallo"
    note: "Reintenta o explica."
    icon: warning
```

```figure
type: layers
caption: "Buenos hábitos."
items:
  - label: "Timeouts y reintentos"
    note: "Backoff, solo peticiones seguras."
    icon: gear
  - label: "Paginación"
    note: "Páginas pequeñas."
    icon: database
  - label: "Caché"
    note: "No vuelvas a pedir sin necesidad."
    icon: box
  - label: "Cancelar"
    note: "Para al cerrar la pantalla."
    icon: warning
```

## Errores comunes

- Sin timeout, y la app espera para siempre.
- Bloquear el hilo principal con llamadas de red.
- Mostrar una pantalla en blanco ante un error en vez de un mensaje y un botón de reintento.

## Pruébalo tú mismo

Activa el modo avión a mitad de una petición y asegúrate de que tu app muestre un error claro con botón de reintento.
