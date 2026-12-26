# Courtyard Map

![Original unofficial chapter illustration](assets/courtyard-map.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Fixed abstract graph five nodes Gate/Garden/Archive/Hall/Study, undirected positive model weights. Render computes shortest available path by repeatedly selecting remaining minimum-distance node, relaxing eligible incident edges; closed checkbox excludes edges touching Garden. Default Gate to Study via Garden/Hall total6; closed reroutes via Archive total7. Closed Garden as other endpoint is disconnected; same node remains zero-length path because its distance initialized zero (including closed Garden itself). Draw actual SVG edges/text, dashed closed routes, highlighted selected path and named endpoint circles; text path and total or No available route. Reset restores Gate/Study/open. No real map, location, routing service or live conditions.

## Worked sample

Default weight6; close Garden ->7; destination Garden -> disconnected; restore.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./courtyard-map --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-courtyard-map@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Abstract invented palace graph only, no real-world route, evasion, actual location, security access or navigation safety.

Native labelled selects/checkbox and reset, SVG aria-label and text sequence/weight independent of line colors. Closed edges have dash pattern. Verify keyboard and same/different endpoints, disconnected text; not accessible live routing.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-courtyard-map@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
