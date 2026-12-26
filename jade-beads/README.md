# Jade Beads

![Original fan-inspired decorative chapter illustration](assets/jade-beads.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Three decimal place columns Hundreds, Tens, Ones each digit0–9. Initial digits1,2,3 ->123. Each column nine decorative beads, active if j<digit. Native plus/minus change one place independently, disabled at9/0; no carry for manual plus. Separate Carry button adds one to whole number using render result then decomposes decimal digits, disabled999. Reset zeros all digits rather than initial123. Number not zero-padded; summary constant PLACE VALUE. No actual counting device, currency or measurement. Render rebuilds beads and controls, no public API.

## Worked practice

Start123, + Ones ->124; Carry ->125. Reset0 then + Ones nine times ->9, Carry10 (Tens1 Ones0). All model units.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](jade-beads.css), [runtime](jade-beads.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-jade-beads@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check initial123, increment/carry, reset0 and bead state; boundary disabled plus/minus and carry. No real measurements.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-jade-beads@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-jade-beads@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
