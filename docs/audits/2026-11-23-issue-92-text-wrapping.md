# Issue #92 — enlarged text wrapping

Related: [Issue #92](https://github.com/Niilo20/rti-website/issues/92),
[QA82-02](2026-11-21-issue-82-rendered-accessibility.md#qa82-02--fail--medium--enlarged-text-overflows-on-every-route).
Baseline: `deb09c3` on `main`. Verification date: 23 November 2026.

## Change

Inherit `overflow-wrap: anywhere` from the body so headings, email addresses,
service-list text and long prose words can break only when needed. Remove the two
heading utilities that overrode this with `break-word`. Give the Services and
References hero grids a zero-minimum track and shrinkable text containers. Allow
service-list text to shrink next to its icon, and constrain the homepage References
CTA to its container. Let the header/menu logo shrink while preserving its aspect
ratio and reserving space for the menu control under root-font enlargement.

These small related adjustments follow overflow reproduced in the combined
320px enlargement/spacing checks. Content, design tokens, photographs, contact
URLs and indexing settings are unchanged. One pre-existing extra blank line in
`ROADMAP.md` was removed to satisfy the repository-wide Prettier check.

## Rendered verification

Linux, existing Playwright 1.62.1, headless Chromium **151.0.7922.34**, local
production build served by `pnpm preview` on `127.0.0.1:4173`. No new dependencies
or repository test infrastructure. One-off scripts/results/screenshots are local
working evidence in `/tmp/rti92-*`.

**65 cases passed:** all five routes (`/`, `/palvelut`, `/referenssit`, `/mikko`,
`/yhteys`) at 320/390/768/1440/1920px with normal text, plus these four exercises
at both 320 and 390px, height 844px:

- Snapshot every body descendant's computed font size, then set each inline size
  to twice that value with `!important`, leaving the root size/dimensions unchanged.
- The same enlargement with line height 1.5, letter spacing .12em, word spacing
  .16em and paragraph bottom margin 2em, all with `!important`.
- Set `html { font-size: 200% !important }` on a fresh page.
- The same root enlargement with the spacing overrides above.

After waiting for fonts, document/body scroll widths equalled the viewport in
all 65 cases. Heading scroll widths stayed within their containers. Every tested
head retained `noindex`. Screenshot inspection sampled the normal homepage and
enlarged/spacing Palvelut and Yhteys pages at 390px: the hero grows with its copy,
long words and the email wrap, and following content remains reachable.

A separate 25-case normal-size comparison temporarily restored the previous CSS
behavior through browser-only overrides. Measured main headings, paragraphs,
links and section bounds, plus header image/button bounds, were identical at all
five widths/routes. This is a geometry comparison, not a pixel-perfect visual
sign-off or cross-browser certification.

The mobile menu also opened within the 320/390px viewport under combined root
enlargement and spacing; Escape closed it and restored focus to its opener.

## Checks and remaining review

`pnpm check` passed with 0 errors/0 warnings; `pnpm lint`, `pnpm build` and
`git diff --check` passed. The build emitted the existing environment warning
about `NO_COLOR`/`FORCE_COLOR`.

**Native browser/text-only zoom at 200% and browser zoom at 400% remain untested.**
Computer-use inventory returned no connected apps or browsers. CSS enlargement
and narrow viewport tests are not native zoom. WOLFY must review normal typography,
actual browser zoom, menu usability and responsive behavior before acceptance.
No WCAG compliance or publication approval is claimed. Human code review, manual
QA and explicit **WOLFY APPROVAL** are required before merge.
