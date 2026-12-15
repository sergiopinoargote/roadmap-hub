---
title: "Almacenamiento de objetos"
summary: 'El almacenamiento de objetos guarda archivos como objetos en buckets. Es barato, muy duradero y escala sin límite, ideal para imágenes, videos, backups y logs.'
---

## Archivos en la nube

```bash
Object storage (S3, Cloud Storage, Azure Blob): store files as objects in buckets

Object = data + metadata + a key (name).   Flat namespace, "folders" are just key prefixes.
Almost unlimited size, very durable (11 nines), cheap, accessed over HTTP.
Not a disk: you cannot edit part of a file or run a database on it.

Use for: images, video, backups, logs, static websites, data lakes, build artifacts

# AWS CLI
aws s3 mb s3://myshop-assets-prod
aws s3 cp logo.png s3://myshop-assets-prod/images/logo.png
aws s3 ls s3://myshop-assets-prod/images/
aws s3 presign s3://myshop-assets-prod/reports/may.pdf --expires-in 600   # temporary download link

// Let the browser upload directly with a pre-signed URL (Node)
const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key: `uploads/${id}.jpg` }), { expiresIn: 300 });
// client: await fetch(url, { method: 'PUT', body: file })

Storage classes: Standard (hot) -> Infrequent Access -> Archive (cold, cheapest, slow to read)
Lifecycle rule: after 30 days move to cheaper class, after 365 days delete.
Security: block public access by default, bucket policies, encryption, versioning (undo deletes),
          access logs. Serve public files through a CDN, not a public bucket.
```

```figure
type: flow
caption: "Subida directa."
items:
  - label: "El cliente pide"
    note: "Un enlace de subida."
    icon: user
  - label: "El servidor firma una URL"
    note: "De corta duración."
    icon: lock
  - label: "El cliente sube"
    note: "Directo al bucket."
    icon: cloud
  - label: "El servidor registra"
    note: "La clave del objeto."
    icon: database
```

```figure
type: layers
caption: "Clases de almacenamiento."
items:
  - label: "Estándar"
    note: "Caliente, acceso frecuente."
    icon: box
  - label: "Acceso poco frecuente"
    note: "Más barato, lecturas raras."
    icon: database
  - label: "Archivo"
    note: "El más barato, lento de restaurar."
    icon: cloud
```

## Errores comunes

- Dejar un bucket público por accidente y filtrar datos.
- Tratarlo como un disco o una base de datos.
- Sin reglas de ciclo de vida, y el costo de almacenamiento crece sin fin.

## Pruébalo tú mismo

Crea un bucket privado, sube un archivo y compártelo con un enlace prefirmado que expire en diez minutos.
