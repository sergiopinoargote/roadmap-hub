---
title: "Architettura Android"
summary: 'Le buone app Android separano schermata, logica e dati. Un ViewModel conserva lo stato alla rotazione e un repository nasconde da dove arrivano i dati.'
---

## Strati con un solo compito ciascuno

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
caption: "I dati salgono, gli eventi scendono."
items:
  - label: "UI"
    note: "Mostra lo stato."
    icon: phone
  - label: "ViewModel"
    note: "Tiene lo stato della UI."
    icon: box
  - label: "Repository"
    note: "Fonte unica dei dati."
    icon: gear
  - label: "Rete e database"
    note: "Dati reali."
    icon: database
```

```figure
type: compare
caption: "Tutto nell'Activity o a strati?"
columns:
  - title: "Tutto in un posto"
    items:
      - "Veloce da iniziare"
      - "Si perde alla rotazione"
      - "Difficile da testare"
  - title: "A strati"
    items:
      - "Lo stato sopravvive alla rotazione"
      - "Ogni parte è testabile"
      - "Facile cambiare fonte dei dati"
```

## Errori comuni

- Chiamare la rete dal codice della UI.
- Tenere lo stato nell'Activity, che Android può distruggere e ricreare.
- Passare classi Android come `Context` nel ViewModel.

## Provalo tu stesso

Rifattorizza una schermata così il ViewModel espone uno `StateFlow` e la UI lo disegna soltanto.
