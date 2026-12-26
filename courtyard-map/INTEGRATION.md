# Integrating Courtyard Map

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Courtyard Map fictional local demo" src="courtyard-map/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Fixed abstract graph five nodes Gate/Garden/Archive/Hall/Study, undirected positive model weights. Render computes shortest available path by repeatedly selecting remaining minimum-distance node, relaxing eligible incident edges; closed checkbox excludes edges touching Garden. Default Gate to Study via Garden/Hall total6; closed reroutes via Archive total7. Closed Garden as other endpoint is disconnected; same node remains zero-length path because its distance initialized zero (including closed Garden itself). Draw actual SVG edges/text, dashed closed routes, highlighted selected path and named endpoint circles; text path and total or No available route. Reset restores Gate/Study/open. No real map, location, routing service or live conditions.

## Installation boundary

```sh
npm pack ./courtyard-map --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-courtyard-map@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Abstract invented palace graph only, no real-world route, evasion, actual location, security access or navigation safety.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-courtyard-map@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
