# Integrating Message Fold

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Message Fold fictional local demo" src="message-fold/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Toy local Caesar shift on ASCII letters A–Z/a–z only, slider 0–25 default3. Encode shifts forward, decode negative, modulo26 and original upper/lowercase; digits, punctuation, whitespace, and non-ASCII letters unchanged. Summary JS string.length in UTF-16 code units, not grapheme count. Use output as input copies current literal output back, toggles mode, redraws inverse using same shift. Download toy-cipher.txt exact current output text/plain;charset=utf-8, no extra newline, temporary URL revoked. Not encryption/security and no external sharing.

## Installation boundary

```sh
npm pack ./message-fold --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-message-fold@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Toy alphabet exercise with original sample strings, not secure encryption, credential handling, protected text or communications.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-message-fold@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
