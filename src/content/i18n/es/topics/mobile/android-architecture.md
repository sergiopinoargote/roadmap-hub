---
title: "Arquitectura de Android"
summary: 'Las buenas apps Android separan la pantalla, la lógica y los datos. Un ViewModel conserva el estado al rotar, y un repositorio oculta de dónde vienen los datos.'
---

## Capas con una sola tarea cada una

```kotlin
// Layers: UI -> ViewModel -> Repository -> data sources (network, database)

// Data source
interface UserApi { @GET("users/{id}") suspend fun get(@Path("id") id: Int): UserDto }

// Repository: the single place that knows where data comes from
class UserRepository(private val api: UserApi, private val dao: UserDao) {
    fun observe(id: Int): Flow<User> = dao.observe(id).map { it.toModel() }
    suspend fun refresh(id: Int) = dao.save(api.get(id).toEntity())
}

// ViewModel: holds UI state, survives screen rotation
class UserViewModel(private val repo: UserRepository) : ViewModel() {
    private val _state = MutableStateFlow<UiState>(UiState.Loading)
    val state: StateFlow<UiState> = _state

    fun load(id: Int) = viewModelScope.launch {
        try { repo.refresh(id); repo.observe(id).collect { _state.value = UiState.Ready(it) } }
        catch (e: IOException) { _state.value = UiState.Error("No connection") }
    }
}

// UI (Compose): shows state, sends events up
@Composable fun UserScreen(vm: UserViewModel = viewModel()) {
    val state by vm.state.collectAsState()
    when (val s = state) { is UiState.Loading -> Spinner(); is UiState.Ready -> Profile(s.user); is UiState.Error -> Retry(s.msg) }
}
```

```figure
type: flow
caption: "Los datos suben, los eventos bajan."
items:
  - label: "UI"
    note: "Muestra el estado."
    icon: phone
  - label: "ViewModel"
    note: "Guarda el estado de la UI."
    icon: box
  - label: "Repositorio"
    note: "Fuente única de datos."
    icon: gear
  - label: "Red y base de datos"
    note: "Datos reales."
    icon: database
```

```figure
type: compare
caption: "¿Todo en la Activity o en capas?"
columns:
  - title: "Todo en un solo lugar"
    items:
      - "Rápido para empezar"
      - "Se pierde al rotar"
      - "Difícil de probar"
  - title: "En capas"
    items:
      - "El estado sobrevive a la rotación"
      - "Cada parte es probable"
      - "Fácil cambiar la fuente de datos"
```

## Errores comunes

- Llamar a la red desde el código de la UI.
- Guardar estado en la Activity, que Android puede destruir y recrear.
- Pasar clases de Android como `Context` al ViewModel.

## Pruébalo tú mismo

Refactoriza una pantalla para que el ViewModel exponga un `StateFlow` y la UI solo lo dibuje.
