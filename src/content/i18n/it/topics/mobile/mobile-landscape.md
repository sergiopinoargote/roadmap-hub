---
title: "Il panorama mobile"
summary: 'La maggior parte delle app punta a due piattaforme, Android e iOS. Ognuna ha il proprio linguaggio, strumenti, regole di design e store.'
---

## Due mondi

```text
Android vs iOS at a glance

                 Android                         iOS
Language         Kotlin (also Java)              Swift (also Objective-C)
UI toolkit       Jetpack Compose, XML views      SwiftUI, UIKit
IDE              Android Studio (any OS)         Xcode (Mac only)
Store            Google Play                     App Store
Review           Mostly automated, fast          Human review, stricter
Design           Material Design                 Human Interface Guidelines
Devices          Thousands of models/sizes       A small set of iPhones/iPads
Updates          Many old OS versions in use     Most users on recent versions

Choose where to start by asking:
  1. Where are my users? (check market and your own audience)
  2. What do I have? (a Mac is needed for iOS builds)
  3. Do I need both from day one? -> consider cross-platform (next lessons)
```

```figure
type: compare
caption: "Android e iOS."
columns:
  - title: "Android"
    items:
      - "Kotlin e Jetpack Compose"
      - "Android Studio, qualsiasi computer"
      - "Molte dimensioni di dispositivi e versioni di OS"
  - title: "iOS"
    items:
      - "Swift e SwiftUI"
      - "Xcode, serve un Mac"
      - "Meno dispositivi, revisione più severa"
```

```figure
type: flow
caption: "Scegliere da dove partire."
items:
  - label: "Conosci i tuoi utenti"
    note: "Quale piattaforma usano?"
    icon: user
  - label: "Controlla i tuoi strumenti"
    note: "Hai un Mac?"
    icon: gear
  - label: "Scegli nativo o cross-platform"
    note: "Prossime lezioni."
    icon: code
  - label: "Rilascia una prima versione piccola"
    note: "Impara dall'uso reale."
    icon: check
```

## Errori comuni

- Costruire entrambe le piattaforme prima di dimostrare che qualcuno vuole l'app.
- Ignorare le abitudini di design di ogni piattaforma, come la navigazione indietro.
- Dimenticare i tempi di revisione degli store nel calendario.

## Provalo tu stesso

Apri le pagine Play Store e App Store di un'app che ti piace e confronta come la presenta ciascuna piattaforma.
