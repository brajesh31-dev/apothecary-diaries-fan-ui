# Integrating Evidence Desk

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Evidence Desk fictional local demo" src="evidence-desk/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Six immutable invented clue label/source records. Query is case-insensitive name substring, not source text and not trimmed. Source select All or exact Garden/Hall/Archive, and only-pinned checkbox intersect with query. Pins stored as original record index Set independent of visible filters. Pin toggles membership; drawn cards use aria-pressed and same Pin label in both states, tray lists pinned names in insertion order or No pins. Reset clears query/source/only but preserves pin Set. Rebuilt cards can replace focused Pin node. No persistence, real case data, export or adjudication.

## Installation boundary

```sh
npm pack ./evidence-desk --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-evidence-desk@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Invented craft objects and case labels only; no real investigation, people, medical/substance or harmful advice.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-evidence-desk@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
