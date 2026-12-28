---
affected_files: []
cycle_number: 3
mission_slug: open-door-overlay-01MAY60D
reproduction_command:
reviewed_at: '2026-12-28T13:47:33Z'
reviewer_agent: claude::designer-dagmar
wp_id: WP01
---

# WP01 reopened: align with Doc Kitty's shipped contract (doc-kitty PR #569, 4698eaf)

Doc Kitty published its markup and neutral CSS (contracts/open-door-surfaces.md). WP01's CSS predates it and conflicts:
- `container: ok-title` on `.dk-title--backdrop` overrides Doc Kitty's `container: dk-title`, which breaks its layout queries. Doc Kitty owns the grid, the 30rem switch, the fallback and print: drop the theme's layout.
- The scrim is the `background` of the full-width body in the wide layout. The plaque look must come through the scrim token and the theme's cosmetics, not by re-laying the body.
- The hero host moved out of the body.
- Tables: Doc Kitty emits the whole stacked state; use the hook `.dk-table--stack :is(td, th)[data-label]::before` and drop the provisional @container and the row cards.
- Footer: Doc Kitty styles the headings; keep only the theme's face.
