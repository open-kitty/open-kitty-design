# Licensing

This repository follows the [REUSE](https://reuse.software) specification:
[`REUSE.toml`](./REUSE.toml) gives every file its licence and copyright, the
licence texts are in [`LICENSES/`](./LICENSES), and `reuse lint` checks it.
[`assets/INVENTORY.yaml`](./assets/INVENTORY.yaml) records the source, version
and checksum of every file that did not originate here.

| Material | Where | Licence |
|---|---|---|
| Code, design tokens and stylesheets | everything not listed below | MIT ([`LICENSES/MIT.txt`](./LICENSES/MIT.txt), also [`LICENSE`](./LICENSE)) |
| Documentation and brand guidance | `docs/`, `README.md`, `CHANGELOG.md`, this file, `NOTICE` | CC BY 4.0 ([`LICENSES/CC-BY-4.0.txt`](./LICENSES/CC-BY-4.0.txt)) |
| Typefaces: DINish, JetBrains Mono | `fonts/dinish/`, `fonts/jetbrains-mono/` | SIL Open Font License 1.1 ([`LICENSES/OFL-1.1.txt`](./LICENSES/OFL-1.1.txt); each face's own `OFL.txt` travels beside it) |
| The Open Kitty shield | `assets/shield/` | CC BY 4.0, with the usage note below |
| The repository illustration (README banner) | `.github/assets/` | All rights reserved ([`LICENSES/LicenseRef-OpenKitty-AllRightsReserved.txt`](./LICENSES/LicenseRef-OpenKitty-AllRightsReserved.txt)); not in the package |

## The documentation

Credit reuse of the guidance as: "Open Kitty Design documentation, by the Open
Kitty Community, CC BY 4.0", with a link to the source.

## The typefaces

The font files are unmodified upstream releases. The OFL lets anyone use,
bundle and redistribute them, including inside this MIT-licensed package, as
long as the licence travels with them and they are not sold on their own. The
MIT licence does not cover them. If you modify a face, the OFL's Reserved Font
Name rules apply: DINish's ancestors reserve "D-DIN" and "Altinn-DIN", so call
the face DINish.

## The shield

The shield is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Attribute it as:
"Open Kitty shield, by the Open Kitty contributors, CC BY 4.0".

CC BY 4.0 licenses the artwork's copyright. It grants no right in the Open Kitty
name or the shield as marks of the Open Kitty community (CC BY 4.0, section
2(b)(2)). Use the shield to identify Open Kitty and its projects; do not use it
in a way that suggests Open Kitty made or endorses something it did not, and do
not stretch or recolour it.

The shield descends from the original kitty logo, used with permission of Spec Kitty, Inc.; the basis is held in restricted records ([open-kitty/.github `foundation/HISTORY.md`](https://github.com/open-kitty/.github/blob/main/foundation/HISTORY.md)).

## The repository illustration

`.github/assets/readme-banner.png` is the Purple Paws illustration for this
repository, by Stijn Dejongh, generated with OpenAI image tools: © the Open Kitty contributors, all rights reserved. It is
displayed here, at the top of the README and on the guidance site, and carries
no reuse licence. The CC BY 4.0 licence of the documentation does not extend to
it, and it is not part of the `@open-kitty/design` package (`package.json`
`files` leaves `.github/` out). See [Art direction](./docs/context/art-direction.md).
