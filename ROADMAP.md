# RTI Website — Development Roadmap

**Status:** Six prerendered pages, including `/saavutettavuusseloste`, are live on Cloudflare Workers Static Assets at `https://rakennusimmonen.fi`. The December refinements are merged and the example testimonials have been removed. The indexing release removes `noindex` from the five primary pages; the accessibility statement and error pages retain it. Production remains unchanged until the approved deployment.

**Current scope:** Prioritize the production indexing release ahead of the remaining accessibility refinements in PR #4. Verify production indexing and URL settings after the approved deployment.

**Development method:** Codex implementation → pull request → human code review and manual QA → explicit **WOLFY APPROVAL** → merge

## Release preparation and owner gates

- Cloudflare Workers Builds uses `main` from Mikko's production repository, [`Niilo20/rti-website-live`](https://github.com/Niilo20/rti-website-live), for the Worker `rti-website-live`. The original development repository [`Niilo20/rti-website`](https://github.com/Niilo20/rti-website) holds historical issues such as [#111](https://github.com/Niilo20/rti-website/issues/111), which introduced the branded 404 pages and corrected the References meta description. Wolfy continues as the authorized developer and technical reviewer.
- **Owner verified** — Cloudflare nameserver migration is complete and the apex domain is active and connected. Apex HTTPS returns HTTP 200. The Cloudflare Redirect Rule for `www` and Always Use HTTPS each return HTTP 301 and preserve the path and query parameters.
- **Pending** — Confirm that non-production branch builds cannot deploy to the apex custom domain. After an approved production deployment, verify that public `workers.dev` and preview/version URLs no longer serve the site. The [deployment and rollback runbook](README.md#cloudflare-workers-static-assets) covers build settings, preview isolation and hosted checks. Human review, manual QA and explicit WOLFY approval remain required before merging the indexing release and triggering deployment.
- Wolfy confirmed business ID `1618341-1` on 8 December 2026. [PR #110](https://github.com/Niilo20/rti-website/pull/110) removed the example testimonials. Font provenance and license verification are complete in [#79](https://github.com/Niilo20/rti-website/issues/79), and the [font record](static/fonts/README.md) documents the bundled OFL notices. [#78](https://github.com/Niilo20/rti-website/issues/78) still tracks Mikko and Wolfy's final approval of copy, service area, contact details and photo publication rights.
- [#83](https://github.com/Niilo20/rti-website/issues/83) and [#84](https://github.com/Niilo20/rti-website/issues/84) retain hosted canonical, slash and `.html` redirect, 404, sitemap, robots and social preview verification. The accessibility statement stays out of the five-entry sitemap pending the final indexing decision in [#86](https://github.com/Niilo20/rti-website/issues/86), which also retains final wording and feedback-channel approval.
- [#33](https://github.com/Niilo20/rti-website/issues/33) tracks final Palvelut and Referenssit integration QA. [#85](https://github.com/Niilo20/rti-website/issues/85) tracks performance measurement. Record owner browser/device, keyboard and contact-action QA before public release.

## Purpose

Build the Rakennustyö Immonen homepage as the reference implementation for the website's visual language, responsive behavior, accessibility, SEO foundations and code quality. Use the homepage as the established reference while extending the site with independently reviewable pages.

**Hopping Wolf principle:** AI removes repetitive technical burden so we can concentrate on the real problem, user experience and thoughtful craftsmanship. Working code is the starting point, not the definition of a finished product.

The original sprint plans and pre-launch audit are retained below as historical context. The current release gates above supersede earlier implementation status. No TopHat orchestration, mandatory TDD, Vitest or Playwright is required.

## Design authority and prerequisites

Use the latest **client-approved** RTI designs, content and original assets as the implementation authority. Before beginning visual implementation, add or otherwise make these materials available to the coding agent in the working project, and confirm which versions are final. They are **not part of the freshly initialized repository yet**.

Known approved direction and homepage requirements:

- **Visual direction:** Warm, Refined Craftsmanship; earthy palette, restrained plum accents, dark header (previously approved as `#232213`).
- **Typography:** Noto Serif for headings and Noto Sans for body/UI (the later approved choice supersedes earlier Libre Baskerville references).
- **Logo:** Rakennustyö Immonen spelled out; do not reintroduce the rejected RTI acronym as a wordmark. Confirm the approved full-name logo asset.
- **Home section order:** Header → Hero → Services (4 cards) → References (4 previews) → About Mikko → Footer.
- **Hero direction:** Approved evening terrace/pergola photograph, left-side readability gradient, heading “Rakennetaan parempaa arkiympäristöä.” and plum CTA “SOITA MIKOLLE”. Use approved final copy/asset when available.
- **Global navigation labels:** ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS. These are the eventual multipage navigation structure, **not** authorization to build those pages now.
- **Voice and content:** Grounded, factual Finnish copy and genuine work photography; avoid unsupported claims, generic AI-written sales slogans and invented client references.

If approved materials are unavailable or contradict one another, flag the gap for a human decision instead of generating a new design. Do not invent final logo, photographs, copy, business contact information or destination URLs.

## Responsive reference targets

| Viewport width | Intent                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------- |
| **390px**      | Primary mobile design; compact header and accessible mobile menu                                                |
| **768px**      | Tablet portrait layout                                                                                          |
| **1440px**     | Primary desktop reference (initial viewport height 900px; page scrolls)                                         |
| **1920px**     | Wide desktop with intentionally centered content (approx. 1360px maximum container, subject to approved design) |

These are **manual QA checkpoints, not fixed CSS breakpoints**. Design fluidly between sizes, check 320px as a minimum usability/overflow fallback, and inspect intermediate widths where layout or navigation changes.

## Phase 1 — Homepage sprint chunks

### 1. Foundation and approved design inputs

Tasks:

- Confirm the final mockups, design decisions, Finnish content and actual RTI assets are accessible to Codex.
- Establish reusable, minimal design tokens for colors, fonts, spacing and layout based on the approved references.
- Confirm the homepage's semantic structure and the plan for shared header/footer without overengineering component abstractions.
- Replace the starter's `adapter-auto` setup with an appropriate static prerender configuration when implementation begins; the fresh project currently configures its adapter in `vite.config.ts`.
- Agree how the five navigation labels are represented **before** the other four routes exist; do not ship dead or misleading links.

**Acceptance:** Design/source gaps are identified; foundation choices are consistent with approved references; the project remains minimal, and `pnpm check`, `pnpm lint`, `pnpm build` pass after configuration changes.

### 2. Header, navigation and hero

Tasks:

- Build the approved full-name branding and five-label navigation presentation, current-page underline and keyboard-visible focus states.
- Implement the sticky desktop header with its intended larger-to-compact scroll behavior.
- Implement the 390px mobile header (reference height approximately 64px) and accessible menu overlay; handle focus, close behavior and page scrolling carefully.
- Build the hero with approved photograph, responsive crop, readable gradient, headline, intro and telephone CTA once the actual number is confirmed.

**Acceptance:** Appearance is faithful at 390/768/1440/1920; navigation/menu is keyboard- and touch-usable; no invented or broken link targets; hero copy remains readable over the photograph and with text zoom.

### 3. Homepage content and footer

Tasks:

- Implement four responsive service cards with meaningful headings and approved copy. Use the editorial introduction-left / four-cards-right composition on wide desktop, introduction left / 2 × 2 cards right on smaller desktop, a 2 × 2 grid on tablet, and a single column on mobile, following the Issue #23 refinement in `docs/design/DESIGN.md`. Confirm all four real service categories and their descriptions with the client; do not invent a fourth offering.
- Implement four references previews with supplied real project imagery and appropriate image descriptions.
- Implement the About Mikko section using approved content and imagery.
- Complete the footer with factual business/contact details and valid actions when supplied.
- Reuse simple components only where repetition warrants them.

**Acceptance:** Correct section order and hierarchy; content is genuine and accurate; responsive images do not distort or unexpectedly crop important subjects; no filler copy, placeholder references or dead interactions are presented as finished.

### 4. Responsive refinement and craftsmanship

Tasks:

- Compare implementation side by side with approved designs at the four reference widths and inspect intermediate widths/320px fallback.
- Refine spacing rhythm, line wrapping, typography, image crops, card behavior, visual hierarchy and header transitions.
- Review hover, focus, active and menu states, touch targets and reduced-motion behavior.
- Check that responsive decisions serve actual usability rather than merely matching screenshots.

**Acceptance:** No unintended horizontal scrolling, clipped controls or visual regressions; differences from mockups are intentional and documented for human review.

### 5. Homepage acceptance: accessibility, SEO, performance and manual QA

Tasks:

- Review WCAG 2.2 AA-relevant basics: semantic landmarks/headings, labels, keyboard support, visible focus, contrast, image alternatives, zoom/reflow and motion preferences.
- Verify Finnish language metadata, useful title/description, crawlable text, sensible heading hierarchy and real social-sharing metadata only when assets/URLs are known.
- Review image formats, dimensions, lazy loading (except critical hero treatment), font loading, layout stability and unnecessary client-side JavaScript.
- Run `pnpm check`, `pnpm lint` and `pnpm build`; inspect the rendered homepage manually at 390/768/1440/1920, 320px and meaningful intermediate widths.
- Record findings in the PR, resolve blocking issues and obtain human review/QA approval.

**Acceptance:** Automated checks pass; accessibility, responsive and content checks have documented human results; no unresolved blocking issues; owner approves the homepage as the reference implementation.

## Completion and PR contract

- Complete **one focused sprint chunk at a time**, normally in one feature branch and PR.
- The PR description states the scope, relevant decisions, commands run, manual checks actually performed and outstanding issues. **Never claim manual/browser checks were performed if they were not.**
- Human reviews code and rendered UI, requests changes when needed and explicitly approves before merge.
- A passing build is **not** proof of visual fidelity, usability or accessibility.
- This phase approves a **homepage reference**, not a fully released multipage website. Navigation to future pages must not be presented as working until those pages exist.
- Phase 2 was explicitly requested by the owner after the homepage visual baseline was accepted for continued development (without declaring all homepage content or QA complete).

## Phase 2 — Palvelut and Referenssit (owner-approved direction, 2026-11-03)

### Goal and design contract

Implement two **dedicated routes** using one-page, vertically scrolling layouts: `/palvelut` and `/referenssit`. Preserve the existing shared header/footer, Warm Refined Craftsmanship styling, Noto typography, centered content widths, and responsive behavior. Each page item is a **separate full-width section**, with alternating existing warm background tokens like the homepage. No individual service or project-detail routes are needed in this phase. Do not fabricate client-approved content, project facts, contact data, or photography.

The homepage is a working visual baseline, **not final publication approval**. Outstanding content approvals in Issue #4 and release/QA checks in Issue #6 remain open. Phase 2 work must not accidentally publish the unfinished site; review existing `noindex` behavior at integration time.

### Phase 2A — Shared route and section foundations

- Implement the two explicit SvelteKit page routes and correct active-navigation state; remove dead-link behavior **only for routes that really exist**. Keep Mikko/Yhteys destinations guarded until built.
- Reuse established layout primitives/tokens; avoid a new page builder or generic component architecture. Plan visible heading hierarchy, alternating section surfaces, sensible scroll landmarks and responsive image placement.
- Confirm the route integration works with static prerendering and browser back/forward navigation.

### Phase 2B — Palvelut: four consecutive service sections

- Add a compact page introduction followed by exactly four service sections, in this order: **Remontit**, **Rakentaminen**, **Korjaukset**, **Terassit & pihatyöt**.
- Alternate existing warm background colors between successive sections. Provide adequate visual separation, editorial headings, useful client-approved text and appropriate genuine photos **only if available**; clearly mark approval gaps in development documentation, not as invented final claims.
- A simple image-and-copy composition may alternate image side on desktop and stack gracefully on mobile. Avoid unnecessary service jump-navigation or separate service pages.
- End with one clear, verified contact CTA when contact data and destination are known; do not create fake clickable actions.

### Phase 2C — Referenssit: browsable single-page project collection

- Add a page introduction, then one section **per real project** with alternating warm backgrounds, meaningful project heading, factual description (when approved), and real project photography. Start with the four existing reference projects; do not invent projects or details.
- Use a compact **on-page project index** (names linked to anchored project sections) to make a longer list practical. Native anchors must work without JavaScript, with stable unique IDs and appropriate scroll offset below the sticky header. Provide an unobtrusive “Takaisin kohdeluetteloon” return link where useful. An index is navigation, not filtering; do not implement category filters until warranted by actual project volume/metadata.
- Each project section can contain a restrained accessible multi-photo gallery **only where real assets exist**. Preserve image ordering, alt text, sizes, aspect ratios, loading efficiency and responsive behavior. Choose the simplest usable gallery interaction (or an accessible non-interactive image grid) based on the actual media and user QA; do not build a carousel engine or lightbox without a validated need.
- Scale gracefully beyond four projects through an explicit, maintainable project-data structure; avoid unnecessary CMS or database work.

### Phase 2D — Integrated QA and release readiness

- Test widths 320, 390, 768, 1024, 1440, 1920px and meaningful intermediate sizes; no overflow, clipped sticky-header targets or misleading affordances.
- Verify semantic headings/landmarks, keyboard navigation, visible focus, alt text, reduced motion, appropriate contrast, scroll anchors and browser history.
- Verify real navigation from header/homepage previews to the implemented destinations; only convert placeholder `LUE LISÄÄ` actions into functional links when the destinations are appropriate. Preserve existing accessible behavior otherwise.
- Run `pnpm check`, `pnpm lint`, `pnpm build`, `git diff --check`; document browser QA accurately, complete human review and approval before merging. Publication readiness is a later explicit decision after outstanding content/QA blockers are resolved.

### Delivery order and issue isolation

1. Shared route/navigation and section foundations.
2. Palvelut one-page service sections.
3. Referenssit one-page project sections and project data.
4. Referenssit on-page project index/anchor navigation.
5. Referenssit project image presentation/gallery, scoped to verified assets and a simple accessible solution.
6. Cross-page integration and manual QA.

Each task should have a narrow branch/PR targeting `main`, with explicit owner approval before merging. Dependent tasks may wait for their predecessor; keep documentation and asset approval gaps visible. Avoid treating the roadmap itself as approval to implement all tasks in a single PR.

## Phase 2E — Current owner-approved References implementation plan (2026-11-12)

**This section supersedes conflicting earlier Phase 2B/2C gallery, ordering, and project-index suggestions.** The present Palvelut page is already implemented; its actual layout/content and the owner's latest decisions are authoritative, not the historical service ordering above.

### Task 1 — Behavior-preserving Services data extraction

- Move the existing `services` array from `src/lib/components/services/ServiceSections.svelte` into `src/lib/utils/services.ts` and import it into the component.
- Preserve the **current** service names/order, IDs, copy, alt text, image bases, image-side behavior, styling, section colors, responsive layout and navigation without alterations. Do not reintroduce the obsolete Phase 2B service order.
- Keep types close to their data; no new generic content infrastructure, CMS or backend.
- Verify no visual or functional differences before proceeding to the References work. This is its own focused PR/approval.

### Task 2 — References data model and image convention

- Store typed reference records in `src/lib/utils/references.ts`. Each real project has a stable `id`/slug, title, factual description, optional location/highlights, and an ordered array of images.
- Each image explicitly provides a `thumbnail` path, a `full` path (the **data property** name, not the folder name), and meaningful `alt` text. Do not infer image content from filenames or automatically scan folders.
- One project directory per reference at **`static/images/references/gallery/<project-slug>/`**, containing **`thumbnail/` and `full-size/`**. The `gallery/` level separates full project galleries from existing homepage reference images and other legacy assets directly under `static/images/references/`. Matching filenames (e.g. `01.webp` in both folders) identify the paired assets.
- Baseline assets: thumbnails around 400 × 300 (4:3); lightbox images up to approximately 1920px wide, never upscaled. Prefer optimized WebP and confirm real file availability. Dimensions/quality are guidance, not requirements to distort originals.
- Add only genuine Mikko-provided project photographs and confirmed claims; do not fill incomplete references with fabricated project facts or stock/AI imagery. No hard-coded requirement for four projects.

### Task 3 — Referenssit route and visual implementation

- Use the current Palvelut page and the owner's **2026-11-12 wide desktop References mockup** as visual direction, with the _real_ palette/fonts/brand/navigation from the live Palvelut page taking priority over any incidental image-generation inaccuracies. Mockup is a review artifact, not runtime imagery.
- Same dark header, warm cream/sand **alternating section backgrounds**, centered content width, font pair, section rhythm and restrained plum accents as Palvelut.
- Dedicated References hero with the Palvelut hero's responsive behavior, left readability gradient, desktop 1600 × 550 and mobile 600 × 450 photo variants. Use `static/images/hero/references-hero-desktop.*` and `references-hero-mobile.*` only when approved real imagery exists. Keep the hero separate from project data.
- Each reference gets one full-width section. **Never alternate the columns:** on desktop a compact **thumbnail grid on the LEFT**, project information on the RIGHT, starting near a 1/3 gallery : 2/3 copy layout as the current visual baseline (adjust after human browser QA). This left/right arrangement **supersedes** the earlier right-hand gallery and 1/3 copy : 2/3 gallery proposals.
- Thumbnails remain visibly small in a responsive grid (initially 2 columns) with consistent approximately 4:3 crops, subtle corner radius and existing shadow treatment; a project may have any reasonable number of images.
- On narrow viewports, stack project heading/description and gallery into an accessible reading order; choose exact breakpoint/order by real-device/browser QA, not blindly from the mockup.
- Thumbnails open an **accessible lightbox** displaying the paired `full-size/` asset uncropped, with previous/next restricted to the selected project's photographs, Escape/close behavior, keyboard controls, focus management/return, useful labels and no unnecessary third-party dependency.
- No individual reference detail pages, filter system, project CMS or mandatory on-page index/“Takaisin kohdeluetteloon” navigation. Reconsider only with explicit owner request if the project count warrants it.
- End with a restrained contact CTA using only verified destinations/copy.

### Reference gallery asset import (owner update, 2026-11-13)

- The owner prepared 11 project galleries using the separate WookleDoo batch utility. Assets are delivered in PR #52: 118 WebP files forming 59 matching `thumbnail/` + `full-size/` pairs. Confirm PR #52 is merged into `main` before implementation. The singular `thumbnail/` is the actual exporter output and the approved convention for this project.
- Do not automatically relocate or rename the pre-existing homepage reference images or sibling folders. Their paths may already be used by the homepage. Consider a separate, behavior-preserving homepage asset cleanup **after** the gallery works, with all imports/paths updated together.
- Inspect the exact real filenames and nested `thumbnail/`/`full-size/` pairs before populating `references.ts`. Project titles/descriptions/locations still require factual confirmation; filenames are not authority for claims.

### QA, dependencies and approval

1. Services data-only refactor with independent verification and owner review.
2. References records, asset pairs, route hero/sections and lightbox. Split into focused PRs if useful; do not fabricate missing client imagery or implement unapproved placeholders as factual work.
3. Verify `pnpm check`, `pnpm lint`, `pnpm build`, `git diff --check` for code changes; manual QA at 320/390/768/1024/1440/1920px plus intermediate widths, lightbox keyboard/focus/touch, image loading, and preservation of Palvelut.
4. Owner reviews and explicitly approves each PR before merge. Keep existing `noindex`/launch restrictions until publication is separately approved.

## Phase 2F — Client-requested refinements and pre-launch checks (2026-11-18)

**Status:** Planned following the 18 November 2026 meeting with Mikko; no implementation or publication approved by this roadmap edit.

**Decision precedence:** This section supersedes earlier homepage _four reference previews_ and _services introduction + cards_ layouts, as well as the References page's _one section per individual project_ arrangement. Earlier phase descriptions remain above as implementation history, not instructions to restore superseded layouts. Keep existing approved brand, component boundaries, responsive behavior, image handling, and accessibility unless a task below explicitly changes them. The dedicated `/palvelut` page is **not** being redesigned by these homepage decisions.

### Task 1 — Homepage: simplify Palvelut and redesign Referenssit

- **Home Palvelut:** Show only the existing four service cards; remove the visible introductory text block from this homepage section. Keep the four current services, card content, link targets, icons, hover/focus states, and responsive behavior. Maintain a meaningful semantic label/heading for assistive technology without adding an unapproved visible introduction.
- **Home Referenssit:** Remove the existing four reference cards. Replace them with a single genuine, owner-selected project photograph and an image/text **split layout** in the same visual language as the editorial sections on `/palvelut`. Stack accessibly on smaller screens; settle exact image side/ratio, spacing, and crop through owner visual QA rather than assuming an old mockup is authoritative.
- Move the **existing homepage Palvelut introductory copy** into the new Referenssit split section rather than duplicating or inventing copy. Review the heading/eyebrow semantics in their new context with the owner before approving final presentation.
- Include a clear button/link labeled **“Tutustu referensseihin”** pointing to `/referenssit`. Ensure keyboard focus visibility and useful mobile touch size.
- Use real approved assets; do not generate substitute photos or alter unrelated homepage sections.

**Acceptance:** The homepage Palvelut section displays only four cards; Referenssit displays one approved photograph, the relocated introduction, and one working CTA. Review at mobile, tablet, desktop, and intermediate widths; preserve keyboard use, reading order, image integrity and site design tokens.

### Task 2 — Referenssit: regroup photographs into four named sections

Replace the current individual-project section headings/grouping with **exactly four category sections**, in this order:

1. **Rakentaminen**
2. **Remontit ja korjaukset**
3. **Terassit ja ulkorakennukset**
4. **Saunat**

- The **owner** will manually select/reassign the photos, rename/organize the folders, and commit the final assets. **Dingu must not move, rename, generate, or regenerate photographs.** Wait for the owner's updated assets and use their actual folder names, not guessed slugs.
- Retain the established root **`static/images/references/gallery/`** with matching **`thumbnail/`** and **`full-size/`** image pairs inside the owner-supplied category folders. Update `src/lib/utils/references.ts` (or the simplest existing data representation) to match the actual category structure and file paths. Do not infer facts or alt text from filenames alone.
- Keep the existing References page's overall visual structure and functioning thumbnail navigation, lightbox, group-scoped previous/next behavior, focus management, keyboard controls and responsive layout. Change only what is necessary to reflect the four categories and their images; do not add filters, new detail routes or a new gallery system.
- Existing project-specific names and provisional descriptions are not approved new category descriptions. Reuse confirmed copy only; seek owner approval before presenting new factual text.

**Acceptance:** All four headings display in order, each group contains exactly its owner-selected matching image pairs, no broken image paths remain, and each gallery/lightbox works with keyboard, touch, and mobile layouts.

### Task 3 — Saavutettavuusseloste page

- Add a dedicated Finnish accessibility-statement page at **`/saavutettavuusseloste`**, linked from the **footer**, not the primary site navigation.
- Base the statement on an **actual accessibility review**. Describe assessed accessibility status, any known shortcomings, the available feedback contact method, and the preparation/update details accurately. Do not claim full WCAG compliance or legal certification without evidence.
- Check whether a statutory accessibility-statement duty applies before making any legal-obligation claim; a voluntary factual statement is acceptable. Use only verified RTI contact details.

**Acceptance:** The page is readable, accessible, linked from the shared footer, and accurately reflects the recorded audit and real feedback channel. Review wording with the owner before publication.

### Task 4 — Favicon: integrate owner-created SVG and PNG

- The owner will supply **`favicon.svg`** and **`favicon-96x96.png`** (96 × 96). These two files are the approved initial set; **do not** add `.ico`, Apple touch, or PWA variants without a demonstrated need or owner request.
- Place the supplied assets in `static/` and wire both in the shared document head (e.g. `src/app.html`). Use the PNG fallback and SVG primary icon without conflicting or duplicate favicon declarations.
- Check legibility, spacing, and contrast in the browser tab at **16 × 16** and **32 × 32** rendered sizes, including a browser that uses the PNG fallback. Do not redesign the approved logo artwork.

**Acceptance:** Both assets load correctly site-wide; favicon displays clearly at common browser tab sizes; no missing-path or duplicate-head issues.

### Task 5 — Site-wide SEO review before launch

- Audit **all existing routes** for unique, relevant Finnish page titles and meta descriptions; meaningful semantic headings, crawlable text, useful image alternatives, and internal navigation/linking.
- Review canonical URLs, sitemap and robots/indexing behavior, Open Graph/social preview metadata, structured business data **only where verified facts and production URL/assets are available**, and any remaining provisional content/contact details.
- The project currently uses development **`noindex`**. **Do not remove it or publish/index the site** as part of the review; lifting the restriction requires separate explicit owner launch approval.
- Record findings, distinguish already-satisfied items from gaps, and implement fixes in appropriately scoped follow-up PRs. Coordinate with accessibility/performance checks without assuming one automated test proves SEO quality.

**Acceptance:** A recorded route-by-route SEO check identifies and resolves launch-blocking issues (or keeps them explicitly open); no invented metadata or premature indexing.

### Task 6 — Homepage: anonymous testimonial concept (owner proposal, 2026-11-19)

**Purpose:** Give Mikko a concrete visual prototype of a trust-building testimonials section without exposing any customer's identity. Mikko has **not yet approved real testimonials or any quotation for publication**. The owner's plan is to show him the design with **two clearly labeled example quotations**, then ask him to obtain authentic approved feedback if he likes the idea.

- Place the section **immediately after the homepage Referenssit section** and **before the homepage "SEURAAVA ASKEL — Keskustellaan tarpeestasi" contact CTA**. Intended homepage flow: Hero → Palvelut → Referenssit → Asiakkaiden kokemuksia → contact CTA → Footer.
- Use a restrained, responsive presentation consistent with the established warm RTI palette and typography; two simple, readable testimonial cards or quotations are sufficient. No carousel, star ratings, stock portraits, invented customer identities, CMS, backend or extra dependency.
- Suggested section label: **ASIAKKAIDEN KOKEMUKSIA**; suggested heading: **Mitä asiakkaat kertovat**. Final copy and design remain subject to owner/Mikko approval.
- Show **exactly two development-only example quotations** for prototype review, such as:
  1. "Työ valmistui sovitussa aikataulussa, ja yhteydenpito sujui hyvin koko remontin ajan."
  2. "Työn etenemisestä oli helppo sopia, ja lopputulos vastasi odotuksia."
- Both quotations are **fictional examples, not actual customer feedback**. Display a **prominent visible notice** near the testimonials (for example **"Esimerkkipalautteita – eivät oikeita asiakasarvioita"**) and label example status clearly; do not imply verified customers, publish unattributed invented praise as authentic, or add source/type labels that pretend to be factual.
- Respect Mikko's privacy requirement: **no names, initials, photographs, precise locations, addresses or other identifying information**. Even later, don't pair quotations with identifiable project details without reviewing indirect identifiability. Collect genuine feedback, explicit publication permission, and final wording approval before any public launch; keep private evidence out of the repository.
- Keep the demonstration within the current development/noindex safeguards; **real customer quotations must replace the examples or the testimonial section must be removed/hidden before publication**. A reviewer should never confuse placeholder text for authentic social proof.

**Acceptance:** Two legible, visibly marked example testimonials appear after Referenssit and before the contact invitation, with responsive/mobile/keyboard/zoom checks. Owner can show the mockup to Mikko; the section is not approved for public release until real consented feedback replaces the examples.

### Task 7 — Homepage: Palvelut eyebrow and contact invitation (owner direction, 2026-11-19)

- Above the four homepage service cards, display a small uppercase **"PALVELUT"** eyebrow styled like the existing **"SEURAAVA ASKEL"** label on the dedicated Palvelut page. Keep the accessible section heading; do not restore the removed long services introduction.
- Add the existing **"SEURAAVA ASKEL — Keskustellaan tarpeestasi"** contact-invitation section **after the testimonial section and before the footer** on the homepage, reusing the dedicated Palvelut page's design/markup where sensible.
- Include a **"Soita Mikolle"** button styled using the site's existing CTA system. Use a real `tel:` link **only after Mikko's phone number has been verified**; the current development phone number is provisional and must not be presented as confirmed contact information.
- Preserve the existing dedicated Palvelut page and avoid an unnecessary generic page-section abstraction.

**Acceptance:** The services eyebrow provides a clear visual label without the old introduction; the homepage invitation follows the two demo testimonials and offers the approved contact action once real contact data is available. No placeholder phone number is silently treated as verified.

### Delivery and dependencies

1. Track the homepage redesign, References category regrouping, accessibility statement, favicon integration, SEO review, anonymous testimonials prototype, and homepage contact invitation as **separate focused tasks/PRs** where practical. Do not implement everything in one sweep.
2. The References regrouping depends on the owner finishing and committing the **manual photo/folder organization**; homepage imagery and favicon integration depend on supplied approved assets. Accessibility statement content depends on actual audit findings and verified contact details.
3. Run relevant checks (`pnpm check`, `pnpm lint`, `pnpm build`, `git diff --check`) for code changes. Perform and report real responsive/manual accessibility QA rather than claiming browser checks that were not performed.
4. Keep existing `noindex` and all pre-launch safeguards. Require **WOLFY human review and explicit approval** before merging any implementation PR; this roadmap update alone does not authorize publication.

## Phase 2G — Pre-launch audit remediation and release gates (2026-11-19)

**Authority:** Site-wide audit in `docs/audits/2026-11-19-sitewide-seo-accessibility.md` (Issue #75, merged PR #76). This phase operationalizes its findings; it does **not** replace earlier approved design/content decisions, certify WCAG compliance, or authorize publication. The latest implemented code and client decisions take precedence over historical phase descriptions.

**Baseline:** All five implemented pages prerender and build successfully. SEO and accessibility audits were static/source/asset reviews with local HTTP checks; real browser, assistive-technology, zoom, and Core Web Vitals measurements remain outstanding. Do not turn untested risks into asserted defects.

### 2G.1 — Publication blockers and client decisions (P0)

- **CROSS-01 / SEO-01 — Content and permissions (Mikko + Wolfy):** Obtain final approval for service/area descriptions, references, contact and other provisional copy, photos and publication rights. The example testimonials have been removed and the business ID has been confirmed. Correct remaining unfinished notices and route descriptions only against approved facts.
- **CROSS-02 — Font licensing (complete):** The corresponding original OFL notices ship with the static build, and the recovered source package established provenance for the bundled Noto fonts. See the [font record](static/fonts/README.md).

**Gate:** Record the remaining owner and client approvals before public launch.

### 2G.2 — Confirmed accessibility/data issues (P1)

- **A11Y-01 — Current route state:** Fix header, mobile navigation and footer `aria-current`/current-link styling in prerendered HTML while preserving correct hydrated navigation, back/forward and `resolve()` destinations. Verify on all five routes.
- **A11Y-02 — Gallery image alternatives:** Compare all **59** full-size/thumbnail pairs to the actual descriptions in `src/lib/utils/references.ts`; correct confirmed mismatches only. The audit noted `rakentaminen/04.webp` and `saunat/05.webp`. Validate lightbox captions and thumbnail button labels; do not change images or invent project facts.
- **A11Y-03/04/05 — Real rendered accessibility QA:** Owner/tester executes keyboard, screen-reader, responsive/zoom, focus/contrast, touch-target, reduced-motion, mobile dialog, carousel and lightbox checks on representative browsers/devices. Include first/last/odd-numbered gallery cases, focus restoration and suspected dialog backdrop interaction. Run automated axe/Lighthouse scans if available but do not treat a clean automated scan as certification. Only create defect fixes for reproduced failures.

**Gate:** Record test environment, results and remaining limitations; do not claim full WCAG 2.2 AA compliance without sufficient evidence.

### 2G.3 — Search visibility and hosting preparation (P1–P2)

- **SEO-02 / SEO-01 — Domain, canonicals and metadata ([#83](https://github.com/Niilo20/rti-website/issues/83)):** Wolfy confirmed registered domain `rakennusimmonen.fi` and prefers `https://rakennusimmonen.fi` (without `www`). **Do now:** add absolute self-referencing canonical tags for the five implemented routes using a single reusable production origin; review route titles/descriptions and change only verified inaccuracies or copy approved by Mikko. Preserve `noindex`. **At Cloudflare deployment:** configure and verify HTTPS/`www`, slash and `.html` alias redirects, and actual 404 responses. Do not claim hosted behavior from preview tests. Keep #83 open until these deferred checks are verified.
- **SEO-03 — Sitemap and robots pointer ([#84](https://github.com/Niilo20/rti-website/issues/84)):** **After #83 establishes canonical URL definitions, prepare now** a minimal `/sitemap.xml` containing exactly `/`, `/palvelut`, `/referenssit`, `/mikko`, `/yhteys` under the same production origin, plus a `robots.txt` sitemap reference. Keep `noindex`; do not submit the sitemap before explicit publication approval. Omit invented `lastmod`, `changefreq`, `priority` and nonexistent routes. Confirm actual served XML/robots after Cloudflare deployment.
- **SEO-04 — Social metadata ([#84](https://github.com/Niilo20/rti-website/issues/84)):** Review Open Graph title/description/URL/image only with verified content and an owner-approved genuine sharing image; do not hold up the sitemap for an unapproved asset. Test hosted previews at deployment; evaluate whether X/Twitter metadata adds value. Keep #84 open while this work or hosted verification remains.
- **SEO-05 — Optional structured business data:** Only after Mikko verifies publishable identity, area, contact and other relevant fields, decide whether minimal LocalBusiness JSON-LD is worthwhile. No invented address, opening hours, rankings or review schema.
- **SEO-06 — Performance measurement:** Measure real initial page loads, fonts, layout stability, image delivery, LCP/INP/CLS where possible. Consider subsetting heavy Noto assets only if evidence supports it, retaining Finnish characters and license requirements.

### 2G.4 — Accessibility statement and launch verification (P2)

- **CROSS-03 — Accessibility statement:** First establish whether statutory obligations apply and what standard/statement is appropriate. Finish the actual rendered accessibility assessment. Then prepare a factual Finnish `/saavutettavuusseloste` with assessor/method/date, known limitations, approved feedback contact and a footer link. Do not assert full compliance or statutory duty from assumptions.
- **Release gate:** Obtain final client copy and photo permission, resolve any critical usability problems, verify the approved production domain and metadata on the host, check all six routes and responsive states, and review the accessibility statement decision. **Keep `noindex` until a separate, explicit WOLFY publication approval**. Remove it only in a separately scoped launch PR, then verify generated HTML and response headers before any indexing or sitemap submission.

### Implementation and issue discipline

Use one focused GitHub issue/PR for each confirmed fix or bounded preparation task; combine overlapping SEO and accessibility work without duplicate tickets. Client approvals and manual/browser testing must be tracked as such—not assigned to an agent as if they were code changes. Dependencies are real: domain before canonical/sitemap, approved content before final metadata, tested accessibility before an honest statement, and measurements before font optimization. Dingu must not silently implement later tasks or change `noindex`. Every implementation PR requires WOLFY human QA and explicit merge approval.
