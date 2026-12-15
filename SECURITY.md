# Security policy

Roadmap Hub is a static website: it has no accounts, no database and no server code. The main risks are in the build tools, the dependencies and the content.

## Reporting a problem

Please report security problems privately. Do not open a public issue.

- Use the "Report a vulnerability" button in the Security tab of the repository, or
- contact Sergio Pinoargote (SP) through https://github.com/sergiopinoargote.

Include the page or file, the steps to reproduce it and what you think the impact is. I aim to reply within 7 days and to fix confirmed problems as soon as I can.

## What is in place

- A Content-Security-Policy that only allows scripts and styles from this site (hashed by Astro), no plugins and no framing. Extra headers (HSTS, nosniff, Referrer-Policy, Permissions-Policy) are in `public/_headers`.
- No cookies, no analytics and no third-party requests. Fonts are served from the site.
- Content is validated at build time. Raw HTML, `<script>` and unsafe links are rejected (`pnpm validate`).
- Dependencies are audited in CI (`pnpm audit`) and Dependabot opens update pull requests.
- Lockfile is committed, so builds are repeatable.

## Supported versions

Only the latest version on the main branch is supported.
