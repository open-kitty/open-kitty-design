---
schema_version: 1
artifact_type: spec-kitty.analysis-report
command: /spec-kitty.analyze
mission_slug: open-door-overlay-01MAY60D
mission_id: 01MAY60DBN2K8144Z9C04VB8G4
generated_at: '2026-12-28T14:06:48.838819+00:00'
analyzer_agent: unknown
input_artifacts:
  spec.md:
    path: kitty-specs/open-door-overlay-01MAY60D/spec.md
    sha256: f4cececdf9a3123aa0fb7ed242645aa7af5dac8dac86f0b87737415fdd76f517
  plan.md:
    path: kitty-specs/open-door-overlay-01MAY60D/plan.md
    sha256: 5571a13ddc607b49d6946b24174eeee1755626de6ed93985fc4a70aaadad2755
  tasks.md:
    path: kitty-specs/open-door-overlay-01MAY60D/tasks.md
    sha256: d0a5daacb8fb8c8ebfd417b715c5e8064e8fca1e9c75552fa7f9b9c2a28ad760
  charter:
    path:
    sha256:
verdict: ready
issue_counts:
  medium: 1
  low: 2
  critical: 0
  high: 0
  info: 0
findings:
- id: U2
  severity: medium
  category: coverage
  summary: SC-002's rendered check runs on a local pack of doc-kitty issue-562-open-door (4698eaf), not the published 0.11.0; re-run on the release before the PR is marked ready.
- id: I2
  severity: low
  category: inconsistency
  summary: C-003 names >=0.11.0 <0.12.0 while WP02 states 0.10.x until the release; intended sequencing, recorded in WP02.
- id: C1
  severity: low
  category: charter
  summary: No charter exists; checked against the brief's non-goals, ADR-0001 and the grounding invariants.
---

## Specification Analysis Report

Re-run after the aggregate review dropped the opener focus token, and after the spec and plan followed Doc Kitty's shipped contract (doc-kitty#569) and the 36rem ruling. U1 from the first report is resolved: Doc Kitty's breakpoint (30rem, `dk-title` container) is now known and the theme no longer lays out the opener.

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|----|----------|----------|-------------|---------|----------------|
| U2 | Coverage | MEDIUM | spec.md SC-002 | Rendered check on a local pack of the Doc Kitty branch | Re-run on 0.11.0 before ready |
| I2 | Inconsistency | LOW | spec.md C-003; WP02 T009 | Range wording before and after release | None; sequencing intended |
| C1 | Charter | LOW | (none) | No charter | None |

**Coverage Summary Table:**

| Requirement Key | Has Task? | Task IDs | Notes |
|-----------------|-----------|----------|-------|
| FR-001 opener | yes | T004 | cosmetics on Doc Kitty's layout |
| FR-002 tokens | yes | T001, T002 | |
| FR-003 translucent pairs | yes | T002 | |
| FR-004 measure 36rem | yes | T003 | |
| FR-005 reading | yes | T005 | |
| FR-006 tables | yes | T006, T008 | token in index.ts |
| FR-007 footer | yes | T007 | |
| FR-008 housekeeping | yes | T008, T009 | |
| FR-009 docs | yes | T009, T010 | |

**Charter Alignment Issues:** none (no charter).

**Unmapped Tasks:** none.

**Metrics:** 9 FR, 5 NFR, 3 C, 3 SC; 10 tasks; coverage 100%; ambiguity 0; duplication 0; critical 0.
