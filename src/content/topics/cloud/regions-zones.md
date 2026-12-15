---
title: 'Regions and availability zones'
summary: 'A region is a geographic area with several separate availability zones. Spread across zones to survive a data center failure, and across regions for the largest outages.'
resources:
  - type: docs
    title: 'AWS regions and zones'
    url: https://aws.amazon.com/about-aws/global-infrastructure/regions_az/
  - type: docs
    title: 'Google Cloud overview'
    url: https://cloud.google.com/docs/overview
---

## Where your app lives

```text
Regions and Availability Zones (AZ)

Region        a geographic area with several data centers   (eu-west-1 Ireland, us-east-1 Virginia)
Availability  one or more separate data centers inside a region, with own power, cooling and network.
Zone (AZ)     Zones are connected by fast, low-latency links (a few ms).
Edge location a small site for CDN and DNS, many cities

        Region eu-west-1
   ┌──────────┬──────────┬──────────┐
   │  AZ a    │  AZ b    │  AZ c    │      Spread across AZs  -> survive a data center failure
   └──────────┴──────────┴──────────┘      Spread across Regions -> survive a regional outage

How to choose a region
1. Latency: close to your users (ping times)
2. Law and privacy: data residency (e.g. EU personal data stays in the EU, GDPR)
3. Services: not every feature exists in every region
4. Price: differs between regions
5. Resilience: a second region far away for disaster recovery

Cross-AZ traffic costs a little and adds ~1 ms; cross-region traffic costs more and adds tens of ms.
Rule: use 2 or 3 AZs for production. Add a second region only when the business needs it.
```

```figure
type: layers
caption: "Geography."
items:
  - label: "Region"
    note: "A geographic area."
    icon: globe
  - label: "Availability zone"
    note: "Separate data centers."
    icon: server
  - label: "Edge location"
    note: "CDN and DNS sites."
    icon: cloud
```

```figure
type: compare
caption: "Zones or regions?"
columns:
  - title: "Multiple zones"
    items:
      - "Survives a data center loss"
      - "Low latency between zones"
      - "Standard for production"
  - title: "Multiple regions"
    items:
      - "Survives a regional outage"
      - "Serves far-away users"
      - "More cost and complexity"
```

## Common mistakes

- Running everything in one zone and calling it highly available.
- Choosing a region without checking data residency law.
- Going multi-region before the app is multi-zone.

## Try it yourself

Find the regions closest to your users, ping them and compare latency and price.
