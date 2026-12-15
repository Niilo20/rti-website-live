# Canonical and route metadata review — 23 November 2026

Related: [Issue #83](https://github.com/Niilo20/rti-website/issues/83).
Baseline: `origin/main` at `8d8bf13`.

## Confirmed URL decision and implementation

The owner confirmed `https://rakennusimmonen.fi` (HTTPS apex, no `www`) in
Issue #83 on 23 November 2026. `src/lib/site.ts` defines this production origin
once for canonical metadata and later sitemap/social work.

The shared layout emits one absolute canonical using the production origin and
`page.url.pathname`, available during prerendering and reactive during client
navigation. Query strings and fragments are excluded. The current routes are `/`,
`/palvelut`, `/referenssit`, `/mikko` and `/yhteys`: root retains `/`; the other
canonical paths have no trailing slash, matching existing navigation and
prerendered routes. This prepares preferred URLs; it does not establish deployed
redirect behavior. No adapter, route slug or trailing-slash configuration changed.
All five route-level `noindex` directives remain. No sitemap, robots.txt, Open Graph,
structured data or publication changes are included.

## Route-by-route metadata review

All five titles and descriptions remain distinct. Only the confirmed contact
grammar defect was changed: “Mikko Immosen” → “Mikko Immoseen”.

| Route          | Canonical                                | Title                                                          | Description                                                                                             | Editorial decision                                                                                                                                                                                                                  |
| -------------- | ---------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | `https://rakennusimmonen.fi/`            | Rakennustyö Immonen – remontit ja rakennustyöt Kotkan seudulla | Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla. Rakennustyö Immonen.       | Retained. Mikko must confirm the intended service area (metadata: Kotka; hero: Kymenlaakso) and promotional wording before launch. These areas may be compatible; no factual correction was inferred.                               |
| `/palvelut`    | `https://rakennusimmonen.fi/palvelut`    | Palvelut – Rakennustyö Immonen                                 | Rakennustyö Immosen palvelualueet: rakentaminen, remontit, korjaukset sekä terassit ja ulkorakennukset. | Retained; categories match the page. Service claims and final wording still need Mikko’s approval.                                                                                                                                  |
| `/referenssit` | `https://rakennusimmonen.fi/referenssit` | Referenssit – Rakennustyö Immonen                              | Rakennustyö Immosen kohdekuvat ja tarkemmat tiedot odottavat vahvistusta.                               | Retained as development wording. Photos exist, but publication approval and final descriptive copy remain outstanding; the hero also says “Kohdetietoja täydennetään.” Replace this unfinished metadata only against approved copy. |
| `/mikko`       | `https://rakennusimmonen.fi/mikko`       | Mikko Immonen – Rakennustyö Immonen                            | Mikko Immonen on työskennellyt rakennusalalla 1980-luvulta lähtien ja yrittäjänä vuodesta 2000.         | Retained; matches the visible biography. No new dates or credentials introduced.                                                                                                                                                    |
| `/yhteys`      | `https://rakennusimmonen.fi/yhteys`      | Ota yhteyttä – Rakennustyö Immonen                             | Ota yhteyttä Mikko Immoseen puhelimitse tai sähköpostitse. Rakennustyö Immonen.                         | Grammar corrected; phone/email methods exist and are owner-verified in `src/lib/contact.ts`. The visible introduction still awaits Mikko’s approval.                                                                                |

## Verification and limits

- `pnpm check`: passed, zero errors/warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed with the existing static adapter.
- Parsed all five generated HTML heads: exactly one canonical, title, description
  and robots directive each; exact canonical URLs and metadata match the table;
  each robots value remains `noindex`. Titles and descriptions are unique.
- `git diff --check`: passed.
- No rendered-browser, visual, responsive or assistive-technology QA performed for
  this metadata-only change. Hydrated navigation/back-forward head updates still
  need human browser review. No visible layout or interaction changes intended.

## Outstanding deployment and approval acceptance

Issue #83 must stay open after this implementation PR. At deployment, configure
Cloudflare and verify actual HTTPS, apex/`www` redirects, slash policy, `.html`
aliases, real HTTP 404 responses, redirect chains and served head/response metadata
on the intended host. Recheck every chosen route and alternate URL form; make any
corrections from observed behavior. No production HTTP behavior was tested here.

Obtain Mikko’s approval of unfinished factual/service-area copy and publication
rights. WOLFY code review and manual QA remain required before merge. Keep
`noindex` until a separate explicit launch approval and separately scoped launch
change. Sitemap and social metadata belong to Issue #84.
