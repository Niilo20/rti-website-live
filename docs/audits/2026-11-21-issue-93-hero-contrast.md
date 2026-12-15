# Issue #93 — narrow hero contrast

Baseline: latest fetched `origin/main`, `0a4ea9d37a66b926e7739d52c426cce4152115a7`.
Related: [Issue #93](https://github.com/Niilo20/rti-website/issues/93) and
[original rendered audit](2026-11-21-issue-82-rendered-accessibility.md#qa82-03--fail--medium--narrow-hero-contrast).

## Change and cause

Palvelut's narrow-screen horizontal gradient faded from 68% black to 40% at 70%
width, then 25% at the right edge. Bright photographic areas beneath the heading
and wrapped description therefore received too little darkening. Keep the existing
68% left and 25% right endpoints; move the middle stop to **58% black at 85%**.
This sustains readability across the copy before revealing the right edge.

Home's lower mobile/tablet gradient plateau changes from **45% to 49% black at
45% height**. The top remains 40%. Both existing `min-width: 64rem` desktop
rules remain unchanged. These are two existing component-local pseudo-element
background declarations, with explanatory comments; no shared hero abstraction
exists or is introduced. Referenssit needs no styling change.

Photographs, source paths, palette tokens, markup, copy, typography, spacing,
hero dimensions, static adapter/prerender and indexing settings are unchanged.

## Rendered measurement

Linux, cached Playwright 1.62.1, **headless Chromium 156.0.8078.4**, device scale 1,
viewport height 900px, scroll top, loaded local fonts and production preview at
`http://127.0.0.1:4173`. No dependencies installed. Preview/browser required sandbox
escalation. Restarted preview after rebuilding to avoid its cached old manifest;
discarded the stale-manifest capture and repeated the entire after sweep.

For each text element (`h1` and every hero `p`), record computed foreground,
font size/weight and text Range rectangles. Without changing layout, capture
transparent text to expose the background, then white and black text. Within the
rectangles, use only pixels whose white-minus-black difference is at least 230 in
**each** RGB channel (at least 90% glyph coverage). Compute sRGB relative luminance
(channel linearization, weights .2126/.7152/.0722), then
`(lighter + .05) / (darker + .05)` against the actual foreground `rgb(246,239,230)`.
Report the minimum over those glyph pixels, rather than over gaps between letters.
Thresholds: 3:1 for qualifying large text; 4.5:1 for normal text. No axe inference.

All six original failures reproduced on the new baseline. Coordinates below are
viewport pixels; the final column also checks the **entire text region**, whose
worst pixel can move after the gradient changes.

| Route / width | Text        | Original glyph (x,y) | Before | After at same glyph | After region minimum | Required |
| ------------- | ----------- | -------------------- | ------ | ------------------- | -------------------- | -------- |
| Palvelut 320  | Heading     | 224,162              | 2.784  | 5.483               | 5.461                | 3        |
| Palvelut 390  | Heading     | 269,190              | 2.703  | 5.234               | 5.234                | 3        |
| Palvelut 320  | Description | 272,221              | 2.621  | 5.677               | 5.677                | 4.5      |
| Palvelut 390  | Description | 164,242              | 3.754  | 5.815               | 5.815                | 4.5      |
| Palvelut 768  | Description | 423,254              | 3.523  | 6.021               | 6.021                | 4.5      |
| Home 320      | Subtitle    | 151,334              | 4.202  | 4.735               | 4.735                | 4.5      |

## Responsive and regression results

All three photographic hero routes (`/`, `/palvelut`, `/referenssit`) tested at
**320, 390, 480, 600, 639, 640, 641, 768, 900, 1023, 1024, 1025, 1440, 1920,
2560 and 3440px**. This covers both sides of the 40rem image/type and 64rem desktop
breakpoints, intermediate crops, and the 2400px outer cap.

- **128/128 text-region minima pass** after the fix. Before: 14 failing regions,
  including Palvelut copy at 480/600/639/640/641/900/1023px and its heading at 480px.
- Worst large / normal text across the sweep: home **3.716 / 4.735**, Palvelut
  **5.234 / 5.558**, Referenssit **4.900 / 4.617**. Eyebrows and all wrapped lines
  are included, not just the six original locations.
- Before/after text rectangles, computed font sizes, hero geometry, selected
  image URLs and robots metadata match in all 48 route/width combinations.
  No document horizontal overflow; all retain `noindex`.
- Home and Palvelut screenshots are pixel-identical at 1024/1025/1440/1920/2560/
  3440px. Referenssit **hero crops** are pixel-identical at every tested width
  (whole screenshots can differ in the gallery below the hero during image load).
- Screenshot visual inspection sampled home 320; Palvelut 320/390/768/1024/1440;
  Referenssit 390/768. Text remains legible, photographs retain visible detail,
  and the existing composition is preserved. This is agent inspection, not owner
  aesthetic approval of the stronger mobile/tablet gradient.

Complete before/after region minima, worst glyph coordinates and background RGB:
[measurements.json](issue-93/measurements.json). Temporary scripts and original
captures: `/tmp/rti93-capture.mjs`, `/tmp/rti93-measure.py`, `/tmp/rti93/{before,after}/`.
Those temporary files are not required site/test infrastructure.

Before on the **left**, after on the **right**; native-size screenshot crops through
the hero bottom, no photograph modification:

- [Home 320](issue-93/home-320-before-after.png)
- [Palvelut 320](issue-93/palvelut-320-before-after.png)
- [Palvelut 390](issue-93/palvelut-390-before-after.png)
- [Palvelut 768](issue-93/palvelut-768-before-after.png)

## Checks and remaining review

- `pnpm check`: PASS, zero errors/warnings.
- `pnpm lint`: PASS.
- `pnpm build`: PASS, static adapter output; existing NO_COLOR/FORCE_COLOR warning.
- `git diff --check`: PASS.

Unverified: physical iOS/Android/tablet displays, Safari/Firefox, other device pixel
ratios, native browser/text zoom, user font overrides, other viewport heights,
and widths outside the discrete sweep. All sufficiently solid glyph pixels are
sampled; thin antialiased edges are not treated as independent foreground colors.
This is bounded contrast evidence, not a site-wide WCAG conformance claim.

**Human code review, visual QA and explicit WOLFY APPROVAL remain required.**
Review the mobile/tablet photographic atmosphere and readability on real displays
before acceptance. Do not merge or publish automatically.
