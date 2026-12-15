---
title: 'Object storage'
summary: 'Object storage keeps files as objects in buckets. It is cheap, very durable and scales without limit, ideal for images, videos, backups and logs.'
resources:
  - type: docs
    title: 'Amazon S3 user guide'
    url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
  - type: docs
    title: 'Google Cloud overview'
    url: https://cloud.google.com/docs/overview
---

## Files in the cloud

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
caption: "Direct upload."
items:
  - label: "Client asks"
    note: "For an upload link."
    icon: user
  - label: "Server signs a URL"
    note: "Short lived."
    icon: lock
  - label: "Client uploads"
    note: "Straight to the bucket."
    icon: cloud
  - label: "Server records"
    note: "The object key."
    icon: database
```

```figure
type: layers
caption: "Storage classes."
items:
  - label: "Standard"
    note: "Hot, frequent access."
    icon: box
  - label: "Infrequent access"
    note: "Cheaper, rare reads."
    icon: database
  - label: "Archive"
    note: "Cheapest, slow to restore."
    icon: cloud
```

## Common mistakes

- Leaving a bucket public by accident and leaking data.
- Treating it like a disk or a database.
- No lifecycle rules, so storage costs grow forever.

## Try it yourself

Create a private bucket, upload a file and share it with a pre-signed link that expires in ten minutes.
