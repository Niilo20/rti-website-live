# Issue #86 — voluntary accessibility information

Prepared 24 November 2026 on `feat/issue-86-accessibility-statement`, from
`origin/main` at `cf67c77`. Related: [Issue #86](https://github.com/Niilo20/rti-website/issues/86).

## Scope and editorial basis

Add `/saavutettavuusseloste` as a Finnish voluntary information draft, composed
from a dedicated `AccessibilityStatement.svelte` component. Link it only from the
shared footer, with its own current-page state. Keep the five main navigation
items and their route logic unchanged. Reuse the existing palette, typography,
content gutters, metadata component, shared canonical and static adapter.

The applicability review and voluntary direction come from the owner's issue
update of 23 November. Reviewed Traficom's
[scope guidance](https://www.saavutettavuusvaatimukset.fi/en/scope-does-act-apply-us)
and [statement guidance](https://www.saavutettavuusvaatimukset.fi/en/information-about-accessibility-statement)
on 24 November. The issue also references the
[Digital Services Act](https://www.finlex.fi/fi/lainsaadanto/2019/306).
An informational construction-business site without online contracting does not
ordinarily appear to require a statutory statement under the facts supplied.
This is a preliminary inference, not a definitive legal determination. Reassess
if the facts change, including qualifying public funding or an in-scope consumer
service; microenterprise provisions may then also matter. The page makes no
statutory-duty, legal-exemption, certification or full WCAG-conformance claim and
does not copy mandatory regulator escalation procedures into a voluntary draft.

Internal evidence underlying the brief public assessment summary:

- [21 November rendered QA](2026-11-21-issue-82-rendered-accessibility.md),
  internal Chromium/axe and interaction/layout checks, with fixes #91–#94 merged
  on 21–23 November. The original report's failures must be read with those fixes.
- Owner-reported zoom/text enlargement, keyboard, menu, galleries/lightbox,
  iPhone 11, contacts and visual checks, plus the limited Orca homepage-heading
  smoke test, as recorded in Issue #86 by 23 November. These are attributed owner
  results, not new tests performed in this task.
- The single 23 November homepage mobile Lighthouse accessibility score reported
  in the issue. A score does not prove conformance; scores are kept out of the public copy.

Untested screen-reader journeys and device/browser combinations are assessment
limits, not confirmed defects. The new page was not part of the earlier five-page
assessment. Later owner feedback on this implementation is recorded below.
The prepared date is 24 November, matching this implementation, not the old audit.

The email is imported from `src/lib/contact.ts`. Its business-contact verification
does not constitute approval for accessibility feedback. Owner/Mikko confirmation
remains a publication gate here, without exposing internal approval instructions
to visitors. No response deadline or new business fact is promised.

## Sitemap and publication decision

Keep the exact five URLs approved in #84. Do **not** add this editorial draft to
the sitemap now. It remains reachable from every footer and prerenders normally;
sitemap omission is not an access or indexing safeguard. All six HTML pages
retain `noindex`. Before launch, approve the statement and feedback channel, then
explicitly revisit adding its canonical URL in the scoped #84/launch work and
verify hosted sitemap/robots behavior. No deployment, indexing submission,
Cloudflare setting or publication change is part of this PR.

## Initial implementation verification on 24 November

- `pnpm check`: PASS, zero errors/warnings.
- `pnpm lint`: PASS.
- `pnpm build`: PASS; static output includes `saavutettavuusseloste.html`.
  Only the existing `NO_COLOR`/`FORCE_COLOR` environment warning appeared.
- `git diff --check`: PASS.
- Parsed all six built HTML documents: one title, description, canonical and
  `robots=noindex` per page; each canonical matches its production route.
- Existing runtime Playwright 1.62.1 with headless Chromium 151.0.7922.34, Linux,
  local production preview at `http://127.0.0.1:4173`; no dependencies installed.
  One-off scripts/screenshots are temporary `/tmp/rti86-*` working evidence, not
  repository test infrastructure.
- New route HTTP 200; one H1 and four H2s. Normal rendered widths **320, 390, 640,
  768, 1024, 1440, 1920 × 900**: no horizontal document overflow. Inspected full-page
  screenshots at 390 and 1440: readable prose, natural wrapping, spaced sections
  and visible draft/feedback notices. This is sampled review, not owner visual approval.
- **200% CSS text enlargement**, keeping viewport/root/layout dimensions unchanged,
  at 320, 390 and 768: no horizontal document overflow. This is not native zoom.
- At 390 × 844, keyboard Tab → skip link → Enter focuses main → Tab reaches the
  feedback email. Its focus outline is plum, 3px, and the focused link is onscreen.
  Mobile menu opens on the new route, Escape closes it and returns focus to its
  opener; main menu still has the logo plus five original page links.
- Homepage footer link navigates to the new page; back/forward return correctly.
  The new footer link alone has `aria-current=page` on the statement route.
  No runtime page errors were observed in this sequence.
- Local sitemap response still has exactly five entries, excluding the draft.
  Verified the proposed `mailto:` destination without opening a mail client or
  sending a message.

## Review revision — 24 November

[Latest WOLFY feedback](https://github.com/Niilo20/rti-website/pull/104#issuecomment-7124174380)
reports **manual QA approved for the implementation**, but explicitly withholds
merge approval pending the public wording revision. This is owner-reported
acceptance, not additional independent testing by Dingu.

The same feedback reports **Lighthouse Accessibility 100 on every site page**.
These are owner-reported automated audit results, not reproduced by this PR.
No per-page run artifacts or additional browser/device details were supplied in
that comment. The scores do not establish complete WCAG conformance or
comprehensive assistive-technology testing.

Replaced the public copy with the suggested visitor-focused Finnish baseline:
introduction, assessment, limitations and feedback, plus the original preparation
date. Removed the draft callout, internal approval/QA instructions, detailed test
inventories, scores, QA dates and WCAG-level disclaimers. Kept the verified email
import and adjusted the description to match the concise copy. Canonical handling,
footer-only link, noindex and five-entry sitemap remain unchanged.

The email remains a proposed accessibility-feedback channel in this draft;
owner/Mikko confirmation is still required before publication. Request WOLFY
review of the revised wording. Keep Issue #86 open and do not merge.

### Verification of the wording revision

- Reran `pnpm check` (zero errors/warnings), `pnpm lint`, `pnpm build` and
  `git diff --check`: PASS. Only the existing color-environment build warning.
- Fresh local production preview at `http://127.0.0.1:4174`, same existing
  Playwright/Chromium versions as above. Rechecked 320/390/640/768/1024/1440/1920px
  widths: no horizontal document overflow. One H1 and three H2s match the new
  introduction/assessment/limitations/feedback structure.
- Rechecked CSS 200% text enlargement at 320/390/768: no horizontal document
  overflow. This does not independently verify native browser zoom.
- Rechecked skip-link activation, main focus and next-Tab feedback email focus:
  PASS, with the visible plum outline and correct existing mailto destination.
  Footer navigation and back/forward history: PASS; no runtime page errors.
- Inspected updated full-page screenshots at 390/1440: readable text and wrapping,
  with the internal callout and test inventory removed. This is Dingu's sampled
  visual check; WOLFY review of the revised copy is still requested.
- Parsed all six built HTML heads: unique title/description/canonical entries,
  matching route canonicals and retained noindex. Revised page description also
  feeds the shared Open Graph metadata. Exact five-entry sitemap preserved.
- No new Lighthouse, screen-reader or physical-device test was run for this
  revision. Owner-reported scores and manual approval above remain distinct.

## Remaining human QA and publication gates

Native **200% browser zoom was NOT VERIFIED by Dingu**. Headed Chromium shortcut and profile
zoom attempts did not establish a changed zoom factor (devicePixelRatio stayed
about 1.05); no pass is inferred. Repeat native 200%/400% zoom with keyboard and
mobile menu in the owner's browser. The CSS enlargement result above is separate.

No new screen-reader, real mobile-device or comprehensive WCAG criterion audit
was performed. Owner should review landmarks/headings/reading order, feedback
link announcement, keyboard/focus at zoom, touch targets and visual readability
on the new page. No new axe/Lighthouse scan is claimed for it.

The owner approved implementation manual QA as recorded above; WOLFY review of
the revised copy and final editorial approval are still required. Mikko and
the owner must confirm the feedback channel before publication. Update the draft
as tests/site content change. Keep `noindex` until separately approved launch work;
this PR must not be merged without explicit WOLFY APPROVAL.
