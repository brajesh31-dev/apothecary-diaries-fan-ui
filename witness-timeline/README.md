# Witness Timeline

![Original unofficial chapter illustration](assets/witness-timeline.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Local list starts with three invented records at minutes450,540,660 and increasing IDs1–3. Insert trims nonempty event name; validates nonblank integer minute0–1439. Accepted insertion appends new monotonic ID and tracks it in insertion stack; rendered sorted by minute then ID, not storage order. Undo removes most recently added ID even if sorted earlier, never initial records; disabled when stack empty. Row data-minute is model minute and clock text HH:MM. Duplicate description/time allowed. No reset, export, editing or actual time log.

## Worked sample

Insert default minute390 then add a generic invented sample at minute540; undo latest then original new insertion.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./witness-timeline --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-witness-timeline@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional scene timeline only, not real testimony, case evidence, actual scheduling or medical advice.

Native labeled description and number, actual ordered list/time and named undo. Check zero, 1439, same minute ordering, visible validation and status. No live sorting semantics guarantee beyond textual list.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-witness-timeline@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
