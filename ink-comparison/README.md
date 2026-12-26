# Ink Comparison

![Original fan-inspired decorative chapter illustration](assets/ink-comparison.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Two native color inputs paper and ink. Relative luminance calculation normalizes sRGB channels, uses threshold .04045 for linear conversion, weights .2126/.7152/.0722 and ratio(lighter+.05)/(darker+.05). Display rounds ratio to two decimals; classification uses unrounded value. Source label AAA normal text >=7, AA normal text >=4.5, Large text AA only >=3, otherwise Below AA thresholds. These are modeled color-pair labels implemented by original source, not certification of any interface or current accessibility compliance. White/black preset ratio21.00:1, AAA label; identical colors1.00:1 Below AA. Swap background/foreground preserves ratio but flips preview style. Default paper #fff7df and ink#35493b. No pigment chemistry, medical or harmful advice, real ink manufacturing or external action.

## Worked practice

Set high-contrast preset ->white paper/black ink, ratio21.00:1 and AAA normal text. Swap ->reverse fields, same ratio. Set ink same as paper ->1.00:1 Below AA thresholds. Reload defaults. Treat as numeric model not quality certification.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](ink-comparison.css), [runtime](ink-comparison.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-ink-comparison@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Verify preset21.00:1, swap invariance, equal pair1.00:1, label from unrounded ratio. No accessibility certification or scientific testing.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-ink-comparison@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-ink-comparison@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
