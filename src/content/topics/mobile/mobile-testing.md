---
title: 'Testing'
summary: 'Test most logic with fast unit tests, some data flows with integration tests, and only key user journeys with slow UI tests.'
resources:
  - type: docs
    title: 'Android testing'
    url: https://developer.android.com/training/testing
  - type: docs
    title: 'XCTest'
    url: https://developer.apple.com/documentation/xctest
---

## A pyramid of tests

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
caption: "Test pyramid."
items:
  - label: "Unit tests"
    note: "Many, fast, on your computer."
    icon: code
  - label: "Integration tests"
    note: "Some, database and API."
    icon: database
  - label: "UI tests"
    note: "Few, real screens."
    icon: phone
```

```figure
type: compare
caption: "Fast or realistic?"
columns:
  - title: "Unit tests"
    items:
      - "Run in milliseconds"
      - "Test logic alone"
      - "Miss UI and device problems"
  - title: "UI and device tests"
    items:
      - "Test the real experience"
      - "Slow and flaky"
      - "Use for main flows only"
```

## Common mistakes

- Only UI tests, so the suite is slow and flaky.
- Putting logic in the screen code where it is hard to test.
- Never running on real devices and old OS versions.

## Try it yourself

Write one unit test for a ViewModel and one UI test for your most important button.
