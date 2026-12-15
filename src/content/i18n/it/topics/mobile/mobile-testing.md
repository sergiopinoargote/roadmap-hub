---
title: "Test"
summary: 'Testa la maggior parte della logica con unit test veloci, alcuni flussi di dati con test di integrazione e solo i percorsi chiave con test UI lenti.'
---

## Una piramide di test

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
caption: "Piramide dei test."
items:
  - label: "Unit test"
    note: "Molti, veloci, sul tuo computer."
    icon: code
  - label: "Test di integrazione"
    note: "Alcuni, database e API."
    icon: database
  - label: "Test UI"
    note: "Pochi, schermate reali."
    icon: phone
```

```figure
type: compare
caption: "Veloce o realistico?"
columns:
  - title: "Unit test"
    items:
      - "Girano in millisecondi"
      - "Testano la sola logica"
      - "Perdono problemi di UI e dispositivo"
  - title: "Test UI e su dispositivo"
    items:
      - "Testano l'esperienza reale"
      - "Lenti e instabili"
      - "Usali solo per i flussi principali"
```

## Errori comuni

- Solo test UI, così la suite è lenta e instabile.
- Mettere la logica nel codice delle schermate dove è difficile testarla.
- Non eseguire mai su dispositivi reali e versioni vecchie dell'OS.

## Provalo tu stesso

Scrivi un unit test per un ViewModel e un test UI per il tuo pulsante più importante.
