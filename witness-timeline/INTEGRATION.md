# Integrating Witness Timeline

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Witness Timeline fictional local demo" src="witness-timeline/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Local list starts with three invented records at minutes450,540,660 and increasing IDs1–3. Insert trims nonempty event name; validates nonblank integer minute0–1439. Accepted insertion appends new monotonic ID and tracks it in insertion stack; rendered sorted by minute then ID, not storage order. Undo removes most recently added ID even if sorted earlier, never initial records; disabled when stack empty. Row data-minute is model minute and clock text HH:MM. Duplicate description/time allowed. No reset, export, editing or actual time log.

## Installation boundary

```sh
npm pack ./witness-timeline --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-witness-timeline@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional scene timeline only, not real testimony, case evidence, actual scheduling or medical advice.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-witness-timeline@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
