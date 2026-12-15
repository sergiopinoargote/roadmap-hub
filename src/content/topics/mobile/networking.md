---
title: 'Networking and APIs'
summary: 'Mobile networks are slow and unreliable. Set timeouts, handle every kind of failure, paginate, cache, and always show loading and error states.'
resources:
  - type: docs
    title: 'React Native networking'
    url: https://reactnative.dev/docs/network
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
---

## Expect the network to fail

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
caption: "A request."
items:
  - label: "Show loading"
    note: "Spinner or skeleton."
    icon: gear
  - label: "Send with timeout"
    note: "Never wait forever."
    icon: cloud
  - label: "Success"
    note: "Parse and show."
    icon: check
  - label: "Failure"
    note: "Retry or explain."
    icon: warning
```

```figure
type: layers
caption: "Good habits."
items:
  - label: "Timeouts and retries"
    note: "Backoff, only safe requests."
    icon: gear
  - label: "Pagination"
    note: "Small pages."
    icon: database
  - label: "Caching"
    note: "Do not refetch needlessly."
    icon: box
  - label: "Cancel"
    note: "Stop when the screen closes."
    icon: warning
```

## Common mistakes

- No timeout, so the app waits forever.
- Blocking the main thread with network calls.
- Showing a blank screen on error instead of a message and a retry button.

## Try it yourself

Turn on airplane mode in the middle of a request and make sure your app shows a clear error with a retry button.
