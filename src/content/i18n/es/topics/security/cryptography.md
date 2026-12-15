---
title: "Fundamentos de criptografía"
summary: 'La criptografía protege secretos y prueba la integridad. La regla de oro: usa librerías y algoritmos probados, nunca inventes los tuyos.'
---

## Cuatro herramientas

```javascript
import { randomBytes, createCipheriv, createDecipheriv, createHash, randomUUID } from 'node:crypto';

// Random values: use the crypto module, never Math.random()
const token = randomBytes(32).toString('hex');
const id = randomUUID();

// Hash: fixed fingerprint of data (one way). Good for integrity, not for passwords
createHash('sha256').update('hello').digest('hex');

// Symmetric encryption: one key for both directions (AES-256-GCM)
const key = randomBytes(32);                    // keep in a secrets manager
const iv  = randomBytes(12);                    // new for every message
const c = createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([c.update('secret data', 'utf8'), c.final()]);
const tag = c.getAuthTag();                     // detects tampering

// Decrypt
const d = createDecipheriv('aes-256-gcm', key, iv);
d.setAuthTag(tag);
const plain = Buffer.concat([d.update(encrypted), d.final()]).toString('utf8');
```

```figure
type: layers
caption: "Para qué sirve cada una."
items:
  - label: "Hash"
    note: "Huella de los datos. De un solo sentido."
    icon: file
  - label: "Cifrado simétrico"
    note: "Una clave. Rápido. Para datos."
    icon: lock
  - label: "Cifrado asimétrico"
    note: "Par de clave pública y privada."
    icon: user
  - label: "Firma"
    note: "Prueba quién lo hizo y que no cambió."
    icon: check
```

```figure
type: compare
caption: "¿Simétrico o asimétrico?"
columns:
  - title: "Simétrico (AES)"
    items:
      - "Misma clave para cerrar y abrir"
      - "Rápido, para datos grandes"
      - "Compartir la clave es lo difícil"
  - title: "Asimétrico (RSA, Ed25519)"
    items:
      - "La clave pública cierra o verifica, la privada abre o firma"
      - "Más lento"
      - "Resuelve compartir claves, se usa en TLS"
```

## Errores comunes

- Inventar tu propio algoritmo o mezclar primitivas a mano.
- Usar `Math.random()` para tokens.
- Poner claves fijas en el código, o reutilizar un IV con la misma clave.

## Pruébalo tú mismo

Cifra y descifra un mensaje con AES-GCM, luego cambia un byte de los datos cifrados y mira cómo falla el descifrado.
