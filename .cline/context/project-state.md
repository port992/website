# port992 website — Project State & Decisions Log

> **Read this first** (together with `port992-brand-and-website-brief-revised.md`,
> which remains the canonical brand/product brief). This file tracks *state,
> decisions, and learning progress* so any fresh session can pick up the
> project cold. Update it at the end of any session that changes state.

Last updated: 2026-12-22

---

## 1. Working agreement (mentorship mode)

The owner is **learning Angular** while building. The agreed dynamic:

- **Cline acts as a patient senior mentor**: explains concepts *before* they are
  needed, reviews code the owner writes, answers all questions.
- **The owner writes the code and runs the commands.** Cline does not implement
  features for them (exceptions made only for plumbing/ops tasks, e.g. CI/CD).
- **Learning loop per step:** explain concept → owner builds → owner reports
  observations/questions → mentor fills gaps → next step.
- Checkpoint questions are part of the method — wrong answers are welcome,
  they show what to explain.

> **Note (2026-12-22):** the dynamic is no longer one-size-fits-all — for
> intricate / hand-off work (the CSS "Pandora door", the reusable `appTypewriter`
> directive) the owner asked Cline to implement directly (act mode) while the
> owner kept the design decisions and review; simpler edits the owner still made
> personally. When in doubt, ask before implementing.

## 2. Milestone plan & status

| Milestone | Scope | Status |
|---|---|---|
| M0 — Scaffold & tokens | `ng new`, SCSS, design tokens file | ✅ Done |
| M1 — App shell + header/footer | Emblem, nav, anchors | 🟡 Header ✅ (nav + divider + hover); footer ⬜ remaining |
| M2 — Hero section | wordmark hero, tagline, monospace accent, dark visual, pillar strip | 🟡 Largely built (two-column, CSS "Pandora door", typewriter pill); Security padlock + final polish pending |
| M3 — Pillars section | 3 pillars data-driven w/ `@for` | ⬜ |
| M4 — Packages & contact | Honest "in development" packages, contact CTA | ⬜ |
| M5 — Polish & ship | SEO/OG meta, a11y, budgets, lighthouse, mobile, latin-only font subsets | ⬜ |

### Concepts already taught (don't re-teach; build on them)

- SPA model & CSR vs SSR vs SSG trade-offs
- Boot sequence: `index.html` → `main.ts` → `bootstrapApplication` →
  `app.config.ts` providers → root component → `<router-outlet>`
- Standalone components: `imports` array = template dependency declaration;
  why template compilation requires it (owner ran the "missing import" error
  experiment successfully)
- Interpolation `{{ }}`, signals (`signal()`, read via `title()`), zoneless
  reactivity (signal reads tracked during render; writes notify readers)
- Global vs component-scoped styles (view encapsulation, intro level)
- Presentational vs container components; inputs down / events up;
  "library-shaped" components rule (no hardcoded brand strings/colors — the
  components are meant to become `@port992/angular-*` packages later)
- npm scripts, Vitest+jsdom testing (owner saw CI catch a stale spec)
- CSS custom properties for theming vs SCSS compile-time variables; Sass
  module system (`@use` must precede other rules; relative path from
  `src/styles.scss` is `./styles/tokens`)
- Signal inputs (`input<'T'>(default)`) read in template as `input()`; modern
  `@if`/`@switch`/`@for` control-flow blocks (not old `*ngIf` structural directives)
- Component vs consumer sizing split: presentational component owns *fit*
  (responsive `:host`/`img` so it never overflows), consumer owns *size*
- Vitest globals: TS types (`tsconfig.spec.json` `types: ["vitest/globals"]`) vs
  runtime injection; explicit `globals: true` via `vitest-base.config.ts` +
  `angular.json` `runnerConfig: true` (fixed `describe is not defined`)
- Reusable (attribute) directives: signal `input()` + `OnInit`/`OnDestroy` +
  `ElementRef`; writing `textContent` imperatively vs a template binding (the
  `appTypewriter` directive)
- Timer lifecycle: `clearTimeout` in `ngOnDestroy`; **stray timers leak and can
  hang `ng test`** (fixtures must be destroyed in tests)
- `matchMedia('(prefers-reduced-motion: reduce)')` JS detection + the CSS
  `prefers-reduced-motion` media query fallback
- Responsive-first techniques: `clamp()` fluid type/padding, a single stacking
  breakpoint, `svh` small-viewport units, `aspect-ratio` + `%` insets, `ch`/`rem`

## 3. Decisions log (with rationale — don't relitigate)

1. **Angular 22, standalone components, zoneless** — modern defaults, no
   NgModules ever.
2. **SCSS + CSS custom properties for tokens** — idiomatic Angular style
   encapsulation; tokens later extractable to a shared design-system package.
   Token file `src/styles/_tokens.scss` created and loaded with
   `@use './styles/tokens';` (must be the first rule in `src/styles.scss`).
3. **No SSR** — static landing page on Cloudflare Pages; SSG/prerender noted
   as a possible cheap SEO upgrade later.
4. **Fonts: Manrope (final choice), self-hosted via `@fontsource/manrope`**
   (weights 400–800). Space Grotesk evaluated and abandoned. Self-hosting
   chosen over Google Fonts links for privacy and brand independence.
   Optimization pending: `latin-*` subsets (M5). Wordmark weight pairing per
   brief: `port` 700 / `992` 800.
5. **CI: GitHub Actions** `.github/workflows/ci.yml` — on PRs + pushes to
   `main`: Node 24, `npm ci`, `npm test -- --no-watch` (Vitest/jsdom),
   `npm run build`. Concurrency cancels stale runs.
6. **CD: Cloudflare Pages native Git integration** (NOT GitHub-Actions deploy).
   Build cmd `npm run build`, output dir `dist/port992/browser`,
   env `NODE_VERSION=24`, production branch `main`. PRs get preview URLs.
   Custom domain `port992.eu.org` deferred.
7. **Tokens via Sass @use** — `src/styles/_tokens.scss` loaded with `@use` in
   `styles.scss` to keep custom properties scoped and avoid duplicate `@import`.
8. **SPA fallback**: `public/_redirects` with `/* /index.html 200`.
9. **Favicons**: realfavicongenerator package in `public/`, wired in
   `index.html`; `site.webmanifest` + `theme-color` = obsidian. Owner enlarged
   the favicon mark.
10. **Figma integration:** Framelink MCP (`figma-developer-mcp` via npx),
    launched through 1Password CLI: `op run` resolves
    `op://Private/Figma API Token/credential` into `FIGMA_API_KEY` at spawn
    time. Telemetry off, `IMAGE_DIR=/tmp/figma-images`. Config lives in
    `~/.cline/data/settings/cline_mcp_settings.json` (outside repo). MCP tools
    only bind at conversation start → Figma work happens in dedicated tasks.
11. **Secrets policy**: no raw tokens in configs/chat/git — `op://` references
    only. Incident: a Figma token was pasted in chat → revoked & rotated same
    day. Lesson recorded. *(2026-12-22: the token surfaced in shell output again
    while debugging the Figma REST API under rate-limit — rotate it.)*
12. **Logo direction** (revised brief): minimalist `$_` mark, three variants —
    symbol (white `$`, violet `_`), horizontal wordmark (white `$`, red `_`,
    white `port`, violet `992`), favicon (`$_.'`). No circle/badge. Underscore
    + dot are vector shapes, not font glyphs.
13. **Git workflow**: feature branches + PRs (PR template exists), owner merges
    after green CI. Repo: `github.com/port992/website`.
14. **Logo component design**: `variant` input (`'symbol' | 'horizontal'`,
    default horizontal; `favicon` lives in `public/` + `index.html`). Template
    uses `@switch (variant())`. Sizing split: component owns fit, consumer owns
    size.
15. **Vitest globals**: enabled explicitly via `vitest-base.config.ts`
    (`test.globals: true`) + `angular.json` `runnerConfig: true`.
16. **Header / nav (M1)**: horizontal wordmark left; `Services` / `Contact`
    anchors + `GitHub ↗` external CTA right; `--color-border` divider under the
    header; hover = `opacity .85` + `--color-violet-light`.
17. **Hero layout**: two-column (text/CTAs left, visual right); the terminal
    command pill moved into the left content (between subcopy and CTAs) with a
    single white `$` prompt.
18. **"Pandora door" is pure CSS** — supersedes the earlier "export door photo"
    plan (no photo). Layered: light purple-gray overlay (175% wide × 140% tall,
    gray rails) → vertical `#C7AAFF` "entrance" glow → outline (top/left/right)
    → circular ground wash + top baseline + two converging "cavalier" lines →
    black door leaf (`rotateY`, hinged left) + gray handle.
19. **Typewriter directive (`appTypewriter`, `shared/ui/typewriter/`)**:
    `words`/`prefix`/timing inputs; types `prefix` once then loops
    type → hold → erase (longer hold on last). `prefers-reduced-motion` → static
    first flag. Flags: `--security --performance --simplicity --open-source
    --domain-driven --serverless --cross-platform --systems`.
20. **New tokens**: `--color-violet-light:#c7aaff`, `--color-text-secondary:
    #c3c3ca`, `--font-size-header-nav:0.8125rem`.
21. **Hero copy / pillars**: tagline → "Security driven"; subcopy updated;
    pillars → Development / Security / Operations (Security = padlock icon,
    pending). Terminal copy is animated → specs assert element presence, not
    exact text.
22. **Responsive-first (in progress, full pass pending)**: already using
    `clamp()` fluid type/padding, one `56rem` breakpoint stacking the hero grid
    (visual `order: 2`), `90svh`, `aspect-ratio` + `%` insets (door scales with
    container), `ch`/`rem` sizing. A full **mobile pass is still outstanding**
    (320–480px, tap targets, horizontal overflow, narrow nav).

## 4. Current state snapshot (2026-12-22)

- Angular app in repo root; PRs merged (scaffold, CI, favicons, logo, hero).
- **Header (M1)**: `shared/ui/header/` — horizontal wordmark, nav (Services,
  Contact, GitHub ↗), divider, hover; wired via `<app-header />` above
  `<router-outlet />` in `app.html`.
- **Hero (M2)**: two-column — `.hero__content` (copy, "Security driven" tagline,
  subcopy, `$` typewriter terminal pill via `appTypewriter`, CTAs) + `.hero__visual`
  (CSS "Pandora door": overlay/glow/outline/ground/leaf/handle). Pillars
  Development / Security / Operations.
- **Typewriter**: `shared/ui/typewriter/typewriter.directive.ts` + spec.
- **Tokens**: added `--color-violet-light`, `--color-text-secondary`,
  `--font-size-header-nav` (header nav 13px).
- **Responsive**: foundations in place (fluid `clamp()`, one stacking breakpoint,
  `svh`, `%`/`aspect-ratio` door) but **not yet mobile-verified** end-to-end.
- **Known issue**: `npm test` currently **hangs** — the typewriter's infinite
  `setTimeout` leaks because `hero.spec.ts` + `home.spec.ts` never destroy their
  fixtures. Fix: `afterEach(() => fixture.destroy())` (pending).

## 5. Next actions queue (in order)

1. Fix the `npm test` hang: `afterEach(() => fixture.destroy())` in
   `hero.spec.ts` + `home.spec.ts` (and verify the typewriter spec's
   `vi.useFakeTimers()` path under `ng test`).
2. Security pillar padlock icon (replace the two-rect SVG in `hero.html`).
3. Comprehensive mobile/responsive pass — hero door + terminal, header nav at
   320–480px, tap targets, horizontal-overflow check.
4. Footer shell (rest of M1); anchors `#services`/`#contact` land on M3/M4 sections.
5. M5: latin-only font subsets, SEO/OG meta, a11y audit, budgets, lighthouse.

## 6. Maintenance convention

Any session that changes architecture, decisions, pipeline, brand assets, or
learning progress must update this file before ending. Keep it short and
factual; the brand brief owns brand truth, this file owns project state.
