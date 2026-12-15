# Issue #3 — header, navigation and hero review

Scope: homepage header and hero only. No other sections, routes, dependencies or test infrastructure were added.

## Owner decisions and design interpretation

- All five navigation labels appear. ETUSIVU resolves to `/`; the four future-page links use `href="#"`, prevent default activation and expose `aria-disabled="true"`. They deliberately remain in keyboard order for inspection.
- The desktop header and hero CTAs share `src/lib/contact.ts` and use the owner-supplied temporary `+358401231234`. **Replace this number with Mikko's verified production number before publishing.** The header displays `040 123 1234`; both CTAs link to `tel:+358401231234`. The placeholder is marked in source and in each CTA's accessible description.
- Latest visual-review decision: replace the rejected acronym logo with a temporary HTML/CSS wordmark, “RAKENNUSTYÖ” above emphasized “IMMONEN”, in both the header and navigation overlay. It uses existing Noto Sans and brand tokens. The supplied SVG remains unchanged and unused pending final logo approval. This supersedes the earlier approval of its use.
- The approved intro is transcribed from the responsive screenshots: “Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla.”
- Mobile uses the supplied square image; tablet/desktop use the wide image. Each has AVIF → WebP → JPEG fallback. The decorative image has empty alternative text, explicit dimensions and high fetch priority, without lazy loading.
- The narrow reference's missing photograph is superseded by the explicit instruction to use the supplied mobile crop. CTA wording stays on one line where space permits instead of reproducing the reference's awkward split.
- The desktop header restores the outlined telephone CTA from the desktop reference using the owner-authorized placeholder, rather than the screenshot number. No screenshot email, business ID or other unverified contact information is copied into the header/menu. The tablet menu's unverified contact/footer blocks are omitted.
- Header heights: 64px mobile, 76px tablet, 88px desktop; desktop compacts to 64px after 40px scrolling. Reserved document space prevents a content jump. Content width is capped at 1360px on wide screens. Desktop branding, navigation and phone occupy three grid columns with fluid gaps; the existing overlay presentation remains below 64rem.
- Existing local Noto font configuration and brand tokens are preserved. The original font license notices remain a pre-existing public-distribution requirement described in DESIGN.md.

## Verification

- `pnpm check`: passed, zero errors and warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed with adapter-auto's existing deployment-target notice.
- `git diff --check`: passed.
- Inspected all six source screenshots and both supplied image crops; verified image dimensions (1600 × 720 desktop, 720 × 720 mobile).
- Reviewed source for modal semantics, native Escape/focus containment, focus return, resize cleanup, overflow restoration, target sizes and reduced-motion handling.
- **Rendered/browser/manual interaction checks were not performed.** No browser surface is available in this session (`cua.getState()` returned no browsers; in-app browser creation reported unavailable). Source review and passing commands do not establish visual fidelity or accessibility acceptance.

## Experimental outer cap and mobile square

This is an owner-requested experiment, pending visual acceptance. Header and hero share a centered 2400px maximum outer width. The header surrounding region uses `rti-dark`; the hero-only wrapper uses the proposed `rti-hero-frame` token (`#18180F`, pending owner visual QA), with the page background remaining warm cream for following content; the existing 1360px inner content cap and gutters are unchanged. The photograph stays within the hero, using the existing `object-fit: cover` and `55% center` positioning. Ultrawide crops stop changing above 2400px; cover cropping remains intentional rather than stretching the image.

Below 40rem, hero minimum height is `max(100vw, 400px)` instead of 640px. It remains content-driven: there is no fixed height, overflow clipping or type reduction. Existing image sources, typography, CTA and 48px/40px vertical padding are preserved. The later neutral-overlay refinement is described below. Tablet/desktop height rules remain unchanged.

The following checks are **CSS geometry calculations and approximate local Noto font measurements, not browser screenshots or rendered-layout tests**. Pillow/FreeType measured the bundled fonts at heading weight 700 and body weight 400, with existing font sizes, spacing and word wrapping. Estimated occupied height includes text, rule, CTA and vertical padding; browser shaping and rounding may differ.

| Mobile viewport | Preferred hero minimum | Inner width | Existing heading size | Estimated occupied height |
| --------------- | ---------------------- | ----------- | --------------------- | ------------------------- |
| 320px           | 400px                  | 280px       | 27px                  | 344px                     |
| 375px           | 400px                  | 335px       | 28.9px                | 351px                     |
| 390px           | 400px                  | 350px       | 30px                  | 355px                     |
| 430px           | 430px                  | 390px       | 33.1px                | 366px                     |
| 480px           | 480px                  | 440px       | 37px                  | 380px                     |

The measurements suggest a practical starting point at ordinary text size, with a three-line heading and two-line intro at these widths. The 400px floor is necessary below 400px, so 320/375/390px are intentionally taller than square. At 390px only about 45px remains beyond the estimated content and padding: this is a text-led composition with less uninterrupted photograph than the former 640px hero. Retain content growth for zoom, font fallback or longer text; do not force an exact square. Visual readability, CTA visibility, crop balance and whether additional height is desirable still require browser review before drawing a final visual conclusion.

| Desktop viewport | Outer width | Dark gutter each side | Inner width | Hero minimum height |
| ---------------- | ----------- | --------------------- | ----------- | ------------------- |
| 1440px           | 1440px      | 0px                   | 1312px      | 742.5px             |
| 1920px           | 1920px      | 0px                   | 1360px      | 760px               |
| 2560px           | 2400px      | 80px                  | 1360px      | 760px               |
| 3440px           | 2400px      | 520px                 | 1360px      | 760px               |

Source review confirms that the cap uses `100%` (not viewport width) and leaves inner widths below their parent width. No overflow-hiding workaround was added. Actual horizontal overflow, crop appearance and mobile content fit remain unverified in a browser because this session exposes no browser surfaces. Human QA must cover all nine widths above, plus text zoom and the existing menu/sticky states.

## Tailwind CSS v4-first refactor

Standard layout, spacing, typography, responsive sizes, brand colors, borders, hover/active states, disabled-link styling, dialog backdrop, skip-link positioning and reduced-motion handling now use Tailwind utilities. The compact header uses a data attribute and responsive group variant; all interaction logic is unchanged. Existing brand tokens are reused. Custom numeric values retain the established type sizes, fluid formulas and outer cap rather than introduce a new visual scale.

Component-scoped CSS is limited to the shared active-page underline pseudo-element and responsive hero readability gradients. Keeping these selectors and layered gradients together is clearer than long pseudo-element/gradient class chains. A small shared `@utility content-width` in `layout.css` preserves the existing inner alignment without repeating its responsive formulas. Global fonts, theme tokens and accessibility defaults remain in the stylesheet; ordinary component CSS was not moved there.

The 2400px outer maximum, dark gutters, mobile `max(100vw, 400px)` minimum, image fallback/crop, text and CTA are preserved. Generated CSS was inspected for responsive sizing and compact/reduced-motion variants; browser visual and interaction regression checks remain pending as noted above.

## Component responsibilities

- `src/lib/components/layout/SiteHeader.svelte` is the former `Header.svelte`, moved without changing its contents. The root layout renders it exactly once before page content. It retains the skip link, wordmark, navigation, dialog, focus/scroll management, compact-header state and associated styling.
- `src/lib/components/home/Hero.svelte` owns the existing hero frame wrapper, section markup, responsive images, shared phone CTA and scoped gradients. Extraction adds no rendered wrapper or new props.
- `src/routes/+page.svelte` owns homepage SEO metadata and the single main landmark, composing `Hero` inside it. The layout retains global stylesheet/favicon responsibilities and contains no homepage-specific hero markup.

Source comparison verifies unchanged header contents and hero markup/styles (ignoring indentation), a single shared-header invocation, a single main landmark and unchanged SEO metadata. Type, lint and build checks pass. Browser verification of menu Escape/focus return/scroll locking, compact scrolling, image selection, CTA activation, layout shifts, horizontal overflow and visual appearance remains required; source equivalence does not establish rendered QA. Both components retain their independent 2400px outer caps, and the proposed hero-frame token is unchanged.

## Neutral hero overlay refinement

The overlay now uses only transparent neutral black, with no brand-color mixing. Mobile and tablet use 40% black at the top, increasing modestly to 45% at 45% of the hero height and remaining at 45% below it. There is no opaque bottom fade or stacked bottom gradient. Desktop (64rem and above) uses a left-to-right gradient: 65% black at the left, 45% at 45% width, and 8% at the right, retaining more of the terrace lighting on the image side.

Only overlay CSS changed. The source photographs and responsive formats, image positioning, text, CTA, component structure, sizing, 2400px cap, hero-frame token and brand palette are unchanged. Source review verifies these boundaries; the required type/lint/build/diff checks pass. Final perceived color balance and text contrast over the actual responsive crops still require owner visual QA; no rendered browser or contrast audit is claimed.

## Required human review and manual QA

Review code and compare against the approved screenshots at 390/768/1280/1440/1920px, with 320px and intermediate widths. Check crops, text contrast, heading wraps, logo legibility, sticky scrolling, and 200% text zoom/reflow. Check keyboard and touch opening/closing, Escape, focus containment/return, page scroll restoration, resizing an open menu to desktop, and reduced-motion preferences. Verify that future links neither navigate nor jump to the page top. Inspect responsive image selection and fallback in browser tools.

Owner approval and manual QA are required before acceptance and merge. This PR does not mark the entire homepage or roadmap chunk accepted.
