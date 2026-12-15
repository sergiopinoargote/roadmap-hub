# Roadmap Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static, responsive learning site (roadmaps, get-started wizard, best practices, quizzes) with clickable roadmap topics and community-friendly Markdown content.

**Architecture:** Astro static site. Content lives in Astro content collections (Markdown/JSON validated with zod). Interactivity is small TypeScript scripts (roadmap panel + progress, quiz, wizard, theme) with pure logic in `src/lib/` covered by vitest.

**Tech Stack:** Astro (latest stable, 7.x at time of writing; needs Node >= 22.23.4), TypeScript strict, pnpm, vitest, Prettier (`semi: true, singleQuote: true`, same as the reference repo), tsx for scripts, vanilla CSS.

**Spec:** `docs/superpowers/specs/2026-12-15-roadmap-hub-design.md`

## Global Constraints

- All content is original. Never copy text, diagrams or topic lists from `../roadmaps/` (all-rights-reserved, personal use only).
- TypeScript `strict`; Prettier `semi: true`, `singleQuote: true`; pnpm; tsx scripts.
- No UI framework and no CSS framework. No accounts, backend or database.
- `localStorage` access always wrapped in try/catch.
- 12 launch roadmaps with these slugs: `frontend`, `backend`, `devops`, `javascript`, `react`, `python`, `system-design`, `ai`, `cloud`, `databases`, `mobile`, `security`; each with >= 20 real topics and 10 questions.
- Content paths: `src/content/roadmaps/<slug>.json`, `src/content/topics/<slug>/<topic-id>.md`, `src/content/questions/<slug>.json`, `src/content/practices/<area>.md`.
- Pages: `/`, `/roadmaps`, `/roadmaps/[slug]`, `/get-started`, `/best-practices`, `/best-practices/[area]`, `/questions`, `/questions/[slug]`, `/contributing`.
- Light/dark theme via `prefers-color-scheme` plus a toggle.

## Review Focus

- Search/filter with no matches shows an empty-state message, not a blank grid.
- Corrupt or unavailable `localStorage` falls back to empty progress without throwing.
- A roadmap referencing a topic id with no Markdown file (or an orphan topic file) fails `pnpm validate`.
- A roadmap without questions has no quiz page and no dead link to one.
- Opening `/roadmaps/x#topic-id` opens that topic's panel; an unknown hash is ignored; Esc closes the panel and returns focus.

---

## File Structure

- `package.json`, `astro.config.ts`, `tsconfig.json`, `.prettierrc.cjs`, `vitest.config.ts`
- `src/lib/schemas.ts`: zod schemas + inferred types shared by content config and validator
- `src/content.config.ts`: the four collections
- `src/lib/{progress,quiz,recommend,search}.ts`: pure logic (tested)
- `scripts/validate-content.ts`: cross-file content checks
- `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,ThemeToggle,RoadmapCard}.astro`, `src/styles/global.css`
- `src/components/RoadmapView.astro` + `src/scripts/roadmap-view.ts`: diagram, panel, progress
- `src/scripts/{quiz,wizard,theme}.ts`
- `src/pages/**`: pages listed in Global Constraints
- `src/content/**`: original content

### Task 1: Scaffold, schemas, collections, validator

**Files:**

- Create: `package.json`, `astro.config.ts`, `tsconfig.json` (extends `astro/tsconfigs/strictest`), `.prettierrc.cjs`, `vitest.config.ts`, `src/lib/schemas.ts`, `src/content.config.ts`, `scripts/validate-content.ts`
- Test: `scripts/validate-content.test.ts`

**Interfaces:**

- Produces: `roadmapSchema`, `topicSchema`, `questionSetSchema`, `practiceSchema` (zod) and types `Roadmap`, `Topic`, `QuestionSet`, `Practice` from `src/lib/schemas.ts`.
  - `Roadmap`: `{ title, description, category: 'web'|'infrastructure'|'data-ai'|'mobile'|'security'|'foundations', order: number, sections: { title: string; topics: { id: string; title: string }[] }[] }`
  - topic front matter: `{ title: string; resources: { type: 'article'|'video'|'docs'|'course'; title: string; url: string }[] }`
  - `QuestionSet`: `{ questions: { id: string; prompt: string; options: string[]; answer: number; explanation: string; topicId?: string }[] }`
  - `Practice` front matter: `{ title: string; summary: string; order: number }`
- Produces: `validateContent(root: string): string[]` in `scripts/validate-content.ts` returning error messages (empty = valid); CLI runs it and exits 1 on errors.

- [ ] **Step 1:** Create the project with pnpm (`astro@latest`, `typescript`, `vitest`, `tsx`, `prettier`, `@astrojs/check`); scripts: `dev`, `build`, `check` (`astro check`), `test` (`vitest run`), `validate` (`tsx scripts/validate-content.ts`), `format`.
- [ ] **Step 2: Write failing tests** in `scripts/validate-content.test.ts` using a temp directory fixture: `reports a topic id missing its markdown file`, `reports an orphan topic file not listed in the roadmap`, `reports duplicate topic ids in one roadmap`, `reports a question whose topicId is not in its roadmap`, `returns [] for a valid fixture`.
- [ ] **Step 3:** Run `pnpm test`; expect the 5 tests FAIL (module missing).
- [ ] **Step 4:** Implement `src/lib/schemas.ts` and `validateContent` (parse each file with its schema, then cross-check ids). Use `astro/zod` for `z` in schemas.
- [ ] **Step 5:** Implement `src/content.config.ts` with `defineCollection` + `glob` from `astro/loaders` (`roadmaps`: `*.json`, `topics`: `**/*.md`, `questions`: `*.json`, `practices`: `*.md`). Check the current Astro docs if an API differs.
- [ ] **Step 6:** Run `pnpm test` (PASS) and `pnpm check` (0 errors).
- [ ] **Step 7:** Commit `scaffold astro project, schemas and content validator`.

### Task 2: Pure logic (progress, quiz, recommend, search)

**Files:**

- Create: `src/lib/progress.ts`, `src/lib/quiz.ts`, `src/lib/recommend.ts`, `src/lib/search.ts`
- Test: `src/lib/*.test.ts`

**Interfaces:**

- Produces:
  - `readProgress(slug: string, storage?: Pick<Storage,'getItem'>): Set<string>`; `toggleTopic(slug: string, id: string, storage?: Pick<Storage,'getItem'|'setItem'>): boolean` (returns new done state); `percentDone(done: number, total: number): number` (0-100 integer, 0 when total is 0). Key format `rh:progress:<slug>`.
  - `scoreQuiz(questions: QuestionSet['questions'], answers: (number | null)[]): { correct: number; total: number; missedTopicIds: string[] }`
  - `recommendPaths(answers: { goal: 'web'|'data-ai'|'infra'|'mobile'|'security'; level: 'new'|'some'|'experienced'; interest: 'ui'|'apis'|'automation'|'data' }): string[]` (ordered roadmap slugs, max 4, all from the 12 launch slugs).
  - `filterRoadmaps<T extends { slug: string; title: string; description: string; category: string }>(items: T[], query: string, category: string | 'all'): T[]` (case-insensitive, trims query).

- [ ] **Step 1: Write failing tests**, names and key assertions:
  - progress: `returns empty set when storage throws`, `returns empty set on corrupt JSON`, `toggleTopic adds then removes` (true then false), `percentDone(1,3) === 33`, `percentDone(0,0) === 0`.
  - quiz: `counts correct answers`, `null answers count as wrong`, `missedTopicIds is deduped and skips questions without topicId`.
  - recommend: `new + web + ui puts frontend first`, `never returns more than 4 or duplicates`, `security goal includes security`.
  - search: `matches title and description case-insensitively`, `category filter narrows`, `blank query returns all in category`, `no match returns []`.
- [ ] **Step 2:** Run `pnpm test`; expect FAIL.
- [ ] **Step 3:** Implement the four modules to the signatures above (pure, no DOM access except via the injected `storage`).
- [ ] **Step 4:** Run `pnpm test`; expect all PASS.
- [ ] **Step 5:** Commit `add progress, quiz, recommend and search logic`.

### Task 3: Layout, theme, home page

**Files:**

- Create: `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,ThemeToggle,RoadmapCard}.astro`, `src/scripts/theme.ts`, `src/pages/index.astro`, `src/pages/contributing.astro`

**Interfaces:**

- Produces: `BaseLayout` props `{ title: string; description?: string }`; `RoadmapCard` props `{ slug: string; title: string; description: string; topicCount: number }`; CSS custom properties `--bg --fg --muted --border --accent --radius` for both themes; theme stored under `rh:theme` (try/catch), applied before first paint to avoid flash.

- [ ] **Step 1:** Implement the layout with skip link, landmarks, responsive nav (collapses under 720px), footer with GitHub link placeholder.
- [ ] **Step 2:** Home: hero (one sentence + two buttons: "Browse roadmaps", "Find your path"), featured roadmaps (first 6 by `order`), four feature blurbs (roadmaps, get started, best practices, questions), contribute call-to-action.
- [ ] **Step 3:** `/contributing`: how to add a topic (file path, front matter example, run `pnpm validate`).
- [ ] **Step 4:** Run `pnpm check && pnpm build`; expect 0 errors and `dist/index.html` exists.
- [ ] **Step 5:** Commit `add layout, theme and home page`.

### Task 4: Roadmap list and interactive roadmap view

**Files:**

- Create: `src/pages/roadmaps/index.astro`, `src/pages/roadmaps/[slug].astro`, `src/components/RoadmapView.astro`, `src/scripts/roadmap-view.ts`

**Interfaces:**

- Consumes: `filterRoadmaps`, `readProgress`, `toggleTopic`, `percentDone`, collections.
- Produces: topic nodes are `<button data-topic="<id>">`; each topic's rendered HTML (explanation + resource list) is embedded in a `<template id="topic-<id>">`; a single `<aside id="topic-panel" role="dialog">` is filled from the template on click. URL hash `#<id>` opens a topic.

- [ ] **Step 1:** `/roadmaps`: search input + category chips; filtering runs client-side using `filterRoadmaps` on `data-*` attributes; empty-state element when no match.
- [ ] **Step 2:** `[slug]` page via `getStaticPaths`; sections rendered top to bottom as a vertical diagram with connecting lines; header shows progress bar; links to the quiz only when a question set exists.
- [ ] **Step 3:** `roadmap-view.ts`: click/Enter opens panel (side panel >= 900px, bottom sheet below); "Mark as done" button toggles progress and updates node style + progress bar; Esc and backdrop close and return focus to the node; hash open/ignore-unknown behaviour per Review Focus.
- [ ] **Step 4:** Run `pnpm check && pnpm build`; expect success. (Needs Task 8 content for real pages; use 1 temporary roadmap fixture and delete it after.)
- [ ] **Step 5:** Commit `add roadmap list and interactive roadmap view`.

### Task 5: Get started wizard

**Files:** Create `src/pages/get-started.astro`, `src/scripts/wizard.ts`

- Consumes: `recommendPaths`.
- [ ] **Step 1:** Three-step form (goal, level, interest) with progress indicator and back button; result shows the ordered recommended roadmaps as cards with a one-line "why" and a restart button. Works without JS as a plain list of all roadmaps (`<noscript>`).
- [ ] **Step 2:** Run `pnpm check && pnpm build`; commit `add get started wizard`.

### Task 6: Questions

**Files:** Create `src/pages/questions/index.astro`, `src/pages/questions/[slug].astro`, `src/scripts/quiz.ts`

- Consumes: `scoreQuiz`, question collection.
- [ ] **Step 1:** Index lists roadmaps that have questions. Quiz page shows one question at a time, instant feedback with the explanation, final score, and links to the missed topics (`/roadmaps/<slug>#<topicId>`), plus a retry button. Radio inputs, keyboard friendly.
- [ ] **Step 2:** Run `pnpm check && pnpm build`; commit `add question pages`.

### Task 7: Best practices

**Files:** Create `src/pages/best-practices/index.astro`, `src/pages/best-practices/[area].astro`, `src/content/practices/{web-performance,accessibility,security-basics,git-workflow,api-design,testing,code-review,databases}.md`

- [ ] **Step 1:** Index lists areas ordered by `order`; each page renders Markdown with a table of contents from headings.
- [ ] **Step 2:** Write the 8 practice pages (original, 300-600 words each, concrete do/don't examples).
- [ ] **Step 3:** `pnpm check && pnpm build`; commit `add best practices pages`.

### Task 8: Launch content (12 roadmaps)

**Files:** Create `src/content/roadmaps/<slug>.json`, `src/content/topics/<slug>/*.md`, `src/content/questions/<slug>.json` for the 12 slugs.

- [ ] **Step 1:** For each slug write the roadmap JSON (3-6 sections, >= 20 topics) and one Markdown file per topic: 2-4 original sentences plus 2-3 resources (official docs, MDN, well-known free courses) with real URLs.
- [ ] **Step 2:** Write 10 questions per roadmap, each with `topicId` pointing to a real topic and an explanation.
- [ ] **Step 3:** Run `pnpm validate`; expect no errors. Run a link-format check (every URL starts with `https://`).
- [ ] **Step 4:** Do this in 3 batches of 4 roadmaps, running `pnpm validate` and committing after each (`add content: <slugs>`).

### Task 9: Verification

- [ ] **Step 1:** `pnpm test && pnpm check && pnpm validate && pnpm build`; expect all green.
- [ ] **Step 2:** `pnpm preview`, then in a browser check at 375px, 768px and 1280px: home, `/roadmaps`, one roadmap (open a topic, mark done, reload and confirm persistence), wizard, one quiz, one practice page; light and dark.
- [ ] **Step 3:** Check each Review Focus line manually (empty search, localStorage blocked, hash open, Esc closes).
- [ ] **Step 4:** Write `README.md` (run, add a topic, license note: original content, MIT code). Commit `docs: readme and final checks`.
