# Message Fold

![Original unofficial chapter illustration](assets/message-fold.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Toy local Caesar shift on ASCII letters A–Z/a–z only, slider 0–25 default3. Encode shifts forward, decode negative, modulo26 and original upper/lowercase; digits, punctuation, whitespace, and non-ASCII letters unchanged. Summary JS string.length in UTF-16 code units, not grapheme count. Use output as input copies current literal output back, toggles mode, redraws inverse using same shift. Download toy-cipher.txt exact current output text/plain;charset=utf-8, no extra newline, temporary URL revoked. Not encryption/security and no external sharing.

## Worked sample

Set A! z with shift3 encode => D! c; Use output as input reverses to A! z in decode.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./message-fold --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-message-fold@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Toy alphabet exercise with original sample strings, not secure encryption, credential handling, protected text or communications.

Native textarea/range/select labels, visible output and count. Test mixed case, nonletters preserved, wrap and keyboard inverse/download. No real protected data or text privacy promise.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-message-fold@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
