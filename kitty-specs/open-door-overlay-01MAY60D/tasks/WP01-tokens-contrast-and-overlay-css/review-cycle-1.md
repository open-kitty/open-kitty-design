---
affected_files: []
cycle_number: 1
mission_slug: open-door-overlay-01MAY60D
reproduction_command:
reviewed_at: '2026-12-28T11:43:58Z'
reviewer_agent: claude::reviewer-renata
wp_id: WP01
---

# WP01 review cycle 1: REJECT (reviewer-renata, independent subagent)

Majors:
1. Coarse-pointer and 1.5rem touch targets never apply: Doc Kitty's scoped `.dk-machine-links:where(.astro-x) a:where(.astro-x)` and `.dk-page-formats ... a` are (0,1,1) and load later than the overlay.
2. Stack-card cosmetics at `@container (max-width: 30rem)` do not match Doc Kitty's stacked layout (40rem default, build-time). With the 33rem column every opted-in table stacks on desktop without its cards. The comment claiming "the same condition" is false.

Minors: aside tables and blockquotes lose Starlight's accent-tinted borders; `text-muted` on `surface-1` (stack labels) is unchecked; `pill-visited-border` is below 3:1 and should be a recorded choice; the scrollbar thumb uses `border-strong` (below 3:1).

Notes: Starlight's `table {display:block; overflow:auto}` may make the table the scroller rather than the region (Doc Kitty 0.11 owns this); a hero image would land in the plaque; the h2 gap is 2.25em (81px); heading links' wrapper defeats the rhythm selectors.
