# Integrating Garden Tiles

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Garden Tiles fictional local demo" src="garden-tiles/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

24 cells arranged 4 rows ×6, all zero cream. Color select1 jade,2 vermilion,3 gold,0 cream. Every tile click snapshots entire board; sets selected color and, if mirror checked (default), assigns matching horizontally reflected index within same row floor(i/6)*6+5-i%6. Mirror changes future tile edits, not existing state. Count nonzero only, cream is unpainted. Undo restores full board incl mirrored edit and disables at empty stack; Clear snapshots then zeros, undoable. Color/mirror preferences not included in snapshots. No real pattern export.

## Installation boundary

```sh
npm pack ./garden-tiles --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-garden-tiles@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional decorative mosaic geometry only; no real tile installation, building specification, protected art, materials or substances.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-garden-tiles@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
