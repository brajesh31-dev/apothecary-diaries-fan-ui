# Garden Tiles

![Original unofficial chapter illustration](assets/garden-tiles.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

24 cells arranged 4 rows ×6, all zero cream. Color select1 jade,2 vermilion,3 gold,0 cream. Every tile click snapshots entire board; sets selected color and, if mirror checked (default), assigns matching horizontally reflected index within same row floor(i/6)*6+5-i%6. Mirror changes future tile edits, not existing state. Count nonzero only, cream is unpainted. Undo restores full board incl mirrored edit and disables at empty stack; Clear snapshots then zeros, undoable. Color/mirror preferences not included in snapshots. No real pattern export.

## Worked sample

Click Tile1 cream with default mirror -> Tile1/6 jade; Undo0; turn mirror off, color gold, paint one; Clear then Undo.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./garden-tiles --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-garden-tiles@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional decorative mosaic geometry only; no real tile installation, building specification, protected art, materials or substances.

Each button name includes tile number and color; text summary, native color/mirror labels and disabled Undo. Rebuilding all buttons can replace focus; check keyboard and narrow grid. Do not rely on only color.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-garden-tiles@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
