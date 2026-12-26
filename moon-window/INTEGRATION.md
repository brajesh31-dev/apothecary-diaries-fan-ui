# Integrating Moon Window

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Moon Window fictional local demo" src="moon-window/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Normalized range0..100 default25 converts p slider/100, k=cos(2πp), visible fraction f=(1-k)/2; text (100f).toFixed(1)%, phase label p*100% cycle. At near-full f≥.99999 entire circle path; at tiny f≤.00001 empty path; intermediate SVG arcs use waxing/waning sweep and horizontal radius max(.001,abs(k)*91). Summary p≤.5 WAXING MODEL else WANING MODEL (0/50 included waxing by implementation). Preset native buttons data-pos0,25,50,75 set slider then render. Model p is normalized input, not real lunar calendar or astronomical observation. No time/coordinates/network/export.

## Installation boundary

```sh
npm pack ./moon-window --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-moon-window@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional trigonometric visual model, not actual Moon phases, sky/time prediction, field observation or astronomical instrument.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-moon-window@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
