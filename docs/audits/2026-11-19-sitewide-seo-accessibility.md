# RTI pre-launch SEO and accessibility audit — 19 November 2026

Related: [Issue #75](https://github.com/Niilo20/rti-website/issues/75).
Audited baseline: fetched `origin/main`, commit `a2298f226fc085310fe54e30d69aca661bd4a7ac`
(includes PR #74). Branch: `audit/issue-75-sitewide-seo-accessibility`.

## Executive summary

**Keep the site in development.** All five routes prerender successfully, have
unique Finnish titles/descriptions, and retain `noindex`. Static navigation,
service anchors and referenced assets resolve. The principal publication blockers
are fictional testimonials, outstanding content approval, missing font license
notices, and incomplete rendered accessibility/interaction verification.

Confirmed technical findings include absent current-page indicators in prerendered
navigation and inaccurate gallery image descriptions. Domain/canonical decisions,
final metadata and hosting verification remain open. Missing social metadata,
sitemap and structured data are preparation opportunities, not proof that this
small, internally linked site cannot be discovered.

This is an **audit report only**, using [WCAG 2.2 A/AA](https://www.w3.org/TR/WCAG22/)
as the accessibility review benchmark. It is not a conformance certification,
legal determination, client content approval or permission to publish. No fixes,
assets, roadmap, dependencies or publication settings were changed.

### Coverage and environment

- Inspected every route and its composed components, shared header/mobile menu,
  footer, contact configuration, service cards, gallery/carousel and lightbox.
  Read `AGENTS.md`, `ROADMAP.md`, `docs/design/DESIGN.md`, prior implementation
  reviews and PR #74. Historical documentation was checked against current code.
- Node `v26.13.1`, pnpm `11.22.0`; existing dependencies only. `pnpm check` passed
  with **0 errors/0 warnings**; `pnpm lint` and `pnpm build` passed. Build emitted
  only a `NO_COLOR`/`FORCE_COLOR` environment warning. Static adapter writes `build/`;
  root `+layout.ts` enables prerendering; no SPA fallback is configured.
- Parsed the actual five `build/*.html` documents using Python's HTML parser:
  metadata, headings, landmarks, IDs, links/fragments, image attributes, sources,
  current-page state and inert controls. Checked all **118 distinct asset URLs
  referenced by HTML**, CSS font URLs, and **59 explicit thumbnail/full-size
  pairs** against build files; no missing target found. This was a filesystem
  check, not an HTTP request for every asset. PIL inspected image dimensions and
  file sizes; four contact sheets of all full-size gallery images were visually
  reviewed, plus `rakentaminen/full-size/04.webp` individually. Contact sheets do
  not establish detailed accuracy of every alternative or thumbnail crop.
- Ran production preview on loopback `127.0.0.1:4173` and read responses without
  following redirects. All five canonical-shaped route paths returned **200**,
  byte-for-byte matching their built HTML. Each non-root trailing-slash path
  returned **308** to its slashless counterpart. `/palvelut.html` also returned
  **200**. An invented missing URL, `/saavutettavuusseloste` and `/sitemap.xml`
  returned **404**. `/robots.txt` and both favicons returned **200**. These are
  local preview results; production host behavior is **not tested**. Sandbox
  socket restrictions required approved execution outside the sandbox.
- **Rendered browser coverage: none.** Computer-use inventory returned no
  browsers; creating an in-app tab failed with `Browser is not available: iab`.
  A Firefox executable exists, but no connected controllable browser was available.
  No installed axe/Lighthouse/Playwright/Puppeteer tooling was found. No packages
  were added. Static inspection is not an equivalent to an axe scan or browser QA.
- Hydration, real keyboard/touch/assistive technology, viewport rendering,
  200%/400% zoom, orientation, network traces and Core Web Vitals are **not tested**.
  No live production domain was verified; no Lighthouse score, LCP, INP or CLS
  result is claimed. Required manual checks are specified below.

**Status vocabulary:** `confirmed` means observed in source/output/local HTTP or
asset inspection; `needs manual QA` means a specific browser/assistive-technology
check remains; `not tested` means no result exists; `not applicable` means the
relevant feature is absent. Severity is **blocker** (prevents publication),
**high** (substantial user risk or release evidence gap), **medium** (bounded
defect/preparation gap), or **low** (improvement). Severity on a pending test is
the risk if it fails, not an assertion that a defect has been reproduced.

## SEO findings

### Route-by-route baseline — confirmed

Each output has one title, one description, `lang="fi"`, UTF-8, an unrestricted
zoom viewport and `robots=noindex`. H1/H2/H3 counts include the footer's H2.

| Route          | Title                                                          | Description in output                                                                                   | H1/H2/H3 |
| -------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------- |
| `/`            | Rakennustyö Immonen – remontit ja rakennustyöt Kotkan seudulla | Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla. Rakennustyö Immonen.       | 1/5/4    |
| `/palvelut`    | Palvelut – Rakennustyö Immonen                                 | Rakennustyö Immosen palvelualueet: rakentaminen, remontit, korjaukset sekä terassit ja ulkorakennukset. | 1/6/0    |
| `/referenssit` | Referenssit – Rakennustyö Immonen                              | Rakennustyö Immosen kohdekuvat ja tarkemmat tiedot odottavat vahvistusta.                               | 1/5/0    |
| `/mikko`       | Mikko Immonen – Rakennustyö Immonen                            | Mikko Immonen on työskennellyt rakennusalalla 1980-luvulta lähtien ja yrittäjänä vuodesta 2000.         | 1/1/0    |
| `/yhteys`      | Ota yhteyttä – Rakennustyö Immonen                             | Ota yhteyttä Mikko Immosen puhelimitse tai sähköpostitse. Rakennustyö Immonen.                          | 1/1/0    |

All pages contain crawlable main text and real links to all five routes in three
navigation presentations. Homepage service cards reach four existing `/palvelut`
section IDs; the references CTA reaches `/referenssit`. No duplicate IDs or missing
internal route/fragment targets were found. The current-page-state defect is
**A11Y-01**, not a broken-link finding.

`static/robots.txt:3` allows crawling so robots can read the HTML `noindex`, which
is intentional. Do not substitute `Disallow: /`, remove `noindex`, submit the site
for indexing or treat `noindex` as privacy/access control. This matches
[Google's noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

### SEO-01 — Final metadata and local copy need editorial review

**Medium · confirmed · all route heads**, especially
`src/routes/+page.svelte:12`, `src/routes/referenssit/+page.svelte:11` and
`src/routes/yhteys/+page.svelte:10`.

**Evidence:** References still advertises an approval wait despite 59 images now
being present; its hero says “Kohdetietoja täydennetään.” The contact description's
“Ota yhteyttä Mikko Immosen puhelimitse” needs grammatical correction. Home metadata
names Kotka while the hero names Kymenlaakso; these can be compatible, but the
intended service area is not established by this audit. Titles are already unique
and modest in length; no keyword stuffing or duplicate descriptions were found.

**Expected/minimal follow-up:** Approve factual service area and route copy with
Mikko, then update only affected Finnish metadata/unfinished text. Retain the
biography dates only as owner-approved facts; do not add towns, credentials or
claims from inference. **Verify:** compare approved copy with all five built heads
and visible pages. Content publication gate: **CROSS-01**.

### SEO-02 — Production URL and canonical policy are unresolved

**Medium · confirmed absence; production behavior not tested · all routes.**

**Evidence:** No canonical links occur in the five built heads; repository
configuration supplies no confirmed production origin or explicit trailing-slash
override (`vite.config.ts:1`, `src/routes/+layout.ts:2`). Local preview redirects
slash variants but serves `/palvelut.html` as another 200 URL. A Vercel preview
mentioned in PR #74 does not establish the production domain.

**Expected/minimal follow-up:** Owner confirms HTTPS origin, www/non-www choice and
slashless/alternative policy. Then add self-referencing absolute canonicals and
verify host redirects/clean paths, `.html` aliases and a real 404 rather than a
homepage fallback. Do not guess the hostname or change the adapter for this.
[Google recommends absolute canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
**Verify:** request every chosen route and alternate form on the intended host;
inspect status/Location/head and follow relative navigation after a direct load.

### SEO-03 — No sitemap is generated

**Low · confirmed · site discovery.** **Evidence:** no `build/sitemap.xml` or
sitemap route; local request returns 404; robots.txt has no sitemap declaration.
All five pages are internally linked. **Expected/minimal follow-up:** after
SEO-02 and launch-content approval, provide a small sitemap of approved canonical
URLs and reference it in robots.txt; include a statement page only once built and
approved. [A sitemap is not essential for every small, well-linked site](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).
**Verify:** parse emitted XML, check URL/status/canonical consistency, and plan
submission only after explicit indexing permission.

### SEO-04 — Social sharing metadata has no approved inputs

**Low · confirmed absence · all route heads.** **Evidence:** no `og:*` or
`twitter:*` metadata in build output and no designated share-preview asset in the
reviewed configuration. Favicons exist; they do not specify a social preview.
**Expected/minimal follow-up:** select an approved genuine image and production
origin, then add route-relevant title/description, URL, image and image alternative
using the [Open Graph properties](https://ogp.me/). Decide whether an X card is
useful; no social account handle is assumed. **Verify:** inspect prerendered heads,
image response/dimensions and an actual share preview in the intended service.

### SEO-05 — Structured data must wait for verified business inputs

**Low · confirmed absence; additional facts not verified · site-wide.**
**Evidence:** no JSON-LD in output. `src/lib/contact.ts:1` explicitly records an
owner-verified phone and email; commits `8713e96` and `e7af295` establish that these
supersede the old placeholder number. Business identity is displayed, but legal
identity, business ID, publishable address, opening hours, exact service area and
production URL have not been verified in this audit.

**Expected/minimal follow-up:** ask Mikko which facts may be published. If useful,
choose appropriate business markup using only confirmed, visible facts; defer
Google LocalBusiness rich-result eligibility if required inputs are unavailable.
Never fabricate an address, hours, ratings or reviews to satisfy a validator.
[Google's LocalBusiness guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business)
does not make markup a launch prerequisite. **Verify:** compare every property
against approved content, then validate the resulting markup; fictional quotes
must never become review/rating schema.

### SEO-06 — Font transfer cost merits measurement; CWV is untested

**Medium · confirmed file sizes; performance impact not tested · all routes.**
**Evidence:** `src/routes/layout.css:5` declares local fonts with `swap`. Regular
Sans is **889,044 bytes**, Serif **795,420**, italic Sans **1,017,744**; the regular
pair totals **1,684,464 bytes**. Current testimonials request italic. Actual request
selection/cache behavior was not measured. Immutable output totals **143,987 bytes
JS / 46,131 bytes CSS** across all routes, not per-page transfer.

**Expected/minimal follow-up:** obtain a cold-load trace first; consider font
subsetting only if measured benefit justifies it and Finnish glyphs, weights and
licenses are preserved. Do not add speculative preloads or regenerate imagery.
**Verify:** throttled mobile/desktop trace, font swap/CLS and LCP; use field CWV
when sufficient production data exists. License blocker: **CROSS-02**.

### Images — confirmed foundations and limits

Hero pictures have mobile art direction, AVIF/WebP/JPEG choices, dimensions and
high fetch priority. Actual dimensions match declarations: home 1600×720/720×720;
other heroes 1600×550/600×450. Desktop AVIF heroes are approximately 54–98 KB.
Service and homepage references images are 600×300 with dimensions, async decoding
and lazy loading. They have one candidate per format, so desktop/high-DPR sharpness
needs visual review; no measured transfer defect justifies a rewrite.

Gallery thumbnails are WebP, at most 320px on their longest edge, totaling
**697,672 bytes** for 59 files; full-size pairs total **14,620,756 bytes**, referenced
by lightbox data rather than rendered as initial full-size images. Actual thumbnail
ratios vary; fixed 400×300 attributes plus CSS `aspect-[4/3] object-cover` deliberately
reserve a cropped tile, not the original aspect. Lightbox uses `object-contain`.
Do not sum all variants/full-size files as initial page load. Filenames are clear
for heroes/services; numeric gallery names are scoped by meaningful categories and
explicit paths, which alone is no reason to rename assets. Alternative accuracy is
**A11Y-02**; crops, download selection and loading shifts remain **A11Y-05/SEO-06**.

## Accessibility findings

### Confirmed foundations

All five documents have one header, main and footer, three named navigation
elements (including the closed mobile dialog), logical H1–H3 structure and no
duplicate IDs. `main#main` is focusable with `tabindex=-1`; the first skip link
targets it. Links/buttons have text or explicit accessible labels. Full-name
wordmark links are named while their images have decorative empty alternatives;
hero/decorative icons are also empty/hidden appropriately. Every rendered image
has an alt attribute. These are source/static findings, not screen-reader passes.

`tel:+358405534769` and `mailto:mikko.pekka.immonen@gmail.com` use centralized
owner-verified data, visible contact text and underlines in contact areas. No
development phone number was found in current rendered pages. Calling/email-client
handoff and mobile text wrapping were not exercised; no calls or emails were sent.

### A11Y-01 — Current page is absent from prerendered navigation

**Medium · confirmed static defect; hydrated behavior not tested · all routes,
header/mobile/footer.** **Evidence:** `SiteHeader.svelte:27` and
`SiteFooter.svelte:7` compare `page.url.pathname` with `resolve(href)`. Each built
document contains **zero `aria-current` attributes**; header `current-page` classes
are absent too. For example `/mikko` is compared with `./mikko` during prerendering.
This confirms the [PR #74 observation](https://github.com/Niilo20/rti-website/pull/74).

**Expected/minimal follow-up:** compare normalized route identity/pathnames,
keeping `resolve()` for link destinations. Provide one current link per navigation
presentation in SSR and after navigation. Installed SvelteKit server/client path
implementations differ; client source suggests the comparison can match after
hydration, but this is an inference, not an observed browser pass. Missing initial
orientation/underline is confirmed; a standalone WCAG AA failure is not inferred
solely from absence of this optional attribute. **Verify:** inspect all five raw
documents, then hydrated DOM/visual state on direct load, client navigation and
back/forward, including the open mobile menu.

### A11Y-02 — Some gallery alternatives misdescribe the photographs

**Medium · confirmed · `/referenssit`, `src/lib/utils/references.ts:41` and `:312`.**
**Evidence:** `rakentaminen/04.webp` says “Vaalea talo” but its full-size photograph
shows a blue-clad building. `saunat/05.webp` calls the gravel-filled foundation a
“Laatoitettu lattia”. Contact-sheet review found further descriptions needing
close review, not verified construction terminology. One value is reused for the
thumbnail button name, image and lightbox caption, spreading the error.

**Expected/minimal follow-up:** review all 59 pairs with the owner and correct
only inaccurate alternatives using observable detail, without inventing project
facts. [Text alternatives should convey the image's purpose](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html).
**Verify:** compare each thumbnail/full-size image with data, button name and
announced caption. This also affects SEO image context; do not create a duplicate
SEO task for the same correction.

### A11Y-03 — Keyboard, mobile menu and contact interaction need runtime QA

**High · needs manual QA · all routes; `SiteHeader.svelte:16`, `:31`, `:43`, `:149`.**
**Evidence:** source opens a named native modal, focuses Close, tracks expanded
state, locks root scrolling and closes/moves focus on desktop resize. Closed
dialog semantics should exclude its links. Static markup cannot establish actual
focus containment, Escape return or navigation cleanup.

**Expected/minimal follow-up:** test before changing code; make a small follow-up
only for reproduced failures. **Verify:** keyboard-only traverse skip link, cards,
navigation, footer and contact actions on every route; confirm logical order,
Enter/Space behavior and unobscured focus. At mobile/tablet, open with keyboard,
Tab/Shift+Tab both directions, Escape and Close, reopen, follow a route and resize
through 1024px. Focus/expanded state/scroll position and locking must recover;
background must stay inoperable while modal. Repeat short-landscape/touch and a
screen reader; confirm names/roles. Inspect contact handoff without placing a call
or sending mail. [Keyboard access](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
requires runtime verification here.

### A11Y-04 — Gallery/carousel and lightbox need runtime QA

**High · needs manual QA · `/referenssit`; `ReferenceGallery.svelte:15`, `:43`,
`ReferenceLightbox.svelte:17`, `:33`, `:46`, `:51`, `:123`.**

**Evidence:** four groups contain **12/27/10/10** images. Initial output marks
**43/59** thumbnail buttons inert, hidden and `tabindex=-1`, leaving four active
per group. Source moves two images, clamps endpoints, excludes thumbnails during
transitions, and disables motion for reduced-motion. Lightbox uses `showModal`,
close-button focus, explicit Tab cycling, scoped Left/Right handling, overflow
cleanup, trigger/fallback focus restoration and a polite caption region.

**Expected/minimal follow-up:** preserve the existing system unless tests expose
a defect. **Verify:** reach all images, including the odd final group page, using
keyboard and touch; offscreen/transitioning thumbnails must not receive focus.
Exercise rapid reversals and changed motion preferences. Open first/middle/last
images in each group, both arrows and endpoints; navigation must stay in that
group. Test Tab/Shift+Tab, Escape, Close, backdrop and focus return, including a
trigger outside the current thumbnail window; confirm scrolling is restored.

Specifically test clicks in the broad empty area around the centered panel:
backdrop code requires `event.target === dialog`, while the inner full-height
wrapper can receive that click. This is a source risk, not a reproduced failure.
Screen-reader check must confirm category, image alternative and updated count,
without lost/duplicated announcements; a live-region declaration alone does not
prove [status updates are conveyed](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).

### A11Y-05 — Reflow, focus, contrast, targets and motion need rendered checks

**High · needs manual QA · all routes; `layout.css:30`, `:57`, `:75`, hero styles,
gallery viewport and contact components.** **Evidence:** responsive layouts,
scroll clearance, component focus utilities, wrapping and reduced-motion guards
exist. Calculated opaque-token contrast: primary/background **11.03:1**;
secondary/surface **7.57:1**, secondary/sand **5.95:1**; inverse/dark **14.06:1**,
inverse/plum **7.51:1**, hover **9.68:1**, active **11.84:1**; plum/sand **5.90:1**.
These do not measure photographs, transparent text, masks, outlines or rendered
hover/disabled states. No confirmed rendered contrast/reflow defect is claimed.

**Expected/minimal follow-up and verification:** inspect every route at
**320, 390, 768, 1024, 1440 and 1920px**, around 640/1024px transitions, and portrait/
short landscape. Check home hero at **2400, 2560 and 3440px** for its cap and crops.
Test 200% text enlargement and 400% browser zoom from 1280px (320 CSS px), plus
line-height 1.5, paragraph spacing 2em, letter spacing .12em and word spacing .16em;
retain all content/controls without page-level two-direction scrolling. This
follows the [reflow review target](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

Check hero text against every crop, CTA transparent text, focus rings near gallery
clipping/masks, skip-link visibility and sticky-header obstruction, hover/active
and disabled states, and no reliance solely on color. Source icon buttons are
44px; measure actual targets/spacing, especially inline contacts. WCAG AA's
[24px minimum/spacing exceptions](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
must not be confused with a universal 44px requirement. Confirm
[visible focus](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
throughout. Repeat with reduced motion and watch font/image load shifts and
carousel focus stability; retain motion guards unless a failure is reproduced.

### Not applicable and not tested

**Not applicable to current content:** audio/video alternatives and captions,
form labels/errors, authentication, checkout, time limits and drag-only controls;
none of these features is implemented. Gallery movement has buttons, not a
required dragging gesture. This is not an exhaustive success-criterion matrix.

**Not tested:** axe/Lighthouse scans, assistive-technology announcements and
reading order, hydrated `aria-current`, actual focus/scroll/touch, browser zoom,
orientation and rendered contrast. A11Y-03–05 are actionable QA work, not passes.
Run available automated scans on each route and open modal state when a browser
is available, then manually investigate their results; a clean scan cannot certify
accessibility.

## Cross-cutting findings and publication blockers

### CROSS-01 — Fictional testimonials and approval gaps prevent publication

**Blocker · confirmed · homepage and unfinished content.** **Evidence:**
`TestimonialsPreview.svelte:4` contains exactly two fictional example quotes;
`:39` visibly labels them as examples, but after the quotations. They remain
fictional even with this notice. `ServicesPreview.svelte:3` says every category/
claim awaits Mikko's approval; the homepage no longer shows the old draft-service
notice. `ContactSection.svelte:11` explicitly awaits approval; References hero,
description and category copy remain provisional/generic. The footer says the
site is under construction. None is launch-ready evidence of client approval.

**Expected/minimal follow-up:** before publication, replace quotes with authentic,
consented, approved anonymous feedback or remove/hide the section; approve service,
reference and contact copy, area claims and photo publication rights. Keep consent
evidence/private identities out of Git. Do not infer every biography claim is false
merely because other copy is pending. **Verify:** owner/Mikko sign-off on the final
rendered copy and photos; search source and output for example/unapproved copy;
review indirect customer identifiability. Coordinate **SEO-01/A11Y-02**.

### CROSS-02 — Original Noto license notices are missing

**Blocker · confirmed repository gap · `static/fonts/`, all pages.**
**Evidence:** three redistributed WOFF2 files exist, without corresponding original
OFL notices in static/docs; `docs/design/DESIGN.md:44` explicitly requires those
notices before public distribution. **Expected/minimal follow-up:** obtain and
include the original notices matching these exact fonts/provenance; do not invent
license text or change fonts as an audit shortcut. **Verify:** compare notices
with supplied font sources and confirm they are included in distribution. This
reports the repository's release requirement, not a new legal opinion.

### CROSS-03 — Accessibility statement needs evidence and a scope decision

**Medium · confirmed missing page; legal applicability not tested ·
`/saavutettavuusseloste`, footer.** **Evidence:** no route or footer link exists;
local request returns 404. `ROADMAP.md` Phase 2F Task 3 requests a separate page
based on real audit evidence. Its absence is not classified here as a statutory
breach. [Traficom describes several classes of covered operators/services](https://www.saavutettavuusvaatimukset.fi/fi/soveltamisala-kuulummeko-lain-piiriin);
RTI's legal status, relevant service classification, funding and possible
exemptions have not been verified. A small-business label alone is insufficient
for a legal determination.

**Expected/minimal follow-up:** separately confirm legal scope and applicable
standard with an appropriate adviser/authority; distinguish the chosen WCAG 2.2
benchmark from any statutory baseline. For the planned statement, collect the
assessment date, assessor/methods, route/browser/assistive-technology coverage,
known defects with limitations, remediation intentions and approved feedback
channel/responsible handler. Centralized contacts are owner-verified, but their
use for accessibility feedback and response arrangements need approval.
[Traficom's statement guidance](https://www.saavutettavuusvaatimukset.fi/fi/saavutettavuus-selosteen-laatiminen)
requires understanding actual shortcomings. **Verify:** finish A11Y-03–05,
fact-check the statement with the owner, add the separately assigned route/footer
link, and test it. A voluntary factual statement is possible; do not draft a
declaration of full compliance from this limited audit.

## Prioritized backlog — suggested small issues, not created

| Order | Suggested task / owner                                | Scope and acceptance evidence                                                                                                                   |
| ----- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| P0    | Approve launch content / Mikko + WOLFY                | CROSS-01 and SEO-01; genuine consented quotes or removal, approved service/area/reference/contact copy and photo rights. No indexing changes.   |
| P0    | Supply matching font notices / asset owner            | CROSS-02; exact original notices included with distribution.                                                                                    |
| P1    | Normalize current-page detection / Dingu              | A11Y-01 only; five SSR pages plus hydrated/direct/client/back-forward checks.                                                                   |
| P1    | Review gallery alternatives / owner + Dingu           | A11Y-02; review 59 pairs and correct descriptions without moving assets.                                                                        |
| P1    | Run interaction and responsive audit / WOLFY + tester | A11Y-03–05; desktop/mobile keyboard, screen reader, touch, zoom, contrast and scan evidence. Split actual defects into focused fixes afterward. |
| P1    | Confirm production URL and hosting / owner            | SEO-02; origin, aliases, redirects and real 404 evidence. Then a narrowly scoped canonical/approved metadata PR.                                |
| P2    | Prepare accessibility statement / owner + Dingu       | CROSS-03; legal scope decision, honest evidence-based wording, approved feedback handling and tested footer link.                               |
| P2    | Add sitemap and social previews / Dingu after inputs  | SEO-03–04; canonical URL list and approved share image; keep development noindex.                                                               |
| P2    | Measure loading, then consider fonts / tester + Dingu | SEO-06; cold-load evidence before asset changes.                                                                                                |
| P3    | Decide verified business markup / Mikko + Dingu       | SEO-05; optional, only supported public facts and successful validation.                                                                        |

All follow-up implementation requires assignment and its own review. None of
these issues was created and no remediation was performed by this audit.

## Pre-launch checklist — all require explicit review

- [ ] Resolve CROSS-01/02; obtain Mikko's final copy/photo approval and genuine
      testimonial consent, or remove the examples. Review remaining draft notices.
- [ ] Resolve A11Y-01/02; complete A11Y-03–05 and record actual browsers/devices,
      assistive technology, widths, zoom, contrast and any remaining defects.
- [ ] Decide accessibility-statement legal scope and finish the separately
      assigned factual statement/footer link; approve feedback responsibility.
- [ ] Confirm production HTTPS domain, preferred hostname/path policy, valid 404
      and redirects. Approve unique route metadata and exact canonicals.
- [ ] Decide sitemap/robots publication configuration, approved share image/social
      metadata and optional verified structured data. Do not list nonexistent pages.
- [ ] Measure real mobile/desktop loading and image/font stability; check favicon
      16/32px appearance and approved crops in a browser. No scores are assumed.
- [ ] Verify the intended hosting environment retains development `noindex` until
      launch approval; review preview indexing controls separately from production.
- [ ] Obtain **WOLFY human review and explicit launch permission before removing
      any `noindex`**. Remove it only in a separately authorized launch change,
      check built HTML and response headers on every route, then consider sitemap
      submission/Search Console. Do not block crawler access to hide `noindex`.

**Handover:** report-only PR for human code review and manual QA. Stop for
**WOLFY APPROVAL**; do not merge, implement the backlog or publish.
