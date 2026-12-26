# Chamber Roster

![Original fan-inspired decorative chapter illustration](assets/chamber-roster.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Three fictional roster rooms: Garden capacity2, Archive capacity2, Hall capacity3, total7; initial two placeholder labels, one Garden and one Hall. Assign trims text and rejects empty, global duplicate exact case-sensitive label or full selected room; no normalization across case. On success append label, redraw and status Attendant assigned. Input remains unchanged. Release by actual row pushes {room,name} to released stack then removes that entry. Undo reverses latest release only; disabled if stack empty or original room full. Subtle case: if same label reassigned elsewhere since release, undo pops history but skips reinsertion (would duplicate), still status Release reversed; inspect actual count/rows. No actual person, access control, staffing, clinical duties, safety or booking.

## Worked practice

With default Garden and a neutral label 'Paper helper', Assign gives3/7 OCCUPIED; repeating name rejected. Release the new label then Undo restores it if room free and globally unique. Select Archive to use other room. Reload sample two occupied. No real personnel.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](chamber-roster.css), [runtime](chamber-roster.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-chamber-roster@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check initial2, unique neutral assign3, duplicate unchanged, release/restore. At full original room undo disabled; no actual assignments or bookings.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-chamber-roster@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-chamber-roster@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
