---
title: "Seguridad de las dependencias"
summary: 'Gran parte de tu app es código de otras personas. Mantén pocas dependencias, actualizadas y escaneadas, porque una librería vieja puede ser la puerta de entrada.'
---

## Envías lo que instalas

```bash
# Find known vulnerabilities in your dependencies
npm audit                      # Node
npm audit fix                  # apply safe updates
pip-audit                      # Python
osv-scanner -r .               # many ecosystems (Google OSV)

# Lock exact versions and commit the lock file
#   package-lock.json, pnpm-lock.yaml, poetry.lock
npm ci                         # install exactly what the lock says (use in CI)

# Automate updates: .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly }

# Before adding a package: is it maintained? how many users? a typo-squat?
npm view some-package time.modified maintainers
```

```figure
type: flow
caption: "Hábito sano de dependencias."
items:
  - label: "Añade con cuidado"
    note: "¿Está mantenida?"
    icon: check
  - label: "Fija versiones"
    note: "Sube el lock file."
    icon: file
  - label: "Escanea"
    note: "audit en CI."
    icon: terminal
  - label: "Actualiza a menudo"
    note: "Mejoras pequeñas y regulares."
    icon: gear
```

```figure
type: layers
caption: "Riesgos de la cadena de suministro."
items:
  - label: "CVE conocidos"
    note: "Librerías viejas con fallos públicos."
    icon: warning
  - label: "Typo-squatting"
    note: "Un paquete falso con nombre casi idéntico."
    icon: file
  - label: "Mantenedor secuestrado"
    note: "Un buen paquete se vuelve malo."
    icon: user
  - label: "Scripts de instalación"
    note: "Código que se ejecuta al instalar."
    icon: terminal
```

## Errores comunes

- No actualizar nunca porque "funciona".
- Añadir un paquete para tres líneas de código.
- Ignorar las advertencias de audit para siempre en vez de revisarlas.

## Pruébalo tú mismo

Ejecuta el comando audit de tu ecosistema en un proyecto y arregla o anota cada hallazgo.
