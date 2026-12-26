# Lantern Queue

![Original fan-inspired decorative chapter illustration](assets/lantern-queue.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Local waiting list starts two fictional Standard tickets IDs1/2, next3. Add trims nonempty label (native cap30), selected priority numeric0 Standard or1 Ceremony, increments ID; names can repeat, no max count. Sort copy by priority descending then id ascending (FIFO within priority). New Ceremony precedes all Standards regardless insertion. Serve removes sorted first and records full ticket object in served history. Undo pops last served and puts it back into waiting, then sorted according to priority and original ID (not unconditional front). Serve disabled empty, Undo disabled no served; raw handlers assume valid flag. Summary waiting count and NEXT label or QUEUE EMPTY. No actual priority access, bookings, medical/ceremonial status claim, scheduling notification or external queue.

## Worked practice

Add neutral 'Paper guest' Ceremony ->3 WAITING, NEXT · Paper guest. Serve ->2 waiting, status Served Paper guest; Undo ->3 and next Paper guest. Add blank rejected. Reload two sample tickets. All fictional.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](lantern-queue.css), [runtime](lantern-queue.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-lantern-queue@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert priority insertion, serve then undo preserving sorted order, empty input. No actual visitor handling.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-lantern-queue@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-lantern-queue@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
