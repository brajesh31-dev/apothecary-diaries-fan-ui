# Clue Lattice

![Original unofficial chapter illustration](assets/clue-lattice.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Nine state values 0 unknown, 1 excluded, 2 confirmed, starting all0. Native cell click snapshots full board then cycles (value+1)%3. A newly confirmed cell sets every other cell in the same row or column to excluded, including any previously confirmed one there. Cycling a confirmed cell to unknown does not restore former exclusions; only Undo replaces full previous snapshot. Reset snapshots current board and clears all; Undo disabled without history. Summary number of confirmed cells, not proof of a solved mystery. Generated labels combine object, location and state; no solver or external evidence.

## Worked sample

Click Ribbon Garden twice to confirm, four neighboring exclusions, undo restores one excluded, reset then undo.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./clue-lattice --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The separate planned v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. After actual verified GitHub Packages availability and authentication only:

```sh
npm install @brajesh31-dev/apothecary-clue-lattice@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a conditional coordinate, not a claim of current publication. Public npm submission is deferred.

## Boundaries and accessibility

Abstract invented label puzzle only; not evidence analysis of real people, diagnosis, medicine or investigation.

Native cell buttons expose name and current state, visual symbol/label both update. Draw replaces all buttons with no explicit focus restoration; test keyboard focus after click and grid changes. Do not interpret color alone.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.
