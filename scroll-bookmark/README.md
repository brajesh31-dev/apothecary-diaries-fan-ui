# Scroll Bookmark

![Original fan-inspired decorative chapter illustration](assets/scroll-bookmark.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Native total effective round(Number value||1), clamp1–1000; page range max updated to total, current page min(total,range value) (native min0). Default total120 page30 =>25.0% READ, Page 30/120,90 pages remain. Width read block/position ribbon/progress fraction page/total. Lower total clamps page; effective total may differ from input because field not rewritten. Save stores {total,page} returned from draw and enables restore, not persistent file. Restore sets total/max/page from saved values; editing current draw doesn't change saved snapshot. Export reads current drawn model not saved bookmark. Reload saved null. No actual reading record, book text, credential or remote storage.

## Worked practice

Set total200 page50 ->25.0%, save; page100 ->50.0%, Restore ->25.0%. Reduce total20 clamps page20 ->100%. Imaginary model counts only.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](scroll-bookmark.css), [runtime](scroll-bookmark.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-scroll-bookmark@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check 25% of200, save/change/restore, clamp lowering total, initial Restore disabled. Existing export not invoked.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-scroll-bookmark@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-scroll-bookmark@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
