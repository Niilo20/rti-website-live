# Issue #94 — gallery focus visibility

Related: [Issue #94](https://github.com/Niilo20/rti-website/issues/94),
[QA82-04/05](2026-11-21-issue-82-rendered-accessibility.md#qa82-04--fail--low--gallery-endpoint-loses-visible-focus).
Baseline: `023276d` on `main`. Verification date: 23 November 2026.

## Change

When a focused gallery paging button becomes disabled at the first or last page,
wait for Svelte to update the controls, then focus the opposite enabled paging
button without scrolling. Other paging activations retain their existing focus.
The thumbnail's existing 3px plum focus outline now has a -3px offset, placing it
inside the thumbnail so the viewport cannot clip its top or bottom segments.

The gallery's dimensions, clipping/fades, transition lifecycle, native disabled
controls, offscreen inertness, images and development `noindex` are preserved.
No new dependencies or repository test infrastructure were added.

## Rendered verification

Linux, existing Playwright 1.62.1, headless Chromium **151.0.7922.34**, local
production build served by `pnpm preview` on `127.0.0.1:4174`. One-off verification
script, results and screenshots are local working evidence in `/tmp/rti94-*`.

The matrix covers all four categories (Rakentaminen, Remontit ja korjaukset,
Terassit ja ulkorakennukset, Saunat) at 320, 390, 768, 1440 and 1920px, height
900px, with both normal and reduced motion: **40 category/viewport/motion cases**.
For each case:

- Enter pages forward to the last page and backward to the first, waiting for
  each slide. Focus remains on the activating control between endpoints and
  moves to the opposite enabled control at each endpoint, with `:focus-visible`.
- Shift+Tab reaches the last visible thumbnail from the remaining paging control;
  normal Tab traversal can return to the control.
- First/last-page top and bottom thumbnails retain a solid 3px inset outline
  within the gallery's clipping bounds. Sample gallery screenshots were captured
  at 390 and 1440px for all categories and both endpoints.
- Open the lightbox by keyboard from the last visible thumbnail on the final page,
  close with Escape, and verify focus and `:focus-visible` return to that exact
  trigger after the dialog close lifecycle completes.
- Reverse direction three times during the normal transition (40ms intervals;
  repeat under reduced motion). The first page, enabled next control and correct
  thumbnail tab stops recover; offscreen thumbnails remain inert.
- Check no horizontal document overflow, no page errors and retained `noindex`.
  Temporarily restore the former outline offset through a browser-only style
  override and verify identical gallery bounding boxes.

Visual inspection sampled the Rakentaminen first-page bottom and last-page top
focus rings at 390px and the last-page top ring at 1440px: the rings are continuous
and the existing gallery composition is retained. This is not a complete visual
sign-off for every screenshot.

## Checks and remaining review

`pnpm check` passed with 0 errors/0 warnings; `pnpm lint`, `pnpm build` and
`git diff --check` passed. The build emitted the existing environment warning
about `NO_COLOR`/`FORCE_COLOR`.

This is focused Chromium verification, not a full accessibility assessment.
Firefox, Safari, physical touch devices and screen readers were not tested.
Human code review, visual/keyboard QA and explicit **WOLFY APPROVAL** remain
required before merge. No WCAG compliance or publication approval is claimed.
