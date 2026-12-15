---
title: "Pruebas"
summary: 'Prueba la mayor parte de la lógica con tests unitarios rápidos, algunos flujos de datos con tests de integración y solo los recorridos clave con tests de UI lentos.'
---

## Una pirámide de pruebas

```kotlin
// The test pyramid for mobile
//   many  UNIT tests          fast, run on your computer (logic, ViewModels)
//   some  INTEGRATION tests   database, network with a fake server
//   few   UI / end-to-end     real screens on a device or emulator (slow)

// 1. Unit test a ViewModel (Kotlin, JUnit + coroutines test)
@Test fun `shows error when network fails`() = runTest {
    val repo = FakeRepo(fail = true)
    val vm = UserViewModel(repo)
    vm.load(1)
    assertEquals(UiState.Error("No connection"), vm.state.value)
}

// 2. UI test (Compose)
@Test fun addButtonAddsItem() {
    composeRule.setContent { TodoScreen() }
    composeRule.onNodeWithText("New task").performTextInput("Buy milk")
    composeRule.onNodeWithText("Add").performClick()
    composeRule.onNodeWithText("Buy milk").assertIsDisplayed()
}

// iOS: XCTest / Swift Testing and XCUITest.  Cross-platform: Jest + Detox / Maestro / Patrol
// Run in CI on every pull request. Test on a few real devices before big releases.
```

```figure
type: layers
caption: "Pirámide de tests."
items:
  - label: "Tests unitarios"
    note: "Muchos, rápidos, en tu computadora."
    icon: code
  - label: "Tests de integración"
    note: "Algunos, base de datos y API."
    icon: database
  - label: "Tests de UI"
    note: "Pocos, pantallas reales."
    icon: phone
```

```figure
type: compare
caption: "¿Rápido o realista?"
columns:
  - title: "Tests unitarios"
    items:
      - "Corren en milisegundos"
      - "Prueban la lógica sola"
      - "Pasan por alto problemas de UI y dispositivo"
  - title: "Tests de UI y dispositivo"
    items:
      - "Prueban la experiencia real"
      - "Lentos e inestables"
      - "Úsalos solo para flujos principales"
```

## Errores comunes

- Solo tests de UI, así la suite es lenta e inestable.
- Poner la lógica en el código de pantalla donde es difícil probarla.
- No ejecutar nunca en dispositivos reales ni en versiones antiguas del SO.

## Pruébalo tú mismo

Escribe un test unitario para un ViewModel y un test de UI para tu botón más importante.
