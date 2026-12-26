# Integrating Scroll Index

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Scroll Index fictional local demo" src="scroll-index/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Five fixed invented records title/shelf/pages. Query lowercased title substring without trim, shelf All or exact East/West, conjunctive; sort filtered new array by title localeCompare or pages ascending. Draw named native buttons with data-pages. Selecting a button writes literal title · shelf · pages to detail and status; later query/filter/sort does not clear previously selected details even if hidden. Reset clears query/shelf, sets title sort and explicitly clears detail. No records, actual reading history, export or storage.

## Installation boundary

```sh
npm pack ./scroll-index --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The separate planned v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. After actual verified GitHub Packages availability and authentication only:

```sh
npm install @brajesh31-dev/apothecary-scroll-index@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a conditional coordinate, not a claim of current publication. Public npm submission is deferred.

Invented stationery index, not actual private archive, reading records, case evidence, protected texts or external services.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.
