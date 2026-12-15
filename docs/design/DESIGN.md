# RTI Homepage — Design Reference

This is the **small, practical design reference** for the Rakennustyö Immonen homepage. It replaces the need for the old TopHat documentation package. Read it together with [ROADMAP.md](../../ROADMAP.md), [AGENTS.md](../../AGENTS.md), and the approved screenshots when they are available in the repository.

## Authority and versioning

- **Latest approved client mockups and direct decisions** have priority over historical drafts.
- The palette below is recovered from the previous RTI "Warm, Refined Craftsmanship" design handoff. Verify its appearance against the latest approved screenshots during visual QA; do not silently change token values.
- Historical references showing **three service cards**, three reference previews, the RTI acronym logo, or Libre Baskerville headings are superseded by later decisions. The owner's latest decision is **four service cards** (31 October 2026); service names and copy remain subject to factual approval.
- When imagery, logo artwork, final copy, or a screenshot is missing, flag it for the owner; do not improvise a replacement.

## Color palette

The Tailwind CSS v4 theme is defined in `src/routes/layout.css`, including the tokens used by the shared 404 content.

| Design role                 | Hex       | Tailwind utility example      |
| --------------------------- | --------- | ----------------------------- |
| Page background             | `#EDE4D8` | `bg-rti-background`           |
| Light surface / cards       | `#F6EFE6` | `bg-rti-surface`              |
| Alternate sand surface      | `#E4D4BF` | `bg-rti-surface-alt`          |
| Dark header                 | `#232213` | `bg-rti-dark`                 |
| Hero outer frame (proposed) | `#181815` | `bg-rti-hero-frame`           |
| Olive supporting areas      | `#484730` | `bg-rti-olive`                |
| Plum action / accent        | `#6C3E53` | `bg-rti-accent`               |
| Plum hover                  | `#563044` | `hover:bg-rti-accent-hover`   |
| Plum active                 | `#432535` | `active:bg-rti-accent-active` |
| Primary text                | `#302C25` | `text-rti-text-primary`       |
| Secondary text              | `#514B41` | `text-rti-text-secondary`     |
| Light text on dark surfaces | `#F6EFE6` | `text-rti-text-inverse`       |
| Subtle decorative border    | `#C7B9AA` | `border-rti-border-subtle`    |

The plum is a **restrained accent**, not a dominant background. `border-subtle` is decorative, **not** a body-text color or a guaranteed sufficiently contrasted control boundary. Test contrast in the actual UI.

**Experimental, pending owner visual QA:** `--color-rti-hero-frame` uses `#181815` as a less saturated, dark neutral-warm candidate replacing `#18180F`, which appeared slightly too olive-brown in owner QA. Apply `bg-rti-hero-frame` only to the full-width wrapper around the centered hero photograph, which remains capped at 2400px. The photograph, neutral-black readability gradients and following warm cream section background remain unchanged. At widths up to 2400px, the hero fills the frame, so the proposed color is not exposed. Other palette values remain unchanged.

The fixed sticky header background spans the full viewport width, including ultrawide displays, using `bg-rti-dark` without an outer width cap. Its centered inner content retains the existing 1360px maximum width and responsive gutters. Scroll-dependent shrinking and mobile navigation remain unchanged; the hero's independent 2400px photograph cap does not constrain the header.

## Typography

- Body, navigation, labels and controls: **Noto Sans**. Body typically 400; supporting emphasis 500; navigation/buttons 600.
- Hero, section and service headings: **Noto Serif**, generally 700.
- Tailwind: `font-sans` and `font-serif`; the CSS theme maps these to the approved families with fallbacks.
- Use Finnish diacritics correctly (ä, ö, å), appropriate line height and responsive line breaks.
- **Noto font files are bundled and loaded locally** from `static/fonts/`: variable Noto Sans regular/italic and Noto Serif regular. The `@font-face` definitions in `src/routes/layout.css` apply to both 404 pages. The verified original OFL notices ship with the static build. See the [font provenance record](../../static/fonts/README.md) for sources and checksums.
- Use the approved full-name logo SVG; **do not render the brand mark as ordinary heading text**.

## Homepage visual direction

**Warm, Refined Craftsmanship:** honest, grounded, welcoming. Earthy light sections, dark warm-olive navigation, calm spacing, readable typography, genuine work photography and small plum accents. No generic contractor stock photos, decorative startup gradients, fake claims or flashy motion.

Homepage section order:

1. Header and navigation
2. Hero — approved evening terrace/pergola photograph, readable left gradient, “Rakennetaan parempaa arkiympäristöä.” and “SOITA MIKOLLE” action with verified telephone link
3. Services — **four** previews using owner-requested provisional Stitch categories and copy; all require Mikko’s confirmation
4. References — **four** real work previews
5. About Mikko — genuine content and approved photograph
6. Footer

**Services editorial direction (owner-approved 2 November 2026, [Issue #23](https://github.com/Niilo20/rti-website/issues/23)):** Restore the Stitch composition's subtle plum PALVELUT eyebrow, prominent Noto Serif heading, short supporting text and restrained plum rule. Use quiet light-surface cards with subtle borders, construction-related line icons and deliberate spacing. Reuse the existing palette; no new tokens, shadows or motion are needed. The latest follow-up authorizes non-interactive visual action placeholders. This supersedes the 31 October instruction to always keep the introduction above the four cards on wide screens.

The four-stage responsive composition uses the existing centered 1360px content cap and gutters:

- **Wide desktop (96rem / 1536px and above):** Introduction on the left (17.5rem), four cards in one row on the right, separated from the introduction by 2.5rem. At the content cap, this leaves roughly 248px per card including padding and border.
- **Smaller desktop (64rem / 1024px to below 96rem):** Introduction on the left (17.5rem), balanced 2 × 2 card grid on the right, with a 2.5rem gap. This explicitly supersedes the previous introduction-above-four-horizontal-cards rule. At 1024px, the 896px usable container leaves 280px per card; at 1280, 1360 and 1440px, cards have approximately 408, 448 and 488px respectively. This follows the References section’s general side-by-side composition while starting earlier because service cards need less width than project photography.
- **Tablet (40rem / 640px to below 64rem):** Introduction above a balanced 2 × 2 card grid.
- **Mobile (below 40rem):** Introduction above four naturally sized, stacked cards.

The latest owner follow-up supersedes the previously approved smaller-desktop arrangement. Keep the introduction alongside the cards from 64rem and change only the card grid from two to four columns at 96rem. Retain the existing container, gutters and intro-first source order. These transitions are justified by usable card width; rendered confirmation remains pending. Check 320, 390, 640, 768, 1024, 1280, 1360, 1440, 1536 and 1920px, immediately around each transition, and with increased text size/zoom. Preserve intro-first source order, semantic headings/list, decorative icons and natural height; never clip content to force matching card dimensions.

**Card refinement (Issue #23 owner follow-up):** Use one coherent inline SVG system: 24 × 24 viewBox, 36px rendered dimensions, 1.5-unit round-capped/joined strokes and approximately 20-unit optical bounds. The home, roof truss, hammer and fence motifs follow the displayed provisional categories. Icons are decorative and hidden from assistive technology. Use existing olive (`rti-olive`), warm earth (`rti-text-secondary`) and plum (`rti-accent`) tokens without extending the palette. Retain the warm `rti-surface` card fill and soften decorative `rti-border-subtle` borders to 50% opacity. Keep 24px padding, 20px icon-to-title spacing and 8px title-to-description spacing. Cards share their row height, with no forced minimum height. The list aligns to the start, independent of introduction height; icons, headings and descriptions flow naturally from the top; remove shared internal subgrid rows so a wrapped neighbouring title or taller introduction cannot create empty space inside the title/description group.

**Content remains provisional (owner-requested Stitch placeholders):** The follow-up explicitly authorizes displaying all four original mockup categories and descriptions during development, superseding the earlier neutral fourth-service reservation. It does **not** approve these as facts about Mikko's business. One visible notice beside the introduction identifies **all** text and service names as Stitch draft content awaiting Mikko's confirmation. The editorial headline remains “Huolellista työtä, joka kestää.” and the supporting paragraph is “Teen niin pienet kuin suuretkin rakennus- ja remonttityöt koteihin, mökeille ja yrityksille.”

| Provisional category | Provisional description                                     |
| -------------------- | ----------------------------------------------------------- |
| Remontit             | Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.         |
| Rakentaminen         | Uudisrakennukset, lisärakennukset ja rakennustyöt.          |
| Korjaukset           | Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset. |
| Terassit & pihatyöt  | Terassit, aidat ja piharakenteet.                           |

All four categories, descriptions and introductory claims require confirmation with Mikko before publication. Show plum **LUE LISÄÄ →** as a non-interactive visual placeholder near each card’s bottom, using automatic top margin plus 24px minimum separation after the description. It has no link/button role, destination, click behavior, keyboard focus, hover state or pointer cursor. These purely visual spans are hidden from assistive technology. Replace them with real accessible links, including meaningful service-specific accessible names, once approved service destinations exist. This supersedes the earlier instruction to omit the visual actions entirely. Issue #4 retains factual content completion and Issue #6 retains comprehensive QA; this refinement does not complete either.

The eventual site navigation labels are **ETUSIVU, PALVELUT, REFERENSSIT, MIKKO, YHTEYS**, but only the homepage is in scope today. Do not create links that pretend unbuilt pages work; the temporary treatment needs owner approval.

## Responsive references and craftsmanship

- **390px mobile:** primary narrow-screen treatment, compact header and mobile navigation. Use the mobile design and its separate open-navigation reference.
- **768px tablet:** portrait layout. Use the tablet design and its separate open-navigation reference.
- **1280px desktop:** available current desktop design screenshot. Treat this as a design reference, **not** as a required CSS breakpoint.
- **1440px desktop QA:** verify the intended composition at a 900px initial viewport height with vertical scrolling, adapting faithfully from the available desktop reference.
- **1920px wide desktop QA:** verify centered layout, previously targeted around a 1360px content max-width; **no separate 1920px mockup has been provided**.
- Also review **320px** for usability/no unintended horizontal overflow and intermediate widths. These are QA widths, **not mandatory CSS breakpoints**.
- Verify hero crops, spacing rhythm, heading wrapping, readable contrast, touch targets, keyboard focus, navigation states and reduced-motion behavior. Adapt intentionally rather than cloning screenshots at rigid widths.

## Available design screenshots and precedence

The following six review-only PNGs are committed under `docs/design/references/`. They guide **visual implementation** and should never be used as runtime page images.

| Reference file                                                                        | Role                                                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [`homepage-desktop-1280.png`](references/homepage-desktop-1280.png)                   | Current desktop layout reference; refine and verify at 1280px and 1440px                                           |
| [`homepage-mobile-390.png`](references/homepage-mobile-390.png)                       | Current 390px mobile homepage design                                                                               |
| [`homepage-mobile-390-navigation.png`](references/homepage-mobile-390-navigation.png) | Mobile navigation **open state**, not a separate page                                                              |
| [`homepage-tablet-768.png`](references/homepage-tablet-768.png)                       | Current 768px portrait-tablet homepage design                                                                      |
| [`homepage-tablet-768-navigation.png`](references/homepage-tablet-768-navigation.png) | Tablet navigation **open state**, not a separate page                                                              |
| [`original-homepage-mockup.png`](references/original-homepage-mockup.png)             | **Historical reference only**: atmosphere and early composition; never override newer approved layouts or branding |

**Authority:** For their respective viewport and navigation states, follow the newer named responsive screenshots rather than the historical mockup. For any conflicting detail, the latest explicit client/owner decision takes precedence. In particular, the approved **full-name Rakennustyö Immonen logo** (not the rejected acronym), **Noto Serif / Noto Sans**, and the agreed homepage content structure take precedence over outdated details visible in screenshots. Do not invent missing sections, logos, wording, assets or behavior to reconcile a conflict; raise it for owner review.

Screenshot dimensions are visual references, not fixed responsive breakpoints. There is no supplied 1920px screenshot; assess that width through responsive QA rather than manufacturing a mockup.

The **actual website assets** are partially available: locally hosted Noto WOFF2 files exist under `static/fonts/`, while the approved final logo SVG and genuine photographs still need to be supplied under `static/brand/` and `static/images/`. Do not confuse reference screenshots with production images, and do not claim those website assets are already present. No TopHat manifests or workflow material is required.

## Referenssit page — approved visual direction (12 November 2026)

This section supersedes older tentative references-page gallery/project-index suggestions in `ROADMAP.md`. Use the latest owner-approved wide desktop concept **together with the actual Palvelut page screenshot**: the screenshot is the authority for the dark header, warm cream/sand alternating surfaces, restrained plum accents, genuine logo, Noto Serif/Noto Sans and section spacing. Image-generated placeholder text/branding/photos are not real project evidence.

- Hero: same responsive system and readability gradient as Palvelut, but a project-oriented genuine reference image; desktop reference 1600 × 550, mobile 600 × 450. Separate hero assets from project gallery assets.
- Desktop sections: one genuine project per full-width section; alternating `bg-rti-surface` and `bg-rti-surface-alt`, content-width container and consistent vertical rhythm.
- **Fixed side arrangement**: smaller **thumbnail gallery on the LEFT**, project number/title/description/optional highlights/location on the RIGHT. Initial ratio around **one-third gallery / two-thirds information**, to be tuned visually in real browser QA. Do not alternate image/text placement.
- Gallery: compact 2-column 4:3 thumbnail grid, restrained radius/shadow; any project can have a different number of images. Thumbnails launch a full-resolution lightbox using the matching `full-size/` image, contained/uncropped, scoped navigation to that project's images, close/keyboard/focus accessibility.
- Mobile: responsive stacked arrangement and usable tap targets, with final order/breakpoints determined by accessible browser QA.
- No required on-page index or separate project detail pages. No invented reference names, locations, descriptions or photographs.
- Contact ending follows existing site design, with factual verified contact action.
- Implementation/data details: `src/lib/utils/references.ts` and `static/images/references/gallery/<project-slug>/{thumbnail,full-size}/`. Do not use the deprecated proposed folder name `full/`. Services data moves without behavior change to `src/lib/utils/services.ts`.

**13 November 2026 asset organization update:** Keep the new project galleries beneath `references/gallery/`, apart from existing homepage reference images and older project folders at `references/` root. Do not move those older assets as part of the gallery/lightbox feature; a subsequent separate cleanup must preserve every existing homepage image URL.
