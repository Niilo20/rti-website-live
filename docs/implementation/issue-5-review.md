# Issue #5 — responsive refinement review

Related issue: [Homepage 4/5](https://github.com/Niilo20/rti-website/issues/5).

Branch: `refactor/homepage-responsive-refinement`, based on fetched `origin/main`
at `b94070a` (including the approved header/hero refinements and four genuine
reference covers). No existing branch work was discarded.

## Audit and intended improvements

Read AGENTS.md, ROADMAP.md, DESIGN.md, the current route/layout and all six
homepage components. Inspected the desktop 1280, mobile 390 and tablet 768
reference PNGs, plus both open-navigation references. These are design-image
inspections, not rendered viewport checks.

The current sections already share the 1360px inner alignment, responsive
gutters, heading scale, accent separators and 48/64/80px section padding. Preserve
those choices; there is no rendered evidence justifying a new spacing or type
scale. The newer four-service/four-reference decisions and genuine photographs
supersede the older screenshot content.

Source-level findings supporting focused corrections:

- Reference grid items stretch to the tallest card in their row, but their olive
  caption backgrounds previously ended at their own content height. Unequal
  title wrapping could expose a cream strip at a shorter caption's bottom.
- Service cards had equal outer heights but independent content flow. The
  two-line provisional fourth heading pushed its description below neighbouring
  descriptions. Equal row heights also forced every single-column mobile card
  to match the tallest one.
- Several narrow text columns lacked an emergency wrapping opportunity for long
  Finnish words at enlarged text sizes. The About reservation and footer grid
  children also needed explicit permission to shrink below intrinsic width.
- Document scrolling had no clearance for the fixed header. Add scroll padding
  so browser scrolling to targets/focus can leave space above the content.

Source review found an existing plum focus-color override on the cream skip
link, visible inverse focus outlines on dark controls, 44px or larger navigation
targets, a reduced-motion override for header shrinking, and native modal-dialog
navigation with close/focus/scroll handling. Preserve these and verify them in a
browser before acceptance; source inspection is not interaction QA.

## Changes and reasons

| File                            | Refinement and purpose                                                                                                                                                                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home/ServicesPreview.svelte`   | Use three shared subgrid content rows from the existing tablet breakpoint, aligning labels, headings and descriptions without fixed text heights. Keep natural card heights on mobile. Preserve 1 / 2 / 4 columns, padding and gaps. Add emergency word wrapping. |
| `home/ReferencesPreview.svelte` | Make each card a flex column, keep its picture from shrinking and let its olive caption fill remaining height. Add emergency caption wrapping. Preserve all four covers, 4:3 images, source sets, sizes, alt text and lazy loading.                               |
| `home/AboutPreview.svelte`      | Allow grid children to shrink and long text to wrap, preserving the placeholder's composition and allowing height to grow with text.                                                                                                                              |
| `layout/SiteFooter.svelte`      | Allow all three content columns to shrink and wrap long text, including navigation labels and the temporary-contact warning.                                                                                                                                      |
| `routes/layout.css`             | Add 7rem scroll clearance: the existing expanded 88px desktop header plus 24px breathing room at the default root size. This scales with root text size and accommodates the smaller header states.                                                               |

All new styling uses existing utilities except the shared native scroll-padding
property. No new tokens, arbitrary colors, font sizes, assets, dependencies,
routes or JavaScript were added. No components moved; route composition remains
unchanged. Header and hero source, including the full-width sticky header,
centered inner container, 2400px hero frame, overlay gradients and crops, are
unchanged. Contact and future-navigation safeguards remain intact.

## Verification actually completed

- `pnpm check`: passed, zero errors and warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed. The existing adapter-auto notice about an undetected
  production environment remains. No deployment configuration changed; static
  adapter/prerender setup remains a separate pre-publication requirement.
- `git diff --check`: passed.
- **Rendered viewports inspected: none.** Computer-use inventory returned no
  browsers and creating an in-app preview tab returned “Browser is not available:
  iab”. The local dev server also failed to bind `127.0.0.1:5173` with `EPERM`;
  its HTTP readiness check failed. No browser, screenshot, keyboard, touch, zoom,
  contrast or reduced-motion testing of the implementation is claimed.

## Human review and outstanding manual QA

Please perform human code review and manual visual/interaction QA before merge.
The following viewport checks are all pending:

| Widths     | Review focus                                                                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 320, 390   | Natural stacked service heights, long words at increased text size, all four reference images, About stacking, footer wrapping, focus and touch targets. |
| 640, 768   | Balanced two-column services and references; shared service content alignment, equal reference caption backgrounds and 4:3 image regions.                |
| 1024, 1280 | Four-column services, navigation fit, footer columns and the references introduction moving alongside the grid at 1280.                                  |
| 1440, 1920 | Continuous page rhythm, shared inner alignment, typography, caption fill and genuine-image composition.                                                  |
| 2560, 3440 | Full-width header, centered 1360px inner content, centered 2400px hero and exposed outer frame.                                                          |

Also inspect just below/above 640, 768, 1024 and 1280px, and at 2400px. Verify
200% text zoom and browser zoom/reflow, including narrow effective viewport
widths. Review subgrid alignment in supported browsers with both the current
copy and longer text. Native subgrid avoids fixed heading heights, but its
rendered spacing still needs approval.

Keyboard checks: skip link and target visibility; focus through header, CTA and
footer; menu initial focus, Tab containment, Escape/close focus restoration,
scroll lock/restoration and closing across the desktop breakpoint. Check the
header's scroll transition and reduced-motion behavior. Confirm future links
remain unavailable and do not jump to the top. Do not activate the development
telephone number as part of QA.

## Owner decisions and content limitations

- Keep existing hero proportions/crops, section spacing and About placeholder
  size pending visual review. No substantial aesthetic changes were inferred
  from outdated mockups. The outer frame token remains experimental as already
  documented in DESIGN.md.
- All service categories/descriptions require approval, especially the missing
  fourth category. No new service copy was invented.
- Four genuine reference covers are integrated; final project details and
  captions still require approval. Preserve those covers and review their crops
  in the browser before changing image positions.
- Mikko's approved portrait and factual biography remain missing.
- Final logo, verified phone/contact details, real future navigation destinations
  and font license notices remain publication blockers documented by the existing
  design guidance. No unverified details were added.

Differences from older screenshots remain intentional: temporary full-name
typographic branding, four services and four genuine references, explicit missing
content, and no actions leading to unfinished routes. This refinement adds only
content-aware card alignment, wrapping and scroll clearance; visual acceptance
is still required. Leave the PR open and unmerged. Issue #6 and final homepage
acceptance are outside this change.
