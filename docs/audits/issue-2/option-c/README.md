# Option C: hero contrast refinement

The three columns show production (`dd24f75`), the previous PR implementation
(`3a2c764`), and Option C. The same local render, image crop and fonts were used
for each; the first two columns use CSS overrides reproducing the respective
committed gradients and text shadows. Captures contain the hero rather than the
whole page. The width is the browser viewport width.

| Viewport | Home                         | Referenssit                        |
| -------- | ---------------------------- | ---------------------------------- |
| 390px    | [Comparison](home-390.webp)  | [Comparison](references-390.webp)  |
| 768px    | [Comparison](home-768.webp)  | [Comparison](references-768.webp)  |
| 1024px   | [Comparison](home-1024.webp) | [Comparison](references-1024.webp) |
| 1440px   | [Comparison](home-1440.webp) | [Comparison](references-1440.webp) |

## Contrast sweep

Chromium 159, device scale 1, loaded fonts and photographs, 30 widths from
320 to 3440px, including the same breakpoint-adjacent widths and heights as the
[previous sweep](../contrast.csv). All 150 sampled heading, eyebrow and paragraph
regions passed their respective 3:1 or 4.5:1 thresholds. The Home CTA is on a
solid accent background and is unchanged. The separate Palvelut hero is unchanged.

| Region                | Lowest sampled ratio |  Width | Minimum |
| --------------------- | -------------------: | -----: | ------: |
| Home heading          |              4.708:1 |  639px |     3:1 |
| Home paragraph        |              4.599:1 |  390px |   4.5:1 |
| Referenssit heading   |              4.720:1 |  600px |     3:1 |
| Referenssit paragraph |              4.756:1 | 1024px |   4.5:1 |

[All sampled regions](contrast.csv) include the minimum and first percentile,
the number of samples below the applicable threshold and total samples.

The measurement follows the intent of [W3C technique G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18):
compare the specified text color with the rendered background immediately next
to the letters, **including the halo**. For each region, paired captures with
and without unshadowed text identify glyph pixels (a 15-level RGB difference
cutoff); their four-connected exterior neighbors are sampled in a third capture
where text fill is transparent but the actual shadows remain. Ratios use sRGB
relative luminance. This is a conservative pixel-sampling approximation: the
cutoff and antialiasing can affect which edge pixels are sampled, and results
cover these fixed renders only, not every possible viewport, zoom, browser or
display. Human visual review and broader accessibility QA remain necessary.

The lightbox fix is unchanged. The earlier README documents its original
regression checks; its earlier A11Y-01 results describe the superseded gradient
implementation, not Option C.
