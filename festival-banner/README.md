# Festival Banner

![Original fan-inspired decorative chapter illustration](assets/festival-banner.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Original decorative SVG banner, fixed340×280. Repeat n1–6 default3, shape diamond/flower/circle, ink default#a84c45, text field maxlength22. On render group #motifs replaced; center x=50+i×240/max(n−1,1) plus120 when n1, y115; size=min(65,210/n). Diamond four-point local path, flower six small circles at equal angles, circle single circle; each motif group data-motif and fill ink. n1 centers x170; n4 centers50,130,210,290. Caption raw label via textContent and fill. Count groups not child paths; flower4 makes4 groups and24 petal circles. This is digital decorative art from exact existing geometry, no new official images, protected logo, real festival booking or physical banner safety.

## Worked practice

Use neutral label 'Paper fair', repeat4, Flower, color #587c4e. Expect4 MOTIFS, four motif groups and 24 circles inside them; caption exact text. Choose one circle centers170. Existing export described only, not run.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](festival-banner.css), [runtime](festival-banner.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-festival-banner@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check four flower groups/24 child circles and neutral label, one circle position center from source. Existing export serializes exact original banner, byte test not executed here.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-festival-banner@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-festival-banner@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
