# Roadmap Hub

A fast, community-friendly learning site for developers: interactive roadmaps, a get-started guide, best-practice pages and practice questions.

All content is original. It was written from scratch and is not copied from roadmap.sh or any other site.

## Run it

Needs Node 22.23.4 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm test       # unit tests
pnpm check      # type check
pnpm validate   # content checks
pnpm build      # static site in dist/
```

## Add or fix a topic

Each roadmap step is one Markdown file.

1. Create `src/content/topics/<roadmap>/<topic-id>.md` (lowercase letters, numbers and dashes).
2. List the same id and a title in a section of `src/content/roadmaps/<roadmap>.json`.
3. Run `pnpm validate`. It reports missing files, unlisted files, duplicate ids, unknown question topics and bad links.

```md
---
title: Semantic HTML
resources:
  - type: docs
    title: HTML elements reference
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element
---

Two to four sentences that explain what the topic is and why it matters.
```

Resource types: `article`, `video`, `docs`, `course`, `book`. Links must start with `https://`.

## Add questions or a best-practice page

- Questions: `src/content/questions/<roadmap>.json` (see an existing file for the shape). Each question can point to a `topicId` so wrong answers link back to the topic.
- Best practices: `src/content/practices/<area>.md` with `title`, `summary` and `order` in the front matter.

## Structure

```text
src/content/     roadmaps, topics, questions, practices (English)
src/content/i18n translation overlays: i18n/<es|it>/{roadmaps,topics,questions,practices}
src/lib/         schemas and pure logic (tested)
src/pages/       routes
src/scripts/     small browser scripts (roadmap panel, theme)
scripts/         content validator
```

## Notes

- Progress ("mark as done") and the theme are stored in the visitor's browser only.
- External links were written from official documentation but not machine-checked. If you find a broken one, please fix it in the topic file.

## Languages

The site is available in English (`/`), Spanish (`/es/`) and Italian (`/it/`). The header switcher remembers the choice.

- UI strings live in `src/lib/ui.ts`.
- Content translations are overlays in `src/content/i18n/<lang>/`. Resources (links), ids, order and quiz answers stay English-owned, so a translation only holds titles and text.
- A missing translation falls back to English. `pnpm validate` checks that translated ids, topic names and option counts match the English source.
- The translations were written with AI help, so a native review is welcome.

## Lessons

Each topic has its own page at `/roadmaps/<roadmap>/<topic>`: a short summary, an optional figure, the full lesson in Markdown (headings, explanations, code examples) and the links as "Reinforce". Each roadmap page also shows a map built automatically from its sections and topics.

Topic front matter: `title`, optional `summary`, optional `figure` (`flow`, `layers` or `compare`), and `resources`. A topic without `summary` shows its whole text in the side panel. `src/content/topics/react/jsx.md` is the model lesson, with Spanish and Italian versions in `src/content/i18n/`. A translated figure must have the same type and number of items as the English one (`pnpm validate` checks it).

## Security and legal

- Every page carries a Content-Security-Policy (added by Astro with hashes). `public/_headers` adds HSTS, `nosniff`, Referrer-Policy, Permissions-Policy and `frame-ancestors 'none'` for Netlify and Cloudflare Pages. On another host, set the same headers in its configuration.
- No cookies, no analytics, no third-party requests. Legal pages (privacy, terms, cookies) are in `src/lib/legal.ts`, in all three languages.
- `SECURITY.md` explains how to report a problem. `public/.well-known/security.txt` expires on 2027-12-15: renew it before then.
- `pnpm audit:prod` checks dependencies. CI runs it weekly, and Dependabot opens update pull requests.
- Code is MIT. Written content is CC BY 4.0, credit "Sergio Pinoargote (SP)". See `LICENSE`.
- Code blocks are not syntax-coloured, because colouring needs inline styles that the policy blocks.
- Known audit notes: three moderate advisories in `css-what` come through Astro's build tool `svgo`. They only affect the build, not the published site. CI fails on high severity or above; update Astro when a patched release is out.
