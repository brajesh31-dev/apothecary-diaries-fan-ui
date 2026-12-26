# Integrating Clue Lattice

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Clue Lattice fictional local demo" src="clue-lattice/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Nine state values 0 unknown, 1 excluded, 2 confirmed, starting all0. Native cell click snapshots full board then cycles (value+1)%3. A newly confirmed cell sets every other cell in the same row or column to excluded, including any previously confirmed one there. Cycling a confirmed cell to unknown does not restore former exclusions; only Undo replaces full previous snapshot. Reset snapshots current board and clears all; Undo disabled without history. Summary number of confirmed cells, not proof of a solved mystery. Generated labels combine object, location and state; no solver or external evidence.

## Installation boundary

```sh
npm pack ./clue-lattice --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-clue-lattice@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Abstract invented label puzzle only; not evidence analysis of real people, diagnosis, medicine or investigation.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-clue-lattice@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
