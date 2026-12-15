# Rakennustyö Immonen — Website

Static Finnish website built with SvelteKit, Svelte 5, TypeScript and Tailwind CSS v4. The site has six pages: `/`, `/palvelut`, `/referenssit`, `/mikko`, `/yhteys` and the footer-linked `/saavutettavuusseloste`.

Mikko owns the canonical GitHub repository, [`Niilo20/rti-website`](https://github.com/Niilo20/rti-website), which was transferred from `VesaMalaska/rti-website`. Wolfy remains the authorized developer and technical reviewer. Pull requests target `main` and require explicit **WOLFY APPROVAL** after human code review and manual QA.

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

Cloudflare Workers Static Assets is the selected production host. Strict `adapter-static` prerenders the six content pages and the dedicated `/404` route into `build/`. The `/404` route generates `build/404.html` with the normal site header and footer. Cloudflare’s `404-page` routing serves this document with HTTP 404 for missing paths. Asset and navigation links use root-relative URLs so they work at any missing URL depth. `drop-trailing-slash` normalizes HTML URLs to their extensionless canonicals. See [Cloudflare HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) and [custom 404 routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

SvelteKit's `+error.svelte` uses the same content component and shared layout, with the actual error status. Both error pages carry `noindex`.

After separate deployment approval, configure Workers Builds in the owner's Cloudflare account with the following values. If an existing Workers Builds connection is present, verify its repository and GitHub App access before using it. Set up any Git integration with the owner's explicit approval, since connecting the production branch can trigger a deployment. See [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) and the [build image version selection](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/).

| Setting           | Value                       |
| ----------------- | --------------------------- |
| GitHub repository | `Niilo20/rti-website`       |
| Worker name       | `rti-website`               |
| Repository root   | `/`                         |
| Production branch | `main`                      |
| Build command     | `pnpm build`                |
| Deploy command    | `pnpm exec wrangler deploy` |

### Preview access and indexing

- Keep preview builds and public preview URLs disabled until reviewer access is configured. If hosted previews are needed, use isolated Worker Previews with Cloudflare Access and verify that signed-out visitors cannot reach either branch aliases or immutable deployment URLs. Review any existing Vercel project separately for its Git repository connection and preview access. See [Preview URL protection](https://developers.cloudflare.com/workers/previews/custom-domains/#protect-preview-content).
- All six pages currently send a robots `noindex` meta directive, including when built from a preview branch. Keep `robots.txt` crawlable so crawlers can see the directive. `noindex` does not restrict access.
- Keep the existing five canonical URLs in `sitemap.xml`. The voluntary accessibility statement remains footer-linked, carries a self-canonical and `noindex`, and stays out of the sitemap pending an explicit indexing decision in [#86](https://github.com/Niilo20/rti-website/issues/86).
- After separate WOLFY publication approval, release the indexing change only to the apex production host. Keep preview access restricted or disabled, retain `noindex` in preview artifacts (or a preview-only `X-Robots-Tag: noindex`), and disable or protect alternate Worker and version URLs. Verify both production and preview responses before submitting the sitemap.

### Handover and rollback

Wolfy confirmed business ID `1618341-1` on 8 December 2026. Font provenance and license verification are complete in [#79](https://github.com/Niilo20/rti-website/issues/79). [PR #110](https://github.com/Niilo20/rti-website/pull/110) removed the example testimonials, and [#111](https://github.com/Niilo20/rti-website/issues/111) corrects the References meta description.

1. Record Wolfy's code review and manual QA approval and Mikko's final content, photo rights and contact approval. Confirm that the existing email may receive accessibility feedback. Record GitHub and Cloudflare access and account recovery arrangements outside Git.
2. Before an approved cutover, record the release commit, prior hosting/DNS and redirect settings, and the known-good Worker version if one exists. Keep the prior host available during cutover. Save the release commit and toolchain pins so the static build can be reproduced even after Cloudflare drops an older version.
3. After an approved deployment, verify `https://rakennusimmonen.fi`, HTTP-to-HTTPS and the `www` redirect with path and query preserved. On all six routes check direct 200s, slash and `.html` redirects, canonical URLs and the expected indexing directives. Check an unknown nested URL and a missing asset for real HTTP 404s with the Finnish error page. Confirm served sitemap and robots content and types, the OG image and social previews when publicly reachable, and anonymous preview isolation. On mobile and desktop, review keyboard navigation, the menu, gallery and back/forward behavior, and verify the phone and email actions on a real device.
4. If a release regresses, restore the previous healthy version through the Workers dashboard or `pnpm exec wrangler rollback <version-id>`. If it is unavailable, rebuild the known-good commit with its pinned toolchain and deploy it after approval. For a first cutover or a DNS/redirect incident, restore the recorded previous hosting and routing settings separately. Repeat the hosted checks, including the applicable indexing safeguards. See [Workers rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).

## Project references

- [Roadmap](ROADMAP.md) covers current release gates and historical implementation phases.
- [Design reference](docs/design/DESIGN.md) records the approved visual direction.
- [Agent working agreement](AGENTS.md) describes the branch, review and approval process.
- [Font provenance](static/fonts/README.md) records the three bundled Noto fonts and their OFL notices.
- Reference gallery images use explicit thumbnail and full-size paths and alt text in `src/lib/utils/references.ts`. Existing homepage image paths are separate from the gallery pairs.
