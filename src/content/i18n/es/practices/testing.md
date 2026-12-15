---
title: Pruebas
summary: Escribe pruebas que detecten errores reales sin frenarte.
---

Las pruebas te permiten cambiar el código sin miedo. El objetivo no es un número de cobertura, sino la confianza de que el comportamiento importante sigue funcionando.

## Prueba el comportamiento, no la implementación

Comprueba qué devuelve una función o qué ve el usuario, no cómo funciona por dentro. Las pruebas atadas a los detalles internos se rompen cada vez que refactorizas, aunque no haya ningún problema.

```js
test('adds tax to the total', () => {
  expect(totalWithTax(100, 0.2)).toBe(120);
});
```

## Combina tres tipos de pruebas

- **Las pruebas unitarias** comprueban piezas pequeñas de lógica con rapidez. Escribe muchas.
- **Las pruebas de integración** comprueban que las partes funcionan juntas, como una ruta y su base de datos. Escribe un buen número.
- **Las pruebas de extremo a extremo** manejan un navegador real en flujos clave como iniciar sesión y pagar. Escribe pocas, porque son lentas.

## Mantén las pruebas rápidas e independientes

Cada prueba debe preparar sus propios datos y no depender de que otra se ejecute antes. Un conjunto de pruebas lento o inestable acaba ignorándose.

## En los errores, escribe primero la prueba que falla

Cuando encuentres un error, escribe una prueba que lo reproduzca, comprueba que falla y luego arregla el código. El error ya no podrá volver en silencio.

## Pon a las pruebas nombres como frases

`rejects a password shorter than 8 characters` te dice qué se rompió sin abrir el archivo.

## No simules todo

Simula lo que no controlas, como los servicios de pago. Si simulas tu propio código, la prueba demuestra sobre todo que funciona el simulacro.

## Ejecuta las pruebas automáticamente

Ejecuta el conjunto en cada pull request. Una prueba que nadie ejecuta no protege nada.
