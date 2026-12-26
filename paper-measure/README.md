# Paper Measure

![Original fan-inspired decorative chapter illustration](assets/paper-measure.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Width input effective w clamped50–300, fallback50 for empty/zero/NaN; no rounding before calculation. Height=w×chosen ratio1, .75 or .5. Effective margin min(selected margin,h/2,w/2), inner sides w−2m and h−2m. Default width180/ratio1/margin10 ->160.0×160.0 inner and25600.0mm². For width100 ratio.75 margin10 ->80×55,4400mm². Width50 ratio.5 height25; requested margin20 clamps12.5; inner25×0 area0, no invalid flag. Diagram scale min270/w,220/h, centered in320×270; outer rect and inner rect computed proportionally. Input width field not rewritten to clamped value; requested margin slider not rewritten either, output margin-label effective value. Toy geometry not physical paper, medical/craft safety, print hardware or precise production measurement.

## Worked practice

Set width100 and 4:3 ratio .75 with margin10. Summary100 × 75 MM, area80.0 × 55.0 mm · 4400.0 mm². Select width50, 2:1 ratio .5 and margin20 ->effective12.5 mm and area0. Reset by reloading. No material instructions.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](paper-measure.css), [runtime](paper-measure.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-paper-measure@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check exact output at width100 ratio.75; clamp effective margin on small height and inner area zero. No printing or material testing.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-paper-measure@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-paper-measure@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
