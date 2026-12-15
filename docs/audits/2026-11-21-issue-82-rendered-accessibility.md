# RTI rendered accessibility and interaction QA — 21 November 2026

Related: [Issue #82](https://github.com/Niilo20/rti-website/issues/82),
[previous audit](2026-11-19-sitewide-seo-accessibility.md).
Baseline: freshly fetched `origin/main`, **`44a494bc31496fca3d53217a0cb73d78abb49dfc`**,
including merged #80/#81 fixes (PRs #89/#90). Branch:
`audit/issue-82-rendered-accessibility`.

**Result: five reproduced findings, tracked in four follow-up issues.** Normal-size
page geometry, skip links, most navigation, all 59 gallery photographs and lightbox
keyboard controls worked in Chromium. Backdrop dismissal, enlarged text, narrow
hero contrast and gallery focus visibility need correction. Screen-reader and
native browser zoom checks remain open. This report does **not** establish WCAG
2.2 AA conformance, final acceptance or publication approval.

## Environment and method

- Linux; **headless Chromium 156.0.8078.4**, existing Playwright **1.62.1**;
  mouse/keyboard automation, rendered DOM measurements and screenshot inspection.
  Device scale 1 except the separately identified mobile touch emulation.
- Production build served at `http://127.0.0.1:4173` with
  `pnpm preview --host 127.0.0.1 --port 4173`. Sandbox blocked sockets/browser startup;
  approved execution outside the sandbox enabled both. No deployment was used.
- Computer-use inventory had no connected browser/apps. Existing runtime
  Playwright, cached Chromium and cached **axe-core 4.11.0** were discovered locally;
  no package installation or project dependency change was necessary.
- Read `AGENTS.md`, `ROADMAP.md`, design reference and the previous audit. Phase 2G
  is absent from this main revision: read its proposed text in the still-open
  [PR #77](https://github.com/Niilo20/rti-website/pull/77), without merging it.
- One-off test scripts, JSON measurements and screenshots are in local
  `/tmp/rti82*`; they are temporary working evidence, not repository test infrastructure.
  Reproduction steps and material measurements are recorded below so this report
  remains usable without those files. Screenshot inspection was sampled, not a
  human visual sign-off of every captured page/width. Full-page screenshots may
  leave offscreen lazy images unloaded; that alone was not recorded as a defect.
- **Assistive technology: NOT TESTED.** Orca is installed, but this session has no
  usable connected desktop/speech-reading workflow. DOM/axe results are not an AT test.

**Statuses:** PASS = observed within the stated method; FAIL = reproduced;
NOT TESTED = no execution of that check; NEEDS HUMAN QA = a specific remaining
validation/interpretation. Medium severity = bounded readability/interaction
problem; low = recoverable focus presentation problem. No critical blocker was
established by this limited browser review.

## Test matrix

All five routes were loaded directly and exercised after hydration. Normal layout
tests used **320, 390, 639, 640, 641, 768, 1023, 1024, 1025, 1440 and 1920 × 900**.
Portrait checks also used 390 × 844 and 768 × 1024; short landscape used 844 × 390.

| Route          | Normal-width horizontal overflow | Skip/main + Tab/Shift+Tab at 390/1440 | Text spacing at 390 | CSS 200% text enlargement at 390 | axe at 390/1440 |
| -------------- | -------------------------------- | ------------------------------------- | ------------------- | -------------------------------- | --------------- |
| `/`            | PASS                             | PASS                                  | PASS                | FAIL, QA82-02                    | 0 violations    |
| `/palvelut`    | PASS                             | PASS                                  | PASS                | FAIL, QA82-02                    | 0 violations    |
| `/referenssit` | PASS                             | PASS; gallery caveats below           | PASS                | FAIL, QA82-02                    | 0 violations    |
| `/mikko`       | PASS                             | PASS                                  | PASS                | FAIL, QA82-02                    | 0 violations    |
| `/yhteys`      | PASS                             | PASS                                  | PASS                | FAIL, QA82-02                    | 0 violations    |

- **PASS — navigation:** skip link is the first Tab stop, visible above the header;
  Enter focuses `main`. Closed dialogs/offscreen thumbnails were excluded from
  traversal. Header order: logo → five desktop links → phone, or logo → mobile-menu
  button. Main controls and footer were traversed forwards/backwards. Sampled focus
  indicators remained visible; gallery exceptions are QA82-04/05.
- **PASS — current route:** all three navigation presentations had matching
  `aria-current="page"` after each direct load. Mobile client navigation through all
  five routes and back/forward history updated them correctly. Desktop/mobile
  underlines were present in inspected renders. This is runtime evidence for #80.
- **PASS — services/contact:** all four homepage cards activated with Enter and
  reached their correct `/palvelut#…` section, about 208px below the viewport top
  while the compact header ended around 66–68px. Contact links exposed the central
  verified phone/email destinations. **NOT TESTED:** external dialer/mail-client
  handoff; no call or message was initiated.
- **PASS — mobile-menu actions:** at 320/390/768/1023px, Space opens and focuses Close;
  Escape and Close restore the opener, expanded state and root overflow. Wheel input
  over the open menu did not move the background (`scrollY` 0 → 0); attempting to
  focus background content failed. Route selection closed/unlocked the menu. An
  open menu resized 1023 → 1024px closed, focused the visible home logo, and stayed
  closed on return to mobile. Short-landscape menu content remained reachable.
- **NEEDS HUMAN QA — menu focus wrapping:** no background link received focus, but
  Chromium sometimes reported `document.activeElement === document.body` for one
  Tab stop between the last menu link and logo, with no page focus outline. The
  next Tab reentered the menu; Escape returned the opener. Repeat in a headed
  browser to distinguish browser-chrome traversal from an unwanted in-page focus
  stop. Strict continuous Tab/Shift+Tab containment is **not marked PASS**.
- **PASS — galleries:** all four categories (12/27/10/10 images), every thumbnail
  page in both directions, keyboard Enter and pointer activation, including final
  pages **9–12 / 25–27 / 7–10 / 7–10**. The 27-image group leaves one empty slot.
  Hidden/inert thumbnails rejected focus; initial keyboard traversal reached only
  four per category. Repeated rapid next/previous reversals settled with four active
  thumbnails. Endpoint focus caveat: QA82-04.
- **PASS — lightbox:** every one of the 59 full-size images loaded, matched its
  thumbnail path, and retained its matching alt/caption/count. First/last boundaries
  did not leave the category; pointer previous/next and Left/Right worked. Tab and
  Shift+Tab cycled enabled controls at first/middle/last states. Escape and Close
  restored the opening thumbnail even after navigating to another full-size image;
  body overflow recovered. A 390px touch emulation opened/closed menu and lightbox
  and advanced to image 2/12. Actual touch hardware is **NOT TESTED**. Backdrop: FAIL.
- **PASS — reduced motion:** all categories were exercised at 390/1440 with both
  preferences. Focused lifecycle checks confirmed `transition-property: none`, no
  slide transition events and four active thumbnails with reduced motion; ordinary
  slides temporarily had zero active thumbnails, recovering to four. Changing the
  preference mid-transition also recovered. A retained `0.2s` duration with property
  `none` is not a motion defect. Other motion/OS combinations need human QA.
- **PASS — measured geometry:** document/body width equalled viewport width in all
  55 normal route/width combinations and short-landscape checks. No broken completed
  image was detected in that sweep. Home photo width capped at 2400px, centered
  with 80px margins at 2560 and 520px at 3440; header spanned the viewport.
- **NEEDS HUMAN QA — targets/load stability:** measured menu/gallery/lightbox icon
  controls were 44 × 44px. Inline footer phone/email were about 100 × 22 / 232 × 19px;
  inline-text exceptions/spacing need contextual review, not an automatic failure.
  Single local 390px initial loads recorded small layout-shift totals: home .01664,
  Palvelut/Referenssit .00060, Mikko .00097, Yhteys .01989. These are neither field
  Core Web Vitals nor proof of stable slow-network/device loading; follow #85.

**Automated scan: PASS within scope.** Thirteen axe scans: each route at 390/1440,
open mobile menu at 390, and open lightbox at 390/1440. Tags:
`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, `best-practice`; **zero violations**.
Contrast remained `incomplete` on the photographic hero routes and open lightbox
(up to seven nodes per scan). These are unresolved scan checks, not passes. The
manual pixel analysis below found defects that axe did not report.

## Reproduced findings

### QA82-01 — FAIL · medium · lightbox backdrop

`/referenssit`, `ReferenceLightbox.svelte`.
[Follow-up #91](https://github.com/Niilo20/rti-website/issues/91).

**Reproduce:** Chromium, 390 × 900: open Rakentaminen image 1/12; click **(195,137)**
above the panel (panel top ≈275). At 1440 × 900 click **(65,450)** to its left
(panel left ≈107). **Expected:** a completed click outside the panel closes it.
**Observed:** both points hit the full-height layout DIV outside `.lightbox-panel`;
the dialog stays open. Clicking **(2,2)** closes it. Escape/Close also work.

**Method/evidence:** real pointer events, `elementFromPoint`, panel geometry,
open-dialog state and screenshots. This reproduces the previous audit's suspicion.
**Minimal correction:** recognize outside-panel pointer-down/click on the wrapper
as well as dialog, preserving inside clicks and drag protection. **Verify:** both
sizes/points, inside clicks, drag-out, Escape/Close and trigger-focus restoration.

### QA82-02 — FAIL · medium · enlarged text overflows on every route

Headings, Palvelut hero and Yhteys email.
[Follow-up #92](https://github.com/Niilo20/rti-website/issues/92).

**Reproduce:** Chromium, 390 × 844; after fonts load, snapshot then double computed
font sizes of body descendants, keeping root size, layout dimensions and viewport
unchanged. This console snippet reproduces the text-only CSS exercise:

```js
const elements = [...document.querySelectorAll('body *')];
const sizes = elements.map((e) => parseFloat(getComputedStyle(e).fontSize));
elements.forEach((e, i) => e.style.setProperty('font-size', `${sizes[i] * 2}px`, 'important'));
```

**Expected:** text stays readable within its container. **Observed document widths:**
home **571**, Palvelut **547**, Referenssit **538**, Mikko **490**, Yhteys **484px**.
For example, Mikko's 60px H1 word “rakentamisesta” needs 470px in a 350px container;
Yhteys email reaches x≈484. Palvelut hero text can extend outside its clipped frame.
A separate root-font 200% exercise also overflowed. Text-spacing alone (line-height
1.5, paragraph margin 2em, letter spacing .12em, word spacing .16em) did not expand
the page at 390px; combined root enlargement/spacing did.

**Method/evidence:** rendered scroll/container measurements and screenshots.
These are CSS enlargement tests, **not** native browser text-only zoom or 400% zoom.
**Minimal correction:** safe wrapping for long headings/email and shrinkable,
wrapping hero text. **Verify:** all routes at 320/390, enlarged text plus spacing,
and real browser zoom, preserving normal design.

### QA82-03 — FAIL · medium · narrow hero contrast

Primarily `/palvelut`; homepage subtitle at 320px.
[Follow-up #93](https://github.com/Niilo20/rti-website/issues/93).

**Reproduce:** Chromium, device scale 1, height 900, page at scroll top; inspect the
following text positions. Foreground is **rgb(246,239,230)** in each case.

| Route / width | Text                 | Font         | Glyph coordinate | Background RGB | Contrast |
| ------------- | -------------------- | ------------ | ---------------- | -------------- | -------- |
| Palvelut 320  | Rakennuspalvelut     | 28px bold    | 224,162          | 136,147,142    | 2.78:1   |
| Palvelut 390  | Rakennuspalvelut     | 30.03px bold | 269,190          | 140,149,143    | 2.70:1   |
| Palvelut 320  | Hero description     | 14px regular | 272,221          | 149,149,151    | 2.62:1   |
| Palvelut 390  | Hero description     | 14px regular | 164,242          | 122,123,114    | 3.75:1   |
| Palvelut 768  | Hero description     | 18px regular | 423,254          | 120,128,133    | 3.52:1   |
| Home 320      | Kymenlaakso subtitle | 14px regular | 151,334          | 126,112,98     | 4.20:1   |

**Expected:** at least 3:1 for these large bold titles, 4.5:1 for regular copy.
**Observed:** lower local contrast where the photograph is bright under letters.
**Method:** preserve layout and capture text transparent for background pixels;
capture text white/black to identify the same solid glyph pixels (≥90% coverage),
then calculate sRGB foreground/background contrast there. Whole text-box minima
were used only for screening; bright gaps between letters were not called failures.
Palvelut/References desktop text-box samples at 1024/1440/1920 cleared their
thresholds; this does not certify all crops, states or pixels.

**Minimal correction:** strengthen existing narrow-screen readability overlays;
retain approved photographs/palette. **Verify:** same pixels, every responsive crop,
intermediate widths and human readability review on real displays.

### QA82-04 — FAIL · low · gallery endpoint loses visible focus

`/referenssit`, `ReferenceGallery.svelte`.
[Follow-up #94](https://github.com/Niilo20/rti-website/issues/94).

**Reproduce:** Chromium, 390 × 900 or 1440 × 900; keyboard-focus Rakentaminen's
“Seuraavat kohteen kuvat”; press Enter four times, allowing each slide to finish.
**Expected:** useful visible focus after reaching the endpoint. **Observed:** final
activation disables the focused button and `document.activeElement` becomes BODY,
with no outline. Shift+Tab recovers “Edelliset kohteen kuvat”; Tab can proceed to
the next category. This is recoverable, not a keyboard trap.

**Method/evidence:** keyboard events, active-element log and screenshot.
**Minimal correction:** move focus deliberately to an enabled gallery control or
visible thumbnail when disabling the activating control. **Verify:** both endpoints
in all categories, reverse traversal, reduced motion and lightbox focus return.

### QA82-05 — FAIL · low · thumbnail focus outline is partly clipped

`/referenssit`, `ReferenceGallery.svelte`; also tracked in #94.

**Reproduce:** Chromium, 390 × 900 or 1440 × 900; Tab to a first-row thumbnail.
**Expected:** the full focus indicator is visible. **Observed:** at 390px, the first
button and gallery clip both start at **y=554**; its **3px outline / 5px offset**
extends outside the viewport and loses its top segment. Bottom-row outlines lose
their bottom segment. Side segments remain visible; no standalone WCAG failure is
asserted from partial clipping alone.

**Method/evidence:** actual keyboard-focus screenshot and clipping geometry.
**Minimal correction:** vertical ring clearance or an inset indicator while keeping
offscreen thumbnails excluded. **Verify:** every gallery edge/page and narrow widths.

## Remaining human QA and handover

- **NOT TESTED:** native 200% browser/text-only zoom and **400% browser zoom** from
  1280px; 320px viewport geometry is only a reflow proxy. Repeat all routes at those
  zoom settings with keyboard, menu and lightbox; check loss/overlap/two-axis scrolling.
- **NOT TESTED:** screen-reader landmarks, heading order, names, modal announcements,
  reading order, caption/count updates and route-change announcements. Test with
  NVDA/Firefox or VoiceOver/Safari (record actual versions), including all four groups.
- **NEEDS HUMAN QA:** headed menu wrap behavior described above; real iOS/Android
  touch/scroll locking, orientation changes, hover/active/disabled contrast and final
  focus visibility across all target sizes; dialer/mail handoff without completing
  a call/message. Review image descriptions factually; matching UI strings do not
  independently establish accuracy of every #81 alternative.
- Address [#91](https://github.com/Niilo20/rti-website/issues/91),
  [#92](https://github.com/Niilo20/rti-website/issues/92),
  [#93](https://github.com/Niilo20/rti-website/issues/93) and
  [#94](https://github.com/Niilo20/rti-website/issues/94) in focused follow-ups;
  rerun their reproduction steps. Keep remaining #82 checks open until performed.
- Node **v26.13.1**, pnpm **11.22.0**: `pnpm check` **PASS (0 errors/0 warnings)**,
  `pnpm lint` **PASS**, `pnpm build` **PASS**; build emitted only the existing
  `NO_COLOR`/`FORCE_COLOR` environment warning. `git diff --check` **PASS**.
  Static adapter/prerender remain intact; all five rendered heads retained `noindex`.

Only this report is changed in the PR. No website components, styles, content,
assets, dependencies or indexing settings were changed; no fixes were implemented.
**Human code review, manual QA and explicit WOLFY APPROVAL are required. Do not merge
or publish on the basis of this report.**
