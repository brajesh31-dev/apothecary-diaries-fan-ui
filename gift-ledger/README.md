# Gift Ledger

![Original unofficial chapter illustration](assets/gift-ledger.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Three counts Silk4, Paper3, Jade2, total9 of cap12. Draw always twelve shelf crate elements, grouped by count with data-kind index or empty, text marks S/P/J, balance used/free and summary. Generated plus/minus disabled at shared cap or item zero; change handler also rejects invalid bounds. Accepted change snapshots complete vector; Reset snapshots then restores initial 4,3,2, not all zero. Undo restores last vector including reset, disabled empty history. No actual transactions, storage service or export.

## Worked sample

Add three Silk to fill cap12; undo to11; reset9; undo returns11.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./gift-ledger --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-gift-ledger@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional decorative crate allocation only, no real inventory, payment, physical load, goods, substance or material safety.

Native buttons named by group/operation and disabled bounds; text counts independent of marks/colors. Redraw replaces allocation buttons without explicit focus restore; verify actual focus/Tab. Status gives change/undo text.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-gift-ledger@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
