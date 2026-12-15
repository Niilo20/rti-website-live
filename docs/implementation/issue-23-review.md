# Issue #23 — Services editorial refinement

The latest owner follow-up supersedes the previous introduction-above-four-horizontal-cards rule for smaller desktop screens. The composition now uses stacked cards below 40rem, introduction above a 2 × 2 grid from 40rem, introduction left / 2 × 2 cards right from 64rem, and introduction left / four cards right from 96rem. The existing 1360px content cap, gutters and 280px introduction width remain unchanged. At 1280, 1360 and 1440px the introduction now stays on the left.

The References section uses a side-by-side composition from 80rem. Services can use 64rem because its text cards need less width than reference imagery: at 1024px, the 896px content container minus the 280px introduction and 40px gap leaves a 576px grid, or 280px per card with a 16px gap. Cards grow to about 408/448/488px at 1280/1360/1440px. At 1536px the capped 1360px container supports four 248px cards beside the same introduction. These are geometry calculations, not rendered QA evidence.

## Card refinement

- One data-driven inline SVG rendering path replaces category-specific markup. Home, roof truss, hammer and fence icons use a common 24-unit viewBox, 36px rendered size, 1.5-unit strokes and round caps/joins. Decorative SVGs remain hidden from assistive technology and unfocusable.
- Existing olive, secondary earth and plum tokens provide restrained icon variation. The warm surface token remains unchanged; decorative borders use the existing subtle-border token at 50% opacity. No new palette values or dependencies were introduced.
- Cards use consistent 24px padding, 20px from icon to title and 8px from title to description. Natural flex content replaces shared internal subgrid rows so longer titles do not pull neighbouring descriptions away from their headings. Cards retain equal height within each grid row. The list aligns to the start at every width to avoid stretching internal content to match the introduction's height.
- Per the owner's follow-up, all four original Stitch categories and descriptions now appear as development placeholders: Remontit, Rakentaminen, Korjaukset, and Terassit & pihatyöt. The Stitch introduction is restored. One visible notice identifies every text and service name as draft content awaiting Mikko's confirmation.

This supersedes the initial implementation's neutral fourth-service reservation **only for development presentation**. The visual direction and responsive composition are approved; the exact category names, descriptions, editorial heading and introductory claims are not verified business facts. Mikko must confirm all content before publication. The PALVELUT eyebrow uses the plum accent, preserving the owner’s local bold-weight edit. Each card ends with a plum LUE LISÄÄ → visual placeholder. These aria-hidden spans have no role, tab stop, destination or handler; they must become real accessible service links with meaningful names once approved destinations exist. A 24px minimum gap and automatic top margin align the visual endpoints within each row without setting card heights. This explicitly supersedes the earlier omission of visual actions. No service links, buttons or routes were added. Issue #4 retains factual completion and Issue #6 retains comprehensive QA.

## Latest composition verification

The earlier icon pass inspected the original desktop, tablet and mobile Stitch screenshots and rendered the four SVG definitions together in a temporary Inkscape contact sheet to inspect geometry, relative size, strokes and colors. This was icon-only inspection, not a browser or responsive page check. The latest composition change preserves that icon geometry.

- Inspected generated static HTML: four service cards, four aria-hidden visual placeholders and no links, buttons, link/button roles or tab stops in the Services section.
- `pnpm check`: passed; zero errors and warnings.
- `pnpm lint`: passed.
- `pnpm build`: passed; static output generated.
- `git diff --check`: passed.
- Browser discovery returned no available browsers. No rendered page viewport, text zoom, overflow, keyboard or touch QA was performed in this session.

Owner visual/manual review remains required for the latest cards and longer copy at 390, 768, 1024, 1280, 1440, 1536 and 1920px, plus 320px fallback, 1360px and immediately around the 640/1024/1536px transitions (639/641, 1023/1025, 1535/1537px). Check wrapping, icon weight, natural card heights, surface/border harmony and text zoom/reflow. Leave PR #24 open and unmerged until explicit owner approval; do not close Issue #23 automatically.
