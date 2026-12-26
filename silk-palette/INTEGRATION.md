# Integrating Silk Palette

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Silk Palette fictional local demo" src="silk-palette/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Two native color values parsed as RGB channels, ratio slider 0–100 -> t ratio/100. Each mixed channel uses Math.round(A*(1-t)+B*t); hex lowercase internal and displayed uppercase. This is interpolation of numeric RGB channels, not gamma-correct light or practical dye mixing. Swap exchanges A/B and complements slider so result mathematically unchanged; output percent B changes. Save invokes render and downloads silk-palette.json containing a,b,mix (hex strings), ratio fractional number 0–1, pretty-printed two spaces plus trailing newline. No network or persistence.

## Installation boundary

```sh
npm pack ./silk-palette --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-silk-palette@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional digital color arithmetic only, not dyes, ingredients, substances, real materials, chemistry or practical mixing advice.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-silk-palette@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
