# Tea Tray

![Original unofficial chapter illustration](assets/tea-tray.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Eight cell array initially jade at1, paper at3, gold at5, remainder empty. Select jade/gold/paper/empty; native slot button replaces one token, redraw sets data-item and aria-label Slot N token name. Fixed contents counts for each token type and total nonempty/8. Rotate button ID random is deterministic tray.unshift(tray.pop()), moves last slot to first and all others forward exactly one position, not random. Clear empties all eight; no undo/export. No real tea handling or serving.

## Worked sample

Fill Slot2 with Jade, rotate: Slot3 Jade cup, count unchanged; clear all.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./tea-tray --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-tea-tray@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional decorative cup/card tokens only, not food, drinks, substances, handling, cooking, animal or medical guidance.

Native labelled token selection and named slot buttons expose position/name; visible counts independently of icon color. Redraw replaces slots, no explicit focus restore; verify keyboard and clear. Rotate is clearly named despite ID.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-tea-tray@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
