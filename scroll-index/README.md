# Scroll Index

![Original unofficial chapter illustration](assets/scroll-index.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Five fixed invented records title/shelf/pages. Query lowercased title substring without trim, shelf All or exact East/West, conjunctive; sort filtered new array by title localeCompare or pages ascending. Draw named native buttons with data-pages. Selecting a button writes literal title · shelf · pages to detail and status; later query/filter/sort does not clear previously selected details even if hidden. Reset clears query/shelf, sets title sort and explicitly clears detail. No records, actual reading history, export or storage.

## Worked sample

East shelf sorted by pages; first Silk dispatch, select Garden ledger, filter to West and note detail persists; reset clear.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./scroll-index --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-scroll-index@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Invented stationery index, not actual private archive, reading records, case evidence, protected texts or external services.

Labelled search, shelf/sort and named item buttons; text details and counts. Redrawn buttons may replace focus; selected detail can persist after filter hides item, so inspect this behavior and communicate stale detail. No live count guarantee.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-scroll-index@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
