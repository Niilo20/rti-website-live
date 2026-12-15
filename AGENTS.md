# AGENTS.md — RTI Website

This is the **repository-level working agreement for Codex**. Keep it practical and lightweight. Read `ROADMAP.md` before implementing a sprint chunk.

Mikko owns the GitHub repository. Wolfy is the authorized developer and technical reviewer and gives explicit **WOLFY APPROVAL** after human code review and manual QA.

## GitHub issue-driven tasks

GitHub Issues are the primary source of implementation task requirements.

When Mikko or Wolfy assigns an issue by number, such as "Implement Issue #92":

1. Interpret the number as an issue in this repository (`Niilo20/rti-website`), unless another repository is explicitly specified.
2. Read the actual GitHub issue, including its requirements, acceptance criteria and relevant references, before implementing.
3. Read `ROADMAP.md`, `AGENTS.md` and other relevant project documentation for context and constraints.
4. Implement only the assigned issue. If requirements are ambiguous or conflict with approved decisions, ask for clarification rather than guessing.
5. Follow the established branch, verification, PR and human approval workflow.

If the issue cannot be retrieved, report that limitation. Do not invent its requirements.

A short instruction such as **"Implement Issue #92"** is sufficient to initiate a task. The person assigning the issue does not need to repeat its description in the prompt.

Never merge a PR without explicit **WOLFY APPROVAL**.

## Goal and current scope

Build high-quality, accessible, responsive, search-friendly pages for **Rakennustyö Immonen**, using the client-approved design and real business content.

The homepage is the reference implementation. The owner-approved Phase 2 scope in `ROADMAP.md` includes `/palvelut` and `/referenssit`; implement only the assigned issue/task within that phase. Do not implement later Phase 2 sections or other pages unless explicitly assigned.

**Craftsmanship principle:** Use AI to reduce repetitive implementation work, not to reduce care. Understand the user-facing problem; make deliberate UX decisions; deliver simple, maintainable, thoughtful work rather than generic output.

## Technical foundation

- SvelteKit + Svelte 5, TypeScript, Tailwind CSS v4, pnpm.
- ESLint and Prettier are configured. Preserve their existing conventions.
- Use Svelte 5 conventions and idioms.
- The project includes `src/routes/+page.svelte`, `src/routes/+layout.svelte`, `src/routes/layout.css` and `vite.config.ts`.
- Verify the existing SvelteKit adapter and prerender configuration before changing deployment behavior. The intended production website is static.
- No Vitest, Playwright, TopHat runtime, CMS, backend or additional UI framework is required.

Use `pnpm` exclusively.

Standard validation commands:

```sh
pnpm check
pnpm lint
pnpm build
```

Do not assume these commands verify visual behavior or accessibility.

## Component architecture

Build the website using a clear, maintainable, component-based Svelte 5 architecture.

**Major visual sections must be implemented as separate components.** Route files should primarily compose these components rather than contain extensive presentation markup.

### Component organization

Use purpose-based organization under `src/lib/components/`.

Recommended structure:

```text
src/
├── lib/
│   └── components/
│       ├── layout/
│       │   ├── SiteHeader.svelte
│       │   └── SiteFooter.svelte
│       └── home/
│           ├── Hero.svelte
│           ├── ServicesPreview.svelte
│           ├── ReferencesPreview.svelte
│           └── AboutPreview.svelte
└── routes/
    ├── +layout.svelte
    └── +page.svelte
```

This illustrates the intended architecture, not an instruction to create every component immediately.

### Architectural responsibilities

- **Shared site components:** Header, footer and other genuinely site-wide elements belong in the shared layout (`src/routes/+layout.svelte`) so they can be reused across future pages.
- **Page-specific sections:** Hero, services, reference previews and similar sections belong in dedicated components.
- **Route files:** Handle page composition, page-specific metadata and route-level concerns.
- **Component ownership:** Each component should own its relevant markup, behavior and presentation.
- **Reusability:** Extract smaller shared components when reuse or clarity justifies it. Do not create abstractions solely for hypothetical future requirements.
- **Simplicity:** Avoid monolithic route files, excessive component nesting, unnecessary prop forwarding and premature generalization.

Prefer cohesive components with clear responsibilities over both oversized page files and excessive fragmentation.

When refactoring existing code into components, preserve visual behavior, accessibility, event handling, state management and responsive layouts.

Do not create components for future sprint chunks before those chunks are assigned.

## Tailwind CSS and styling conventions

**Tailwind CSS v4 utilities are the default approach for component styling.**

- Prefer Tailwind utilities for layout, spacing, sizing, typography, colors, borders, responsive behavior and interaction states.
- Use the established design tokens defined in `src/routes/layout.css`.
- Do not introduce arbitrary hex values in components or Tailwind arbitrary-value color expressions such as `bg-[#123456]`.
- Do not duplicate standard Tailwind utility functionality in custom CSS without a clear reason.
- Scoped CSS is appropriate for specialized styling that is materially clearer or more maintainable than equivalent utilities, such as complex gradients, pseudo-elements or unusual browser behavior.
- Keep global CSS focused on theme tokens, font declarations, base styling and genuinely shared utilities.
- Avoid moving ordinary component styles into global CSS merely to reduce component-level CSS.
- Reuse existing responsive breakpoints and design tokens where appropriate.
- Avoid excessively complex utility expressions when a small, clearly justified CSS rule would be easier to understand.

### Design token governance

- Reuse an existing semantic design token whenever it satisfies the visual requirement.
- Introduce a new token only when there is a meaningful design need not covered by the existing palette.
- Document new tokens in `docs/design/DESIGN.md`.
- Treat experimental colors or other visual changes as pending owner approval until visual QA is completed.
- Do not silently alter approved palette values.

**Consistency matters, but maintainability takes priority over maximizing Tailwind class usage.**

## Design and content authority

1. **Read `docs/design/DESIGN.md`** for the approved palette, typography, layout decisions and design references.
2. Follow the latest client-approved mockups, genuine assets, content and explicit owner decisions. If reference versions conflict, favor the most recent explicitly approved decision and flag meaningful uncertainty.
3. Do **not** invent a new visual identity, logo, photographs, testimonials, completed projects, business claims, contact information or final copy.
4. Approved direction: **Warm, Refined Craftsmanship**. Use the established brand tokens rather than inventing colors.
5. Typography: **Noto Serif** for headings and **Noto Sans** for body/UI. These supersede Libre Baskerville. Self-hosted font files are available under `static/fonts/`. Ensure required license notices are included before public distribution.
6. Branding: The client rejected the **RTI acronym logo**. Use the temporary full-name typographic wordmark until the final logo is approved. Do not treat the previously supplied acronym SVG as approved branding.
7. The approved evening terrace/pergola hero photography is available under `static/images/hero/`, including responsive AVIF, WebP and JPEG variants.
8. The current phone number `+358401231234` is a **temporary development placeholder**, not verified client contact information. Keep contact configuration centralized and replace the placeholder before publication.
9. Use factual, modest Finnish copy and genuine work photography. Do not substitute generic AI imagery or promotional filler.

### Homepage composition

The planned homepage structure is:

1. Shared site header
2. Hero
3. Four service previews
4. Four reference previews
5. About Mikko
6. Shared site footer

The hero uses the approved headline:

**“Rakennetaan parempaa arkiympäristöä.”**

The primary CTA is **“SOITA MIKOLLE”**.

Use the approved responsive composition, photo crops and latest owner-approved refinements documented in the design specification.

The header and footer belong to the shared site layout even though they appear in the homepage composition.

## UX, accessibility and frontend quality

- Use semantic HTML and a logical heading hierarchy; prefer native elements over custom widgets.
- Follow WCAG 2.2 AA-relevant practices: keyboard operability, visible focus, labels, sufficient contrast, meaningful image text alternatives, sensible focus management, accessible targets, zoom/reflow support and reduced-motion handling.
- Build responsive, content-led layouts; do not create a separate hardcoded design for each screenshot.
- Manually target **390px mobile**, **768px tablet portrait**, **1440px desktop** and **1920px wide desktop**, with **320px overflow/usability fallback** and checks between target widths.
- For the current hero implementation, also verify the experimental mobile proportions and **2400px outer width cap**, including behavior on ultrawide viewports such as 2560px and 3440px.
- Preserve the approved sticky-header behavior, active-page underline and accessible mobile navigation. Account for menu close/focus/scroll states and touch interaction.
- Five navigation labels are planned: ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS.
- Implement only routes explicitly assigned by the approved Phase 2 roadmap and current task. Keep unimplemented destinations clearly non-functional; do not create misleading links.
- Respect typography, line length, spacing, image crop, hover/focus/active states and readability. Subtle details matter when they serve the experience.
- Keep JavaScript and dependencies minimal. Prefer native browser capabilities and existing Svelte/CSS features.
- Optimize images with appropriate dimensions, formats and loading priority. Avoid unnecessary layout shift and motion.
- Never sacrifice readability or accessibility merely to match a fixed aspect ratio or screenshot dimension.

## SEO and content integrity

- Use Finnish page language and meaningful, unique homepage title/description, semantic content and crawlable text.
- Set canonical URL, Open Graph image and business metadata **only when their actual values are confirmed**; never fabricate them.
- Keep temporary phone numbers and navigation placeholders clearly identifiable as development-only values.
- Replace temporary contact information with verified destinations before publication.
- Respect the fact that this phase is **not** the launch of the complete multipage site.

## Implementation boundaries

- Implement only the **assigned sprint chunk** and its acceptance criteria from `ROADMAP.md`. Do not opportunistically build future chunks.
- Follow the component architecture and Tailwind-first conventions described above.
- Choose the simplest maintainable solution that meets the requirements.
- Do not add dependencies, new frameworks, automated test suites, CI machinery or additional agent/skill infrastructure without explicit owner approval.
- Do not use mandatory TDD. Automated browser testing is not required for this project; human code review and manual QA remain essential.
- Do not overwrite approved assets or reinterpret mockups to fit generic templates.
- When missing requirements or assets block faithful implementation, explain the exact gap and request an owner decision rather than silently inventing an answer.
- Preserve approved functionality and visual behavior when refactoring existing components.

## Git, verification and handover

1. Work on a focused feature branch; create a pull request targeting `main`. Never commit directly to `main`.
2. Before opening or updating a PR, run `pnpm check`, `pnpm lint` and `pnpm build` for code changes. If a command cannot be run or fails, report that accurately; do not claim success.
3. Describe the implemented chunk, files/behavior changed, commands run, responsive/manual checks actually completed, notable decisions and remaining issues.
4. Request **human code review and manual QA**. Wolfy reviews the change and gives explicit **WOLFY APPROVAL** before merge. Seek explicit approval before expanding scope.
5. Do not mark a chunk complete simply because code compiles. Visual fidelity, content accuracy, accessibility and real interaction behavior must be reviewed.
6. When making structural refactors, clearly identify moved components and confirm that behavior and page composition remain unchanged.

## Code review priorities

Flag unintended scope expansion, deviations from the approved design, inconsistent component architecture, unnecessary custom CSS, missing design tokens, missing or misleading content, inaccessible interactions, broken navigation, regressions at reference widths, excessive dependencies and unsupported claims that QA was completed.

Favor specific, actionable findings over process ceremony.

## Current data and reference-image conventions (owner decision, 2026-11-12)

- Keep simple page content arrays/types under `src/lib/utils/`: `services.ts` and `references.ts`. The first task extracts the existing Services array **without changing anything visible or interactive**.
- For a real reference project, store images in `static/images/references/gallery/<project-slug>/thumbnail/` and `static/images/references/gallery/<project-slug>/full-size/`. Use explicit paired paths and meaningful alt text in the typed reference data, not automatic folder scanning.
- `full-size/` is the **folder name**; a TypeScript `full` property may point to a file there.
- Referenssit uses the same warm palette/spacing/hero treatment as Palvelut, but places a **small thumbnail gallery on the left** and project text on the right on desktop, without alternating positions. Start around 1/3 gallery and 2/3 text; adjust only through owner visual review. Thumbnail click opens a project-scoped, accessible lightbox.
- No invented projects/photos/copy and no automatic implementation of older roadmap proposals for a project index or separate detail pages. See the dated Phase 2E section of `ROADMAP.md` and References section of `docs/design/DESIGN.md`.

**Gallery folder clarification (13 November 2026):** Existing homepage reference assets remain in their current locations under `static/images/references/`; new project `thumbnail/`/`full-size/` pairs belong in the `gallery/` subfolder. Do not reorganize old homepage reference files in Issue #32. Confirm actual asset presence and matching pairs before adding references to the data array.
