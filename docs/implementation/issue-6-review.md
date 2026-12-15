# Issue #6 — homepage technical quality review

Related issue: [Homepage 5/5](https://github.com/Niilo20/rti-website/issues/6).
Base: fetched `origin/main` at `d0331f0`, including PR #21. Branch:
`audit/homepage-accessibility-seo-performance`. Homepage only; no redesign or launch.

## Stage A — audit findings

Read AGENTS.md, ROADMAP.md, DESIGN.md and the issue #3–#5 implementation reviews;
inspected all six design-reference PNGs as a contact sheet. Later owner decisions
(four services/references, genuine covers, temporary full-name wordmark, current
hero/header refinements) supersede older screenshot details.

| Classification                       | Finding                                                                                                                                                                               | Action                                                                                                                |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Confirmed technical defect           | `adapter-auto` does not produce the intended standalone static site; no prerender option exists.                                                                                      | Replace with compatible official static adapter and root prerender; retain hydration for menu/placeholder safeguards. |
| Confirmed technical defect           | Default crawl policy and absent noindex allow unfinished descriptions and the temporary telephone number to enter search results if a preview is public.                              | Add explicit development-stage `noindex` to homepage HTML; keep crawler access so robots can read the directive.      |
| Confirmed technical defect           | Layout still declares the unrelated Svelte starter favicon.                                                                                                                           | Remove that declaration/import and unused starter asset; do not invent approved branding.                             |
| Requires owner/client decision       | Reference pictures already use the approved AVIF-first / WebP-fallback implementation.                                                                                                | Preserve it per owner review; revert the audit's JPEG fallback without changing image assets.                         |
| Requires manual browser verification | Native dialog, skip link, focus visibility, Escape/return, Tab containment, resize cleanup and scroll locking are present in source. No confirmed interaction defect from inspection. | Preserve behavior; exercise the checklist below.                                                                      |
| Requires manual browser verification | Hero contrast depends on real crops/overlay; font swap, zoom, sticky header clearance and navigation fit require rendering.                                                           | Preserve approved visuals; verify actual browser output.                                                              |
| Requires owner/client decision       | Final logo, approved text/portrait, project details, confirmed company/contact data and production metadata inputs are incomplete.                                                    | Keep explicit development notices and existing phone/navigation safeguards.                                           |
| Publication blocker                  | Content gaps, absent original font license notices and outstanding visual/interaction QA prevent acceptance/public distribution.                                                      | Resolve inputs and human review before lifting noindex.                                                               |

Source audit: one main landmark and meaningful h1; h2 sections/footer contacts
and h3 cards form a logical hierarchy. Header/footer/nav landmarks are named,
`aria-current="page"` identifies home, document language is Finnish. The hero is
decorative (`alt=""`); four reference alternatives describe genuine photos;
missing portrait is text, not a fake image. Finnish title/description reproduce
the previously approved intro, with no new business claims. Canonical, Open
Graph and structured business metadata remain absent because inputs are unverified.

## Stage B — implemented changes and preserved behavior

- `vite.config.ts`, `package.json`, `pnpm-lock.yaml`, `routes/+layout.ts`:
  replace adapter-auto with `@sveltejs/adapter-static` 4.0.1, whose peer range
  accepts installed SvelteKit 3.1.0; enable root `prerender = true`. Default
  strict checking remains enabled, without a catch-all fallback. No other
  dependency versions changed and no runtime package was added.
- `routes/+page.svelte`, `static/robots.txt`: homepage explicitly requests
  `noindex`; robots.txt allows access to read that directive. This is
  search guidance, not access control. Keep the preview off search results until
  the owner approves publication and clears blockers, then deliberately remove
  `noindex`. Owner review retains `noindex` alone, allowing normal link following.
- `routes/+layout.svelte`, `lib/assets/favicon.svg`: remove the Svelte starter
  favicon; approved favicon artwork remains a client input.
- `home/ReferencesPreview.svelte`: restored the previously approved AVIF-first /
  WebP-fallback implementation after owner review. Responsive `srcset`, `sizes`,
  lazy loading, dimensions, alt text and crops are preserved. No image assets
  were deleted or modified.

No components moved; route composition, header/dialog code, hero gradients,
palette, spacing, fonts, genuine photographs and development phone/navigation
safeguards are unchanged. No additional routes or test infrastructure were added.

Static deployment follows the [SvelteKit static adapter guidance](https://svelte.dev/docs/kit/adapter-static)
and [root prerender option](https://svelte.dev/docs/kit/page-options#prerender).
The deployable artifact is `build/`, including crawlable homepage HTML and assets;
no SvelteKit server runtime is required. Future pages must also prerender; dynamic
routes need explicit entries. Domain, hosting, cache/compression policy, clean URL
handling and a host-level 404 policy still require deployment decisions. No
hosting configuration, SPA fallback, CI or production publication was added.

## Accessibility, image and font observations

Calculated sRGB relative-luminance ratios from existing tokens (not rendered
contrast testing): primary text/background **11.03:1**; secondary text on
background/surface/sand **6.86/7.57/5.95:1**; inverse on dark/olive/accent
**14.06/8.29/7.51:1**; inverse on action hover/active **9.68/11.84:1**; the plum
skip-link outline on its light surface **7.51:1**. These solid pairs exceed
4.5:1; they do not establish hero-photo contrast, focus visibility in context or
WCAG conformance. Disabled-link subtle text on dark is **8.36:1**. Decorative
borders are not treated as text or essential control boundaries.

The skip link targets focusable `main#main`. Source includes a native labeled
modal dialog, close-button focus on opening, native modal containment/Escape,
explicit close-button focus return, desktop-resize close/focus transfer and
document overflow cleanup. Header scroll listener is passive and removed on
unmount; reduced-motion disables its height transition. Header space is reserved
and document scroll clearance is 7rem. Controls use 44px or larger target heights;
actual geometry and sticky focus clearance remain browser checks.

All 30 bundled image variants have the expected intrinsic dimensions: hero
1600×720 / 720×720; covers 640×480 / 960×720. The hero is eagerly discovered from
HTML, has high fetch priority, and switches crop below 40rem. Single-candidate
hero sources match existing art direction; inventing more variants or adding a
preload without a network trace could add downloads. Reference covers retain
4:3 reserved geometry, asynchronous decoding and lazy loading, with 640w/960w
candidates. Their `sizes` follow the actual gutters/grid split (approximately
425px at the capped desktop container). High-DPR sharpness and selected network
candidates still need a browser. No duplicate image element or background download
was introduced.

Local Noto families use `font-display: swap` and variable weight declarations;
`fc-scan` identifies variable Sans/Serif faces. Regular Sans is **889,044 bytes**,
Serif **795,420 bytes**, italic Sans **1,017,744 bytes**. The regular pair totals
about **1.68 MB**: a meaningful cold-load cost. Italic is declared but no current
content requests italic; declaration alone does not force a download. No external
font service or font preloads are used. Subsetting or font metric overrides
should follow a measured browser trace and Finnish glyph/weight coverage review;
no unverified asset rewrite or guessed metric values were introduced. Original
matching OFL notices are absent from `static/`/`docs/` and must be supplied before
public distribution; no license text was invented.

Initial audit build immutable output totals **105,330 bytes JS / 40,831 bytes gzip** across
13 files and **26,787 bytes CSS / 6,502 bytes gzip** across two files. These are
file totals, not measured request/transfer or execution costs. No extra client
JavaScript, animation or CSS was needed. Font swap can still shift text; no CLS,
LCP, Lighthouse score or network performance result is claimed.

## Verification actually completed

`pnpm check`, `pnpm lint`, `pnpm build` and `git diff --check` were rerun
after the owner-requested AVIF/WebP and `noindex` corrections; all passed.
No additional browser QA was performed for these corrections.

- `pnpm check`: passed, zero errors and warnings.
- `pnpm lint`: passed (Prettier and ESLint).
- `pnpm build`: passed; static adapter writes `build/`. The adapter-auto
  deployment-target notice is gone. Node reports `NO_COLOR` ignored because
  `FORCE_COLOR` is set; this is an environment warning, not a build failure.
- `git diff --check`: passed.
- Parsed actual `build/index.html`: Finnish lang; exactly one main/header/footer
  and h1, four h2 and eight h3; robots directive; five images with correct loading
  attributes; every referenced image path exists. No canonical or favicon link.
  Only `build/index.html` is emitted as a page, with no fallback document.
- Initial audit production preview HTTP smoke check: `/` returns **200**, byte-for-byte equal to
  built HTML; `/palvelut` returns **404**, not the homepage. Initial sandbox port
  binding/connect attempts failed; the same check passed outside the sandbox.
- **Rendered viewports inspected: none.** Computer-use inventory has no browsers;
  creating an in-app tab returns “Browser is not available: iab”. No keyboard,
  touch, screen-reader, zoom, rendered contrast, crop or motion QA is claimed.

## Manual QA checklist — all pending human verification

Please complete human code review and manual QA before acceptance/merge.

| Widths           | Checks still required                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| 320, 390         | Stacked cards, hero readability/CTA, word wrapping, footer, visible focus, no horizontal overflow. |
| 640, 768         | Balanced two-column cards, menu scroll/close access, About transition, heading and image crops.    |
| 1024, 1280       | Navigation/telephone fit near desktop switch, four services, reference section split, footer.      |
| 1440, 1920       | Approved composition, spacing, crop fidelity, centered 1360px inner content.                       |
| 2400, 2560, 3440 | Hero capped at 2400px, full-width header and intentional outer frame, no overflow.                 |

- [ ] Check intermediate widths immediately around 640/768/1024/1280 and 2400px.
- [ ] Keyboard: skip link focuses unobscured content; all focus indicators remain
      visible; Tab/Shift+Tab stay inside open dialog; Escape/close return focus;
      opening/closing restores scroll; desktop resizing closes and moves focus.
- [ ] Touch: open/close, scrolling a short landscape menu, target spacing; page
      behind modal cannot scroll. Avoid dialing the development phone number.
- [ ] Confirm disabled future links do not navigate/jump and announce unavailable;
      real home links work. Check screen-reader reading order and descriptions.
- [ ] Check 200% text-only zoom and 400% browser zoom/reflow to 320 CSS px; no
      clipped controls, obscured content or two-direction scrolling. Inspect
      header/navigation fit at increased text sizes, not only normal-size widths.
- [ ] Check hero text against each actual crop, focus over photograph, reduced
      motion, hover/active feedback and sticky-header scroll states.
- [ ] Cold-load/network check: correct crop/source selected, one hero download,
      lazy covers, no unused italic fetch; observe font fallback and image CLS.
- [ ] Compare approved screenshots while accounting for later owner decisions;
      approve current hero proportions and experimental outer-frame token.

## Remaining client decisions and publication blockers

- Verified Mikko telephone number must replace centralized `+358401231234`.
  Existing header/hero tel actions remain authorized development placeholders,
  described as temporary; footer visibly warns. These must not ship as real data.
- PALVELUT, REFERENSSIT, MIKKO and YHTEYS still use prevented `href="#"` and
  `aria-disabled`; real destinations are required before the complete site launch.
  This task does not authorize implementing them.
- Confirm all four service names (especially the missing fourth) and descriptions.
- Approve final project names/descriptions, alt text and photo publication rights.
  Four genuine covers are already supplied; older documentation saying photographs
  are wholly absent is historical and superseded by their integration.
- Supply final logo/favicon, approved Mikko portrait and factual biography. The
  acronym SVG stays unused; temporary full-name typography remains intentional.
- Confirm publishable company details and any intended address, email or business
  ID; none are guessed from screenshots. Verify production domain/canonical and
  sharing image before adding corresponding metadata.
- Supply original matching Noto font license notices and confirm photograph rights.
- Complete the pending browser/accessibility/performance checks and owner design
  approval. No evidence yet supports declaring WCAG conformance or acceptance.
- Keep noindex until the owner approves publication and all material blockers are
  resolved. Static build success is technical readiness only, not launch readiness.

Leave the PR open and unmerged. Issue #6, roadmap acceptance and production
readiness remain subject to human QA, client inputs and explicit owner approval.
