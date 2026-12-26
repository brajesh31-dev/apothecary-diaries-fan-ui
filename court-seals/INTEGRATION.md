# Integrating Court Seals

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Court Seals fictional local demo" src="court-seals/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Native initials maxlength5 default JADE, color #9b463f, motif leaf/circle/diamond default leaf (circle option visible as Moon). Input updates letters textContent or em dash if empty, fill chosen ink; motif change replaces emblem group with one fixed original geometric path, stroke ink width8 fill none. Summary uppercase motif + SEAL. Export serializes actual #seal SVG via XMLSerializer into court-decorative-seal.svg image/svg+xml; string Blob adds no trailing newline and temporary URL revoked. No real seal functionality, credential verification, external art or upload.

## Installation boundary

```sh
npm pack ./court-seals --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-court-seals@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional decorative emblem only; no official document/seal, impersonation, credentials, protected art, real identity or medical advice. Use invented initials.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-court-seals@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
