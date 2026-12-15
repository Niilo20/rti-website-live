# Open Graph preparation — 23 November 2026

Related: [Issue #84](https://github.com/Niilo20/rti-website/issues/84).
Baseline: `origin/main` at `4a4d485`, including merged canonical and sitemap PRs
#101 and #102. This implements the bounded social metadata scope approved in
Issue #84 on 23 November; it does not complete deferred release acceptance.

## Image source and export

The owner selected the existing homepage terrace photograph. Available desktop
JPEG, WebP and AVIF files are 1600 × 720; the mobile variants are 720 × 720. No
larger original was found in the repository. The JPEG source is
`static/images/hero/terassi-ilta-desktop.jpg`.

The dedicated export is `static/images/social/rti-og.jpg`: **1200 × 630**, RGB,
progressive JPEG, **214,932 bytes** (about 210 KiB). The crop is biased to the right
to preserve the terrace, pergola and dining furniture as the subject. The export
was visually inspected; WOLFY's final composition review remains required.
No text, logo, watermark or generated imagery was added. All six original
terrace hero assets remain byte-for-byte unchanged.

Reproduction using the installed ImageMagick tool (no project dependency):

```sh
magick static/images/hero/terassi-ilta-desktop.jpg -crop 1360x714+240+6 +repage -resize 1200x630 -strip -interlace Plane -quality 85 static/images/social/rti-og.jpg
```

GIMP MCP was unavailable; ImageMagick performed only cropping, resizing and JPEG
encoding. Mikko's image publication/rights clearance remains a launch dependency.

## Metadata implementation and content approvals

`PageMetadata.svelte` owns the document title, description and social tags.
Each of the five routes passes its existing title and description once, so normal
and Open Graph metadata share the same values. No title or description copy was
changed. The component adds website type, site name, Finnish locale, reactive
route URL, absolute image URL, descriptive Finnish image alternative text, exact
dimensions and JPEG type. Both the existing canonical layout and `og:url` use
the shared `productionOrigin` and reactive `page.url.pathname`.

The minimal `twitter:card=summary_large_image` declares the intended large-image
card presentation; no social handles or duplicate platform-specific copy added.
No page body, styling, navigation, canonical, sitemap, robots or `noindex`
behavior was changed. Svelte manages the route component's head lifecycle;
hydrated navigation and back/forward still require browser verification.

The [canonical metadata review](2026-11-23-canonical-metadata.md) records existing
copy approval gaps: homepage service area/promotional wording, service claims,
unfinished Referenssit description and contact introduction. These remain
development metadata under `noindex`, not newly approved final publication copy.
In particular, Referenssit still says its details await confirmation. Obtain
Mikko's verified final descriptions before launch rather than inventing claims.

## Verification

- `pnpm check`: passed, zero errors/warnings.
- `pnpm lint`, `pnpm build` and `git diff --check`: passed.
- Parsed all five built HTML heads: exactly one of every expected Open Graph
  property and one Twitter card declaration; exact shared values, route-specific
  title/description, absolute image URL, dimensions and canonical-matching URL.
- Compared document titles/descriptions with the baseline route sources: unchanged.
  Exactly one canonical and one `robots=noindex` per built page remain.
- Local Vite preview: all five pages return HTTP 200 with matching head metadata.
  The image returns HTTP 200 as `image/jpeg`, matching the static file bytes.
- Validated the JPEG format, RGB mode, dimensions and size; visually inspected
  both source and export. Verified original hero assets unchanged, existing five
  sitemap URLs preserved and built robots.txt unchanged from the baseline.
- Browser control reported no available browser. Hydrated route transitions,
  back/forward, visual/responsive and assistive-technology QA were not performed.
  No third-party scraper or hosted preview result is claimed.

## Deferred acceptance — keep Issue #84 open

- WOLFY human code/manual QA, final crop review, hydrated navigation/back-forward
  head checks and explicit approval before merge.
- Mikko's photo publication rights and final factual copy approval.
- On Cloudflare, verify actual sitemap/robots response types, served canonical
  and Open Graph URLs, public JPEG access and Facebook/LinkedIn/WhatsApp previews
  where possible. The absolute image URL intentionally uses
  `https://rakennusimmonen.fi/images/social/rti-og.jpg`, even on a Vercel preview.
  A scraper visiting that preview will request the production-domain image; the
  preview's local asset does not prove the production URL is reachable before
  domain setup/deployment. Preview protection can also prevent scraper access.
- No deployment, DNS/redirect changes, publication, indexing or Search Console
  submission performed. Retain `noindex` until separate explicit publication
  approval and a separately scoped launch change; consider submission only after
  its removal and hosted verification.
