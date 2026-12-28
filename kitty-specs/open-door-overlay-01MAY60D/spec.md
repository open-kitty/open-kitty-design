# Mission Specification: Open Door overlay treatment

**Mission Branch**: `issue-15-open-door`
**Created**: 2026-12-28
**Status**: Draft
**Input**: open-kitty-design#15 (Operation Open Door, grounding §2.4 and the
cross-repository contract §2.10). It styles the markup of doc-kitty#562
(title backdrop), #563 (footer headings) and #564 (tables).

## Intent

Open Kitty documentation sites should read as "a guildhall, a library and a
workshop, not a corporate documentation portal wearing cat ears". The Doc
Kitty overlay in this package gives every Open Kitty site:

- the chapter-opener look for pages that set `title_backdrop`;
- a reading treatment: measure, heading rhythm, blockquotes, links, focus and
  touch targets;
- tables that read well in a column and on a phone;
- a footer whose machine-data groups have headings and Open Kitty pills.

It does this in CSS and tokens only, on classes Doc Kitty or Starlight emit.
The package never carries illustration: the site owns its art.

## Grounding

`research/grounding.md` (target files, invariants, gates, discovery verdicts).

## Operator rulings in force

- **D1 (grounding §2.9)**: title backdrop is a Doc Kitty capability; this
  package styles it.
- **D4**: stacked mobile tables are in scope; Doc Kitty owns the semantics and
  the breakpoint.
- **28 Dec, unit**: initialize Spec Kitty in this repository and run a Mission.
- **28 Dec, measure**: first `--dk-width-content: 33rem` with 16px body text;
  re-ruled to **36rem** after the overflow measurements (relayed by the
  coordinator, confirmed with the Operator in this session). Avoid absolute
  pixel values in new CSS where a relative unit can do.
- **28 Dec, table stack breakpoint** (coordinator, with Doc Kitty's
  confirmation): the theme sets `--dk-table-stack-below: 30rem` through its
  `tokens`, so phones stack and the desktop column keeps marked tables.

## User Scenarios & Testing

### User Story 1: A chapter opener (Priority: P1)

A reader opens a governance page that sets `title_backdrop`. The title,
status, date and description sit over Purple Paws art on a plum plate, in
light and in dark theme, with the art visible beside the text.

**Why this priority**: it is the most visible part of Operation Open Door.

**Independent Test**: a fixture page with the §2.10 markup, rendered in both
themes at 1440, 1024 and 390 px wide, with page art, default art, no image
(plain) and a long title.

**Acceptance Scenarios**:

1. **Given** a backdrop page, **When** it renders in light or dark theme,
   **Then** the art fills the opener, the text sits on a plum panel on the start
   side with cream DINish title text, a gold rule under the title and an
   outlined status pill, and text contrast is at least 4.5:1 over the real image
   pixels behind the text.
2. **Given** the image fails to load or is absent, **Then** the plate's solid
   plum still carries the text at the same contrast.
3. **Given** a column narrower than the opener breakpoint (30rem, Doc
   Kitty's), **Then** the art becomes a compact crop above the text, and the
   text uses the page's colours (Doc Kitty's narrow layout).
4. **Given** a plain page (no backdrop), **Then** nothing about its title
   changes from today.
5. **Given** keyboard focus inside the opener, **Then** the focus ring is
   visible against the plum (gold, not the light theme's purple).

### User Story 2: Comfortable reading (Priority: P1)

A reader reads a long guidance page on a laptop.

**Acceptance Scenarios**:

1. **Given** body prose in DINish at 16px, **Then** the column holds about
   85 characters a line (measured at 36rem: median 85, range 77–94).
2. Headings have a clear rhythm: more space above than below, so each heading
   belongs to the text after it.
3. A blockquote is set off by a gold rule, not by colour of text alone.
4. Prose links are underlined in every state; hover thickens the underline.
5. Every focusable element shows the Open Kitty focus ring.

### User Story 3: Tables on any screen (Priority: P2)

1. **Given** a table wider than the column, **Then** it scrolls inside a
   labelled region that shows a focus ring when focused with the keyboard.
2. **Given** an opted-in descriptive table on a narrow column, **Then** each row
   reads as label–value pairs (Doc Kitty's stacked state), the label taken from
   `data-label` and set in DINish caps by the theme.
3. Header cells are distinct from body cells by weight and surface, and row
   rules are hairlines.

### User Story 4: Machine-data footer (Priority: P2)

1. **Given** the footer's two machine-data groups, **Then** each has a visible
   heading in DINish caps.
2. Page-format pills are gold on subdued plum in dark theme and purple on
   parchment in light theme.
3. Hover, visited and keyboard focus each look different from the rest state
   and from each other, and every state meets 4.5:1 for its text.
4. Every footer link target is at least 1.5rem (24px) square.

### Edge Cases

- A title long enough to wrap to three or four lines on a phone.
- `data-dk-title-backdrop="default"` versus `"page"`: same treatment.
- A site that sets its own `--dk-width-content` keeps its value (consumer
  layers load after the overlay).
- Doc Kitty releases before or after this package: on Doc Kitty 0.10.0 the new
  selectors match nothing, and everything else still works.
- The neutral build (`build:site:neutral`) keeps no trace of the theme.

## Requirements

### Functional Requirements

| ID | Title | User Story | Priority | Status | Delivery | No-op passable? |
|----|-------|------------|----------|--------|----------|-----------------|
| FR-001 | Chapter opener | As a reader, I want a page with `title_backdrop` to open on a plum plate with cream DINish title, gold rule and status pill over its art (Story 1), so that chapters feel like a guildhall, not a portal. Styles `header.dk-title--backdrop`, `.dk-title__art`, `.dk-title__img`, `.dk-title__body`, and sets Doc Kitty's `--dk-title-backdrop-*` from Open Kitty tokens. | High | Open | [build] | no: a fixture with the §2.10 markup must change its rendering; the plain fixture must not |
| FR-002 | Opener tokens | As a maintainer, I want mode-invariant opener tokens (plate, scrim, text, rule, status tones) in `tokens.json` with contrast pairs, so that the opener's colours are checked like every other. | High | Open | [build] | no: the pairs appear in `check:contrast --verbose` |
| FR-003 | Translucent pairs | As a maintainer, I want `check-contrast.mjs` to check a translucent (8-digit hex) colour at its worst case, composited over white and over black, so that a scrim pair is a guaranteed lower bound, whatever the image. | High | Open | [build] | no: a deliberately weak alpha fails the check |
| FR-004 | Reading measure | As a reader, I want the column at `--dk-width-content: 36rem` (about 85 DINish characters at 16px), set by the overlay for every Open Kitty site, so that prose is comfortable to read. The site's own 40rem override goes. | High | Open | [build] | no: the measured median moves from 96 to 85 |
| FR-005 | Reading rhythm | As a reader, I want heading rhythm, a gold-ruled blockquote, prose links underlined in every state, the focus ring and 24px touch targets, so that pages read and operate well. | Medium | Open | [build] | no |
| FR-006 | Tables | As a reader, I want distinct header cells, hairline rows, a focusable `.dk-table-scroll` region and styled labels on `.dk-table--stack` rows below a 30rem stack breakpoint (set through the theme's `tokens`), so that tables work on any screen. | Medium | Open | [build] | no |
| FR-007 | Footer | As a reader, I want visible `.dk-machine-data` group headings and `.dk-pill` pills, gold on subdued plum in dark and purple on parchment in light, with distinct hover, visited and focus, so that machine data is findable and on-brand. | Medium | Open | [build] | no |
| FR-008 | Housekeeping | As a site maintainer, I want the overlay to use Doc Kitty's exported `DocKittyTheme` and a package-specifier favicon, and the Doc Kitty guide and follow-up plan to state the real supported range, so that nothing claims a stale fact. | Medium | Open | [build] | no: `faviconForDocKitty` disappears and the favicon still matches the shield |
| FR-009 | Documentation | As a site author, I want the guides (typography, colour, accessibility, Doc Kitty) and the changelog to describe the treatment and its tokens, so that I can use them. | Medium | Open | [build] | no |

### Non-Functional Requirements

| ID | Title | Requirement | Category | Priority | Status |
|----|-------|-------------|----------|----------|--------|
| NFR-001 | No art in the package | 0 illustration files in the package; every new packaged file matches the `publish.yml` allowlist | Licensing | High | Open |
| NFR-002 | CSS and tokens only | 0 component or slot overrides added | Architecture | High | Open |
| NFR-003 | Token-sourced, relative units | 0 literal colours in `brand.css`; new sizes in rem or em, except hairline borders | Maintainability | Medium | Open |
| NFR-004 | WCAG 2.2 AA | Text 4.5:1 or more (over real scrim pixels too), non-text 3:1, targets 24px (2.5.8), visible focus (2.4.7), meaning never by colour alone (1.4.1) | Accessibility | High | Open |
| NFR-005 | No ratchets | 0 screenshot or line-count ratchets added | Process | Medium | Open |

### Constraints

| ID | Constraint | Status |
|----|------------|--------|
| C-001 | Target the §2.10 names; report any mismatch with Doc Kitty's final markup to the coordinator before diverging | Open |
| C-002 | Doc Kitty owns the stacked layout and the opener layout; the theme supplies tokens and cosmetics only. The stack breakpoint moves only through the theme's `tokens` (30rem, coordinator-approved) | Open |
| C-003 | Version 0.2.0 declares Doc Kitty `>=0.11.0 <0.12.0` once 0.11.0 is published; the PR stays draft until then | Open |

## Success Criteria

- **SC-001** [build] (no-op passable: no) `pnpm check`, `reuse lint`, `build:site`, `build:site:neutral` and
  `check:sites` pass.
- **SC-002** [build] (no-op passable: no) A rendered check in light and dark at 1440, 1024 and 390 px shows
  the opener (page, default, plain, long title), tables, code, focus and
  footer as specified, with the scrim's text contrast measured on real image
  pixels at 4.5:1 or more.
- **SC-003** [build] (no-op passable: no) Prose measures about 85 characters a line at the default size (median, measured).
