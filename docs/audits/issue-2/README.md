# Operation Snow Trail accessibility retest

Baseline `dd24f75` from production `main`. Both versions were served locally
from their prerendered builds with Wrangler. See [issue #2](https://github.com/Niilo20/rti-website-live/issues/2)
and the [follow-up backlog](https://github.com/Niilo20/rti-website-live/issues/3).

## A11Y-01 · Resolved in the tested renders

| Hero paragraph            |  Before |   After | WCAG AA minimum |
| ------------------------- | ------: | ------: | --------------: |
| Home at 390 × 844         | 3.824:1 | 5.279:1 |           4.5:1 |
| Referenssit at 768 × 1024 | 2.609:1 | 5.530:1 |           4.5:1 |
| Home at 1024 × 900        | 2.926:1 | 5.820:1 |           4.5:1 |
| Referenssit at 1024 × 900 | 2.890:1 | 5.446:1 |           4.5:1 |

Paired Chromium 159.0.8154.6 screenshots at device scale 1, with fonts and hero
images loaded and scroll position held. The first capture shows visible text.
The second suppresses its fill and shadow without changing geometry to sample
the rendered background. Within text range rectangles, the analysis compares
solid glyph pixels within two RGB levels of the composited foreground to their
corresponding background pixels using sRGB relative luminance. Ratios are
the minimum over sampled glyph cores. At the two original viewports, the sample
counts below 4.5:1 fell from 2 and 38 to zero. The audit had 39 at Referenssit
with the same minimum ratio.

The sweep found additional low contrast near the transition to the desktop
layout in the same paragraphs. The component-local gradients now back the copy
through that range and fade toward the open side of the photo. The sweep also
covered the Referenssit heading at 600px, which rose from 2.008:1 to 3.458:1
against its 3:1 large-text threshold.

All 270 sampled text regions met their applicable thresholds across 90
route/viewport pairs. Paragraph minima across the sweep were **5.279:1 Home**,
**5.399:1 Referenssit** and **5.558:1 Palvelut**. The measurement CSV includes
eyebrows, headlines, paragraphs, the Home CTA, viewport dimensions, worst
coordinates and sampled background colors. Before/after text and hero geometry,
selected images and header dimensions matched. No horizontal overflow was
measured, the 2400px hero cap held, and the 48 Palvelut or 1280px-and-wider
captures were pixel-identical.

[Rendered measurements](contrast.csv) · [Home screenshot pair](home-390-before-after.webp) ·
[Referenssit screenshot pair](referenssit-768-before-after.webp). Before is on the left.

## A11Y-02 · Resolved in the tested interactions

At either image boundary, the lightbox moves focus from the button about to
be disabled to the opposite paging button before updating the index. Close
serves as the fallback when the other paging button is also currently disabled
in a two-image gallery.

The regression script covers both endpoints in all four galleries at 390, 768
and 1440px with Enter and the corresponding Arrow key. All 48 cases reproduced
focus loss on the baseline and passed on the fix. Each case checks image count,
decoding, the visible focus ring, trapping with Tab and Shift+Tab, and Escape
restoration to the exact thumbnail. The original 11/12 → 12/12 sequence was
also repeated at 390px and 1440px. The subsequent Tab stays in the dialog and
reaches Close. A headed Chromium walkthrough also checked the first boundary
and focus restoration. Chromium touch emulation exercised opening, paging to
the first image and back, and closing in all four galleries.

[Final-image focus screenshot pair](lightbox-390-before-after.webp) ·
[Keyboard regression script](lightbox-boundaries.mjs)

Run the regression script against a local prerendered build served with
`pnpm exec wrangler dev --local`. Provide the absolute paths to an external
Playwright ESM entry and a Chromium executable.

```sh
node docs/audits/issue-2/lightbox-boundaries.mjs http://localhost:8787 \
  /path/to/playwright/index.mjs /path/to/chrome
```

## Verification and review

- Node 24.21.0 and pnpm 11.22.0. Frozen install, `pnpm check`, `pnpm lint`,
  `pnpm build`, Wrangler 4.171.1 dry run and `git diff --check` passed.
- Compared parsed robots tags before and after. Each of the seven generated
  documents has exactly one `noindex`: Home, Palvelut, Referenssit, Mikko,
  Yhteys, Saavutettavuusseloste and the branded 404.
- axe-core 4.14.1 reported zero violations in 26 scans covering the seven routes
  at three widths, the open mobile menu at two widths and the open lightbox at
  three widths. Image-backed contrast remained incomplete in the three hero
  routes and one open lightbox scan at desktop. The hero screenshots provide
  the rendered contrast measurements above. The paired lightbox screenshots
  and keyboard checks provide the boundary evidence.
- Physical touch devices, screen readers, Firefox and Safari remain for human
  QA. Code review, visual review and explicit **WOLFY APPROVAL** are pending.
