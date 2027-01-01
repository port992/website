# port992 website — Project State & Decisions Log

> **Read this first** (together with `port992-brand-and-website-brief-revised.md`,
> which remains the canonical brand/product brief). This file tracks *state,
> decisions, and learning progress* so any fresh session can pick up the
> project cold. Update it at the end of any session that changes state.

Last updated: 2026-12-31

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
| M1 — App shell + header/footer | Emblem, nav, anchors | ✅ Header + footer done |
| M2 — Hero section | wordmark hero, tagline, monospace accent, dark visual, pillar strip | 🟡 Largely built (two-column, CSS "Pandora door", typewriter pill); Security padlock + final polish pending |
| M3 — Services section | 3 cards data-driven w/ `@for` | ✅ Done |
| M4 — Packages & contact | Guided contact UX built; automated sending and packages pending | 🟡 In progress |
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
   Custom domain `port992.net` deferred.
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
23. **Breakpoints as tokens + mobile menu**: added `src/styles/_breakpoints.scss`
    (`$breakpoint-sm: 40rem`, `$breakpoint-md: 56rem`, `$breakpoint-lg: 80rem`),
    consumed via `@use '../../../../styles/breakpoints' as *;` in component SCSS.
    Header now has a hamburger menu (`menuOpen` signal + `toggleMenu`/`closeMenu`,
    `aria-expanded`/`aria-controls`) shown below `$breakpoint-sm`. Hero CTAs moved
    out of `.hero__content` into a third grid-area sibling so mobile stacks
    content → door → CTAs; door is fluid `clamp(12rem, 45vw, 22rem)`.
24. **Footer (M1) + Figma design retrieved**: added `shared/ui/footer/` (brand +
    nav + `© 2026 port992 · port992.net`), wired below `<router-outlet />` in
    `app.html`; stacks below `$breakpoint-sm`. Figma cooldown reset (2026-12-26) —
    services design retrieved. ⚠️ Design uses Space Grotesk + IBM Plex Mono (project
    decided Manrope + system mono — decide which to follow). ⚠️ Possible card
    content/label mismatch: "Security" card holds infrastructure copy, "Operations"
    card holds systems/support copy — confirm before building M3.
25. **Services section (M3)**: added `features/home/services/` — data-driven
    `services` array rendered with `@for`; three cards (Development / Security /
    Operations), each = number + icon + title + description + list, plus a
    "Built around" principles strip. Fonts = Manrope + system mono (project
    tokens, NOT the Figma Space Grotesk/IBM Plex Mono). Icons are the former
    hero-pillar SVGs, moved hero → services; hero `hero__pillars` strip removed.
    Section has `id="services"` for the nav anchor. Copy: Development =
    Angular/.NET/APIs & automation/Rust/Test-driven development; Security =
    AppSec/Security diagnostics/Security-driven development/Hardening
    (brief-aligned, dropped "assessments"); Operations = Debian & Linux/Server
    setup/Self-hosted/Operational maintenance. Removing pillar styles also
    cleared the hero.scss budget warning.
26. **Services flip cards**: cards flip (corner icon button → per-card `flipped`
    signal set) from a front "what we do" offerings list to a back "technologies
    we use" list on a deep-violet `--color-violet-deep:#6d28d9` surface (white
    text ~7:1). 3D rotateY .5s, `prefers-reduced-motion` instant swap,
    `aria-expanded`/`aria-hidden` per face. Back lists end with "AI-guided,
    human-reviewed" (specific AI tools/models kept private). Fixed "IaaC"→"IaC"
    typo. Owner refined card CSS (square list bullets, principle bullets,
    tighter section padding) — preserved. Owner also added `shared/ui/divider/`
    and fixed the footer year via DatePipe. ⚠️ services.scss now 4.32kB (>4kB
    warning) — consider bumping `anyComponentStyle` maximumWarning.
27. **Flip trigger → pillar icon button**: moved the flip trigger from a bottom
    button to the top-right pillar icon (now a `<button>`), removing the bottom
    button row (shorter, more mobile-friendly cards). Icon shows an always-visible
    arrows badge (touch discoverability) and cross-fades pillar→arrows on
    hover/focus. Extracted to reusable `ServiceIconButton` component (avoids
    duplicating icon markup across both faces); front/back theming via CSS custom
    properties (pierce encapsulation). Budget warning resolved (styles split
    across parent + child).
28. **Hero terminal relocated (mobile)**: moved `.hero__terminal` out of
    `.hero__content` to a direct child of `.hero__inner` with `grid-area:
    terminal`. Mobile order is now content → door → terminal → buttons (terminal
    below the door, just above the CTAs); desktop keeps terminal in the left
    column (content → terminal → ctas, door on right). Addresses the mobile
    terminal/door overlap by reordering. Still open: hero min-height/padding/
    row-gap reduction, door overflow containment.
29. **Door scaled ×0.67 on mobile**: reduced `.hero__door` max-width to
    `clamp(8rem, 30vw, 14.75rem)` and scaled the fixed-rem details (glow, handle,
    panel shadow, ground blur) by 0.67 in the mobile block, so the whole design
    scales uniformly and the layout height drops. %-based parts scale automatically.
    ⚠️ hero.scss now 4.16kB (>4kB warning) — the 4kB `anyComponentStyle` budget is
    too tight for these rich components; recommend bumping maximumWarning to ~6-8kB.
30. **Full-width mobile hero**: on mobile, text/terminal/buttons now stretch to the
    full content width (terminal `width:100%`; buttons side-by-side `flex:1`), and
    the door goes full-width at a fixed `height:11rem` with `aspect-ratio:auto`
    (wider/shorter, stretches horizontally per owner choice). Overlay width capped
    to `100%` to prevent horizontal scroll. Owner to assess vertical overflow
    visually. ⚠️ hero.scss now 4.29kB — budget bump still recommended.
31. **Door reverted to proportional + terminal box-sizing fix**: the full-width
    stretched door looked like a "gate" (owner feedback) → reverted to a
    proportional ×0.67 door (`aspect-ratio:3/4` + `max-width` clamp, centered).
    Terminal full-width overflow was a **box-sizing** bug (no global border-box
    reset in styles.scss; `width:100%` + padding + border overflowed) → fixed with
    `box-sizing:border-box` on the window (owner chose to keep it full-width).
    hero.scss 4.25kB (budget warning persists).
32. **Differentiated mobile hero gaps**: largest gap surrounds the door. Reduced
    `.hero__inner` row-gap to 1.5rem (mobile) and added `.hero__visual`
    `margin-block: 2.5rem`, so text↔door and door↔terminal are large while
    terminal↔buttons stays tight. Values are starting points for visual tuning.
33. **Hero compacted on mobile**: reduced `min-height` 90svh→auto (hero hugs
    content so buttons sit fully visible after the terminal), reduced padding-top
    to 1rem (bring content up), and tightened text gaps (copy margin-bottom
    2rem→1rem, tagline margin-bottom 1rem→0.5rem). Owner to verify buttons fully
    visible at the bottom.
34. **Door-glow consistency**: removed the mobile `.hero__door-glow` override that
    thinned the glow to 0.67rem, so the glow is now 1rem on both mobile and desktop
    (owner choice). door-outline left as-is (same 1px CSS on both).
35. **Contact section (M4) built**: added `features/home/contact/` — label "03 /
    Start a conversation", heading "Have a project or a technical problem to
    solve?", subcopy, and an interactive message box (textarea) with placeholder
    `hello@port992.net` (fully prominent, per owner), bottom underline that turns
    violet on focus, `maxlength=1000` + live char counter, and a visual "→" submit
    button (EmailJS/SMTP wired later). Decorative arcs bottom-right. Wired into
    `home.html` after services with `id="contact"`. Design sourced from
    owner-provided `.cline/images/contact section.png` (Figma API still
    rate-limited). 26/26 tests pass.

36. **Guided contact flow (PR #8)**: owner requested a direct implementation on
    their existing branch. Preserved the contact heading, violet focus, decorative
    arcs and 1,000-character limit; category → message → email → review. Angular
    signals hold answers across steps, with native controls, validation and focus
    management. The final step opens a prefilled email in the visitor’s mail app;
    no email is sent by the site yet. EmailJS notification and acknowledgement
    integration remains pending until abuse controls are designed. 31 tests pass;
    production build succeeds without a contact CSS budget warning.

37. **Floating Telegram contact**: standalone `shared/ui/telegram-contact/`
    component at app-shell level; fixed circular blue button (owner preference), hover/focus label,
    mobile safe-area spacing and reduced-motion support. Accepts an HTTPS `t.me`
    link; the owner confirmed the public destination `https://t.me/port992_net`.
    No SDK, bot credentials or contact-API dependency.

## 4. Current state snapshot (2026-12-31)

- Angular app in repo root; PRs merged (scaffold, CI, favicons, logo, hero).
- **Header (M1)**: `shared/ui/header/` — horizontal wordmark, nav (Services,
  Contact, GitHub ↗), divider, hover, hamburger menu below `$breakpoint-sm`;
  wired via `<app-header />` above `<router-outlet />` in `app.html`.
- **Footer (M1)**: `shared/ui/footer/` — brand + nav + dynamic `© {{now | date:'yyyy'}}
  port992.net` (owner added DatePipe to `imports`, fixing the NG8004 pipe error);
  wired via `<app-footer />` below `<router-outlet />`.
- **Divider**: `shared/ui/divider/` (owner-built) — `:host` block, `max-width:1232px`,
  `margin-inline:auto`, `border-top` hairline; reusable `<app-divider />`.
- **Hero (M2)**: two-column — `.hero__content` (copy, "Security driven" tagline,
  subcopy) + `.hero__visual` (CSS "Pandora door") + `.hero__terminal` (own grid
  area) + `.hero__ctas`. Mobile: full-width column, order content → door →
  terminal → buttons; door proportional (×0.67, centered) with the largest gaps
  around it (`.hero__visual` margin-block 2.5rem, row-gap 1.5rem), terminal
  full-width (box-sizing:border-box fix), buttons split 2/3 primary : 1/3 secondary.
  Compacted on mobile (min-height:auto, padding-top 1rem, tighter text gaps) so
  buttons sit fully visible at the bottom.
- **Services (M3)**: `features/home/services/` — three data-driven **flip cards**
  (Development / Security / Operations). Front = offerings; back (deep-violet
  `--color-violet-deep`) = technologies incl. "AI-guided, human-reviewed". The
  top-right pillar icon is the flip trigger (`ServiceIconButton` component:
  always-visible arrows badge + hover cross-fade to arrows). Per-card `flipped`
  signal, 3D rotateY, reduced-motion swap, aria-expanded/aria-hidden. Plus
  "Built around" strip; `id="services"`.
- **Contact (M4)**: `features/home/contact/` — label + heading + subcopy +
  four-step enquiry flow (category, message, email, review), native controls,
  1000-character counter and prefilled mailto fallback to `hello@port992.net`.
  `id="contact"`; automated EmailJS sending is not wired yet.
- **Typewriter**: `shared/ui/typewriter/typewriter.directive.ts` + spec.
- **Tokens**: added `--color-violet-light`, `--color-violet-deep` (flip-card back),
  `--color-text-secondary`, `--font-size-header-nav` (header nav 13px).
- **Responsive**: foundations in place (fluid `clamp()`, one stacking breakpoint,
  `svh`, `%`/`aspect-ratio` door). Header hamburger menu + hero mobile reorder
  (content → door → CTAs) added; **not yet mobile-verified** end-to-end.
- **Known issue**: `npm test` hang (typewriter `setTimeout` leak) — **not
  reproducing in recent runs** (23 tests pass in ~1.5s); keep the
  `afterEach(() => fixture.destroy())` fix as preventive.

## 5. Next actions queue (in order)

1. Fix the `npm test` hang: `afterEach(() => fixture.destroy())` in
   `hero.spec.ts` + `home.spec.ts` (and verify the typewriter spec's
   `vi.useFakeTimers()` path under `ng test`). (Note: recent runs complete in
   ~1.2s without hanging — may already be resolved.)
2. Comprehensive mobile/responsive pass — header hamburger + hero reorder +
   services flip grid (icon-button trigger) are in place; remaining: verify at
   320–480px (tap targets on icon buttons, horizontal overflow, terminal pill,
   door size, card stacking + flip). Door reverted to proportional; terminal
   overflow fixed (box-sizing). ⚠️ hero.scss now 4.25kB (>4kB) — bump
   `anyComponentStyle` maximumWarning to ~6-8kB.
3. M4 — review guided contact UX in PR #8, then plan abuse controls and wire
   EmailJS notification/acknowledgement; packages section still pending.
4. M5: latin-only font subsets, SEO/OG meta, a11y audit, budgets, lighthouse.

## 6. Maintenance convention

Any session that changes architecture, decisions, pipeline, brand assets, or
learning progress must update this file before ending. Keep it short and
factual; the brand brief owns brand truth, this file owns project state.
