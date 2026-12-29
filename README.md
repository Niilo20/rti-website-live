# Rakennustyö Immonen — Website

Static Finnish website built with SvelteKit, Svelte 5, TypeScript and Tailwind CSS v4. The site has six pages: `/`, `/palvelut`, `/referenssit`, `/mikko`, `/yhteys` and the footer-linked `/saavutettavuusseloste`.

Mikko owns the production repository, [`Niilo20/rti-website-live`](https://github.com/Niilo20/rti-website-live). The original development repository, [`Niilo20/rti-website`](https://github.com/Niilo20/rti-website), contains the historical issues and pull requests linked below. Wolfy remains the authorized developer and technical reviewer. Production pull requests target `main` in `Niilo20/rti-website-live` and require explicit **WOLFY APPROVAL** after human code review and manual QA.

## Local development

Use Node.js `24.21.0` from `.node-version` and pnpm `11.22.0` from `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Validate and serve the production build locally with the same asset routing configuration intended for Cloudflare.

```sh
pnpm check
pnpm lint
pnpm build
git diff --check
pnpm exec wrangler dev --local
```

## Cloudflare Workers Static Assets

Cloudflare Workers Static Assets serves production at `https://rakennusimmonen.fi`. Strict `adapter-static` prerenders the six content pages and the dedicated `/404` route into `build/`. The `/404` route generates `build/404.html` with the normal site header and footer. Cloudflare’s `404-page` routing serves this document with HTTP 404 for missing paths. Asset and navigation links use root-relative URLs so they work at any missing URL depth. `drop-trailing-slash` normalizes HTML URLs to their extensionless canonicals. See [Cloudflare HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) and [custom 404 routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

SvelteKit's `+error.svelte` uses the same content component and shared layout, with the actual error status. Both error pages carry `noindex`.

Cloudflare Workers Builds is connected to the production repository. Check the following settings and GitHub App access before an approved production release. A merge to the connected production branch can trigger a deployment, so obtain separate WOLFY deployment approval before a merge that would trigger one. See [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) and the [build image version selection](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/).

| Setting           | Value                       |
| ----------------- | --------------------------- |
| GitHub repository | `Niilo20/rti-website-live`  |
| Worker name       | `rti-website-live`          |
| Custom domain     | `rakennusimmonen.fi`        |
| Repository root   | `/`                         |
| Production branch | `main`                      |
| Build command     | `pnpm build`                |
| Deploy command    | `pnpm exec wrangler deploy` |

Wrangler declares the apex as the sole Worker custom domain. The `www` redirect is managed through Cloudflare Redirect Rules.

### Owner-verified production behavior

- The Cloudflare nameserver migration is complete, and the production domain is active and connected to the Worker.
- HTTPS on the apex returns HTTP 200.
- A Cloudflare Redirect Rule redirects HTTPS requests for `www.rakennusimmonen.fi` to the apex with HTTP 301. Cloudflare Always Use HTTPS redirects HTTP to HTTPS with HTTP 301. The tested redirects preserve the path and query parameters.

### Preview access and indexing

- Keep preview builds disabled until reviewer access is configured. Non-production branch builds must never deploy to the production custom domain or run the production deploy command. If hosted previews are needed, use isolated Worker Previews with Cloudflare Access and verify that signed-out visitors cannot reach branch aliases or immutable deployment URLs. See [Workers Builds branch controls](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) and [Preview URL protection](https://developers.cloudflare.com/workers/previews/custom-domains/#protect-preview-content).
- Review any existing Vercel project separately for its Git repository connection and preview access.
- Wrangler sets `workers_dev: false` and `preview_urls: false`. After the approved production deployment, verify both settings in Cloudflare and check anonymously that the public `workers.dev` endpoint and previously known preview/version URLs no longer serve the site. These hosted checks are pending.
- The five primary pages are intended to be indexable after the indexing release is deployed. The accessibility statement and error pages retain `noindex`; keep `robots.txt` crawlable so crawlers can read it. `noindex` does not restrict access.
- Keep the existing five canonical URLs in `sitemap.xml`. The voluntary accessibility statement remains footer-linked, carries a self-canonical and `noindex`, and stays out of the sitemap pending an explicit indexing decision in [#86](https://github.com/Niilo20/rti-website/issues/86).
- After human review, manual QA and explicit WOLFY approval, release the indexing change to the apex production host. Keep preview access restricted or disabled and verify that alternate Worker and version URLs do not serve the site. Verify production responses and Cloudflare crawler settings before submitting the sitemap; check for unexpected `X-Robots-Tag` headers and crawler restrictions.

### Handover and rollback

Wolfy confirmed business ID `1618341-1` on 8 December 2026. Font provenance and license verification are complete in [#79](https://github.com/Niilo20/rti-website/issues/79). [PR #110](https://github.com/Niilo20/rti-website/pull/110) removed the example testimonials, and [#111](https://github.com/Niilo20/rti-website/issues/111) corrects the References meta description.

1. Record Wolfy's code review and manual QA approval and Mikko's final content, photo rights and contact approval. Confirm that the existing email may receive accessibility feedback. Record GitHub and Cloudflare access and account recovery arrangements outside Git.
2. Before an approved production deployment, record the release commit, pinned toolchain and known-good Worker version. Record the current domain and redirect settings for incident recovery. Confirm that Workers Builds reserves the production deploy command for `main`.
3. After the approved deployment, verify the disabled Worker and preview URLs as described above. Recheck the apex HTTPS response and both redirects with path and query preserved. On all six routes check direct 200s, slash and `.html` redirects, canonical URLs and the expected indexing directives. Check an unknown nested URL and a missing asset for real HTTP 404s with the Finnish error page. Confirm served sitemap and robots content and types, the OG image and social previews when publicly reachable. On mobile and desktop, review keyboard navigation, the menu, gallery and back/forward behavior, and verify the phone and email actions on a real device.
4. If a release regresses, restore the previous healthy version through the Workers dashboard or `pnpm exec wrangler rollback <version-id>`. If it is unavailable, rebuild the known-good commit with its pinned toolchain and deploy it after approval. For a first cutover or a DNS/redirect incident, restore the recorded previous hosting and routing settings separately. Repeat the hosted checks, including the applicable indexing safeguards. See [Workers rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).

## Project references

- [Roadmap](ROADMAP.md) covers current release gates and historical implementation phases.
- [Design reference](docs/design/DESIGN.md) records the approved visual direction.
- [Agent working agreement](AGENTS.md) describes the branch, review and approval process.
- [Font provenance](static/fonts/README.md) records the three bundled Noto fonts and their OFL notices.
- Reference gallery images use explicit thumbnail and full-size paths and alt text in `src/lib/utils/references.ts`. Existing homepage image paths are separate from the gallery pairs.
