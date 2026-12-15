---
title: "Archiviazione a oggetti"
summary: 'L''object storage conserva i file come oggetti in bucket. È economico, molto durevole e scala senza limiti, ideale per immagini, video, backup e log.'
---

## File nel cloud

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
caption: "Caricamento diretto."
items:
  - label: "Il client chiede"
    note: "Un link di caricamento."
    icon: user
  - label: "Il server firma un URL"
    note: "Di breve durata."
    icon: lock
  - label: "Il client carica"
    note: "Direttamente nel bucket."
    icon: cloud
  - label: "Il server registra"
    note: "La chiave dell'oggetto."
    icon: database
```

```figure
type: layers
caption: "Classi di archiviazione."
items:
  - label: "Standard"
    note: "Caldo, accesso frequente."
    icon: box
  - label: "Accesso poco frequente"
    note: "Più economico, letture rare."
    icon: database
  - label: "Archivio"
    note: "Il più economico, lento da ripristinare."
    icon: cloud
```

## Errori comuni

- Lasciare un bucket pubblico per sbaglio e far trapelare dati.
- Trattarlo come un disco o un database.
- Nessuna regola di lifecycle, così i costi di archiviazione crescono all'infinito.

## Provalo tu stesso

Crea un bucket privato, carica un file e condividilo con un link prefirmato che scade in dieci minuti.
