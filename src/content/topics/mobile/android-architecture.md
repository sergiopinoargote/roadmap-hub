---
title: 'Android architecture'
summary: 'Good Android apps separate the screen, the logic and the data. A ViewModel keeps state through rotation, and a repository hides where data comes from.'
resources:
  - type: docs
    title: 'Android architecture guide'
    url: https://developer.android.com/topic/architecture
  - type: docs
    title: 'Android developer courses'
    url: https://developer.android.com/courses
---

## Layers with one job each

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
caption: "Data flows up, events flow down."
items:
  - label: "UI"
    note: "Shows state."
    icon: phone
  - label: "ViewModel"
    note: "Holds UI state."
    icon: box
  - label: "Repository"
    note: "Single source of data."
    icon: gear
  - label: "Network and database"
    note: "Real data."
    icon: database
```

```figure
type: compare
caption: "Everything in the Activity, or layers?"
columns:
  - title: "Everything in one place"
    items:
      - "Fast to start"
      - "Lost on rotation"
      - "Hard to test"
  - title: "Layered"
    items:
      - "State survives rotation"
      - "Each part is testable"
      - "Easy to change data source"
```

## Common mistakes

- Calling the network from the UI code.
- Keeping state in the Activity, which Android can destroy and recreate.
- Passing Android classes such as `Context` into the ViewModel.

## Try it yourself

Refactor a screen so the ViewModel exposes a `StateFlow`, and the UI only draws it.
