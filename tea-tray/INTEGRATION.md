# Integrating Tea Tray

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Tea Tray fictional local demo" src="tea-tray/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Eight cell array initially jade at1, paper at3, gold at5, remainder empty. Select jade/gold/paper/empty; native slot button replaces one token, redraw sets data-item and aria-label Slot N token name. Fixed contents counts for each token type and total nonempty/8. Rotate button ID random is deterministic tray.unshift(tray.pop()), moves last slot to first and all others forward exactly one position, not random. Clear empties all eight; no undo/export. No real tea handling or serving.

## Installation boundary

```sh
npm pack ./tea-tray --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The separate planned v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. After actual verified GitHub Packages availability and authentication only:

```sh
npm install @brajesh31-dev/apothecary-tea-tray@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a conditional coordinate, not a claim of current publication. Public npm submission is deferred.

Fictional decorative cup/card tokens only, not food, drinks, substances, handling, cooking, animal or medical guidance.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.
