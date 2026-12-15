---
title: 'Back-of-the-envelope estimates'
summary: 'Estimation uses rough numbers to find the scale of a system: requests per second, storage and bandwidth. It tells you which design is realistic.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## Round numbers, big decisions

```text
Back-of-the-envelope estimation (round numbers, powers of ten)

Useful constants
1 day = 86,400 s  (about 100,000)      1 month = 2.5 million s
1 KB = 1,000 B    1 MB = 1,000 KB      1 GB = 1,000 MB      1 TB = 1,000 GB

Example: a photo app
- 10 million daily users, each uploads 1 photo/day, 2 MB each
- Writes:   10,000,000 / 100,000 s = 100 uploads/s (peak x3 = 300/s)
- Storage:  10,000,000 x 2 MB = 20 TB per day  ->  7.3 PB per year
- Reads:    each user views 50 photos/day -> 500,000,000 / 100,000 = 5,000 reads/s
- Bandwidth: 5,000 x 2 MB = 10 GB/s out  -> needs a CDN

Conclusion: one database server is not enough; use object storage + CDN.
```

```figure
type: flow
caption: "The method."
items:
  - label: "Users"
    note: "How many, how active."
    icon: user
  - label: "Per second"
    note: "Divide by 100,000."
    icon: gear
  - label: "Size"
    note: "Storage and bandwidth."
    icon: database
  - label: "Decide"
    note: "One server or many?"
    icon: check
```

```figure
type: layers
caption: "What to estimate."
items:
  - label: "Requests per second"
    note: "Reads and writes."
    icon: cloud
  - label: "Storage"
    note: "Per day and per year."
    icon: database
  - label: "Bandwidth"
    note: "Data in and out."
    icon: globe
  - label: "Peak"
    note: "Usually 2 to 3 times average."
    icon: warning
```

## Common mistakes

- Forgetting that peak traffic is higher than the average.
- Mixing bits and bytes, or MB and GB.
- Chasing exact numbers instead of the order of magnitude.

## Try it yourself

Estimate storage per year for 1 million users who each save 5 KB of data per day.
