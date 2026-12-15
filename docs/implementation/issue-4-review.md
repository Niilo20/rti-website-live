# Issue #4 — homepage sections and footer review

Related issue: [Homepage 3/5](https://github.com/Niilo20/rti-website/issues/4).

## Delivered for review

- `home/ServicesPreview.svelte`: four cards: provisional **Remontit, Rakentaminen, Terassit** plus an explicitly labeled development-only fourth-service reservation. All names and descriptions require client confirmation.
- `home/ReferencesPreview.svelte`: four explicitly labeled content reservations with 4:3 image regions and olive caption areas. These are not published portfolio records.
- `home/AboutPreview.svelte`: responsive image/text composition with an explicit missing-portrait notice and pending introduction.
- `layout/SiteFooter.svelte`: shared footer rendered once after the page content by `+layout.svelte`; full-name typographic wordmark, navigation and centralized development contact number.
- `+page.svelte` composes Hero → ServicesPreview → ReferencesPreview → AboutPreview inside the existing main landmark. Header, hero, metadata, fonts and palette are unchanged. No components were moved.

The branch starts from `7aeb6ca` (PR #13) and integrates `2456635` from `origin/main` (PR #15, approved four-card Services specification), without conflicts or discarding Issue #4 work. No additional pages, dependencies, tests, hosting configuration or deployment changes were introduced.

## Owner decisions and content status

The latest owner decision and DESIGN.md supersede the earlier three-service requirement: four service cards and four references. **Remontit, Rakentaminen, Terassit** remain provisional and subject to client confirmation; the fourth category is unconfirmed. It is represented by a null entry in the component data and a visible development-only reservation, not an invented service. Replace that entry only once a genuine category is approved. All service descriptions remain outstanding. The owner also confirmed that reference/portrait materials are drafts and placeholders to be replaced later.

| Area        | Status                                                                     | Required before content acceptance                                                                                 |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Services    | Four-card structure implemented; provisional content only                  | Confirm all four genuine categories, including the missing fourth, and approve every description                   |
| References  | Four reserved cards implemented; final portfolio blocked by missing inputs | Select four genuine completed projects; approve photographs, publication permission, public descriptions and crops |
| About Mikko | Image/text structure implemented; final content blocked by missing inputs  | Supply an approved genuine portrait and factual introduction; approve the composition                              |
| Footer      | Shared structure implemented; contact content awaiting confirmation        | Replace centralized development number with verified number; supply any other details intended for publication     |

These components are ready for review as an unfinished content layout. **Issue #4 is not complete and must remain open.** Content acceptance, visual approval and launch are outstanding.

## Asset and design review

- Inspected the committed desktop, mobile and tablet homepage screenshots and historical mockup. The current references have no About Mikko section; its simple image/text layout follows the task's explicit direction and requires owner visual approval. No new visual identity or biography was inferred from the historical hero figure.
- Inspected a local thumbnail inventory of 49 original JPEGs under `/home/vesku/projects/rti/assets/reference-images`. They include construction stages and finished exterior/interior work, but no approved four-project selection or verified Mikko portrait was identified. No originals, inventory images or review screenshots were copied into `static/`.
- Public photography remains the approved hero assets only. The new sections deliberately contain no fake image elements, broken sources, guessed alt text or substituted stock/generated imagery.
- Responsive picture sources, intrinsic dimensions, meaningful alt text, lazy loading and crop QA for below-the-fold photographs must be completed when actual approved assets are selected. Text reservations are not a finished image implementation.

## Layout and interaction decisions

Existing brand tokens and the 1360px `content-width` utility are reused. Section compositions have a 2400px outer cap, with the cream background continuing beneath the hero, sand references section and dark footer. No new colors or global CSS were introduced.

Service cards stack below 40rem, use a 2 × 2 grid from 40rem, and four equal columns from 64rem. The Services heading/introduction stay above the cards at every width. Equal grid row sizing keeps cards aligned; desktop gaps and padding are reduced at 64rem before expanding again at 80rem to protect text width. Reference introductions move alongside their grids from 80rem. References use one column below 40rem and two above it to accommodate four items. About stacks below 48rem. The footer moves from one to two to three columns. Layout is content-driven, with `min-w-0` grid children and no fixed text heights. These choices require rendered comparison at reference and intermediate widths.

The footer repeats the owner-approved interim navigation: home resolves to `/`; future destinations use `href="#"`, prevent default activation and expose `aria-disabled="true"`. A visible note explains that other pages are in preparation. Links have at least 44px target height and inherit the existing light focus outline on the dark footer. Content cards are noninteractive; no fake read-more or project links are added.

The footer displays `contactPhone.display` as text, with a visible development-only warning, and adds no action to the unverified number. Existing header/hero telephone actions remain unchanged. No unverified address, email, business ID, location, project names or dates were copied from mockups.

## Verification and limitations

- `pnpm check`: passed, zero errors/warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed. Existing adapter-auto deployment-target notice remains; static adapter/prerender setup is still a separate pre-launch requirement. Deployment behavior was inspected and preserved.
- `git diff --check`: passed.
- Source comparison confirms unchanged header/hero components, one shared footer invocation, one main landmark and the existing single hero h1.
- **Browser visual, keyboard, touch, zoom, contrast and responsive QA were not completed.** Computer-use inventory returned no browsers; browser selection reported no browser available. A local dev-server attempt could not bind a port (`EPERM`); no HTTP smoke-test success is claimed.

## Required human code review and manual QA

Run `pnpm dev` in a browser-enabled local environment. Compare against the committed responsive references while accounting for the approved four-service/four-reference decision and pending content. Review at 320, 390, 768, 1024, 1280, 1440 and 1920px, intermediate widths around 640/768/1024/1280px, and 2560/3440px ultrawide. Verify:

- At 320/390px verify four stacked service cards; at 768px verify a balanced 2 × 2 grid; at 1024/1440/1920px verify one row of four equal cards with the heading above. Check breakpoint transitions, long Finnish words and future approved descriptions.
- Warm background transitions, 1360px alignment, card gaps, section spacing and text wrapping; no horizontal overflow or clipped content at 200% zoom.
- Header/hero crops and typography, existing mobile menu focus/close/scroll behavior and compact sticky-header transition after scrolling through the longer page.
- Keyboard focus visibility in the footer, functional home links, and future links that announce unavailable status and do not jump or navigate.
- Every unfinished region is visibly identifiable; temporary phone data is not mistaken for verified client contact information.
- Repeat visual, alt-text, lazy-loading, intrinsic-size, crop, contrast and performance checks after approved copy and photographs replace the reservations.

Owner acceptance and merge require human code review and manual QA. Leave the PR open and unmerged.
