---
title: Revisión de código
summary: Da y recibe revisiones que mejoran el código y mantienen buena relación en el equipo.
---

La revisión de código detecta errores, difunde conocimiento y mantiene la coherencia del código. Funciona mejor cuando es rápida, concreta y amable.

## Como autor

- Mantén el cambio pequeño y centrado. Quien revisa pierde la concentración tras unos cientos de líneas.
- Explica el porqué en la descripción, enlaza la incidencia y di cómo lo probaste.
- Revisa primero tu propio diff y quita el ruido.
- Toma los comentarios como opiniones sobre el código, no sobre ti.

## Como revisor

Empieza entendiendo qué se supone que hace el cambio. Después mira, en este orden:

1. **Corrección.** ¿Funciona, incluidos los casos límite y los fallos?
2. **Diseño.** ¿Encaja con el sistema y evita complejidad innecesaria?
3. **Seguridad.** ¿Hay riesgos de seguridad, de rendimiento o de datos?
4. **Pruebas.** ¿Cubren el nuevo comportamiento?
5. **Legibilidad.** ¿Podría entenderlo la siguiente persona?

Deja las discusiones de estilo a un formateador y un linter, para que las personas dediquen el tiempo a lo que importa.

## Escribe comentarios útiles

Di lo que ves, por qué importa y qué propones. Haz preguntas en lugar de dar órdenes.

```text
Bien: This loop queries the database once per item. Could we fetch them
      in one query? With 1,000 users this will get slow.
Mal:  This is wrong.
```

Marca las preferencias menores como opcionales, por ejemplo con "nit:", para que el autor sepa qué debe cambiar.

## Sé rápido

Responde en una jornada laboral. Un pull request que espera días bloquea al autor y se queda anticuado.

## Aprueba cuando es suficientemente bueno

El código no necesita ser perfecto. Si mejora la base de código y no tiene problemas graves, apruébalo y sigue adelante.
