# Case Notes

![Original fan-inspired decorative chapter illustration](assets/case-notes.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Local fictional text array starts one generic Garden record id1, next2; deletion stack and edit id. Save trims title/body, rejects blanks status Title and text required. When editing updates matching record and clears editing state/button label, otherwise new ID. Fields remain populated on save. Edit fills fields and changes Save edit; deleting current editing record clears editing/button label but not draft. Delete copies complete record; Undo restores last deletion and sorts by ID, not undoing text edits. Search lowercases literal substring across title+body, no trim, visible list only. Summary visible/total. Export all saved notes including hidden by search, not draft/deleted history. No real case records, medical/substance/poison or harmful advice, private information or protected text.

## Worked practice

Add neutral Paper record with A small square on the desk. ->2/2 NOTES. Search Paper record ->1/2, edit title to Paper page, save (old filter still active:0/2). Clear query, Delete2 and Undo restores. Export not executed.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](case-notes.css), [runtime](case-notes.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-case-notes@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check neutral save, filter, deletion/restore, edit filtering behavior. Existing file export inspected but not run.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-case-notes@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-case-notes@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
