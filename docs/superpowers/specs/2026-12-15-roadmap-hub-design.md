# Roadmap Hub: design

Date: 2026-12-15. Status: approved by Sergio in chat.

## Intent

A clean, fast, community-friendly learning site for developers in the style of roadmap.sh. Visitors browse learning roadmaps, click a topic to read a short explanation and resources, find a path (get started), read best practices and test themselves with questions. It is a portfolio project and a useful learning tool.

## Goals

- Home, all-roadmaps (search + category filter), get-started wizard, best-practices pages, question/quiz pages.
- About 12 roadmaps at launch (frontend, backend, DevOps, JavaScript, React, Python, system design, AI, cloud, databases, mobile, security), roughly 20-40 topics each.
- Interactive roadmap: clickable nodes open a side panel with explanation and resources. Progress ("done") saved in the browser.
- Responsive, light and dark theme, no heavy UI libraries.
- Easy to expand: one Markdown file per topic, validated by a schema, so a new topic is a small pull request.

## Non-goals

- No accounts, backend or database in v1. No payments. No user-submitted content through the UI (contributions go through pull requests).
- No copying of roadmap.sh content (see Constraints).

## Anti-goals

- A site that looks like a copy of roadmap.sh, or that reuses its text or diagrams.
- Placeholder or lorem-ipsum topics: every shipped topic has a real explanation and real links.

## Constraints

- The reference repo (developer-roadmap-master) is all-rights-reserved: personal use only, no republishing of its content. It is used only as a reference for structure and tooling. All content here is original and written from scratch.
- Follow the reference repo's tooling style: TypeScript strict, pnpm, Prettier (semi: true, singleQuote: true), tsx scripts.
- Lives in `roadmap-hub/` inside the connected folder for now (my call); easy to move out.

## Approaches considered

1. **Astro + content collections + small interactive islands (chosen).** Static output, fastest pages, content as Markdown validated by Zod schemas, interactivity only where needed (roadmap panel, quiz, wizard).
2. Next.js app. More power than needed, heavier JS, slower by default.
3. Plain HTML/JS. Quick, but no content validation or reuse, harder for a community to extend.
   Sergio accepted the recommended approach (1).

## Design (my calls unless stated)

- Stack: Astro (latest stable, verify docs at build time), TypeScript strict, vanilla CSS with custom properties, small islands in TypeScript (no framework unless needed).
- Content:
  - `src/content/roadmaps/<slug>/roadmap.json`: title, description, category, order, sections and topic ids with prerequisites/ordering.
  - `src/content/topics/<roadmap>/<topic>.md`: front matter (title, resources with type + url) and a short explanation.
  - `src/content/questions/<roadmap>.json`: multiple-choice questions with explanations.
  - `src/content/practices/<area>.md`: best-practice pages.
  - `scripts/validate-content.ts` (tsx): checks every topic id referenced exists, no orphans, links well-formed.
- Pages: `/`, `/roadmaps`, `/roadmaps/[slug]`, `/get-started`, `/best-practices`, `/best-practices/[area]`, `/questions`, `/questions/[slug]`, `/contributing`.
- Roadmap view: sectioned vertical diagram (not a canvas editor) with clickable topic nodes; side panel/bottom sheet on mobile; keyboard accessible; progress in localStorage (wrapped in try/catch).
- Get started: 3-4 question wizard maps answers to a recommended roadmap order.
- Quiz: per roadmap, instant feedback, score at the end, wrong answers link back to the related topic.
- Design: simple developer look, monospace accents, accessible contrast, light/dark via `prefers-color-scheme` plus a toggle.

## Left to the builder

Exact visual details, final list of topics per roadmap, and number of questions per quiz (target 10 per roadmap).
