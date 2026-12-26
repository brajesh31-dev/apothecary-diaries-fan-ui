# Courtyard Appointments

![Original fan-inspired decorative chapter illustration](assets/courtyard-appointments.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Three fixed fictional sample intervals Archive review09:00–10:30, Garden inspection11:00–12:00, Hall report13:15–14:30. Candidate native same-day start/end time strings converted to minutes. Valid finite and start<end; no overnight. Strict overlap a<entry.end and b>entry.start means touching boundaries not conflict; default10:15–11:15 overlaps first two. Candidate11:00–12:00 overlaps Garden only. Candidate10:30–11:00 touches both boundaries ->0. Invalid no candidate row and summary INVALID INTERVAL. Schedule bars day minutes/1440 percent left/width; base rows plus candidate (not inserted record). Reset to10:15–11:15. No actual appointment, availability, real institution booking, medical consultation, timezone, dates, travel buffers or harmful advice.

## Worked practice

Set start10:30 end11:00: 0 OVERLAPS and No conflicts. Set start11:30 end11:00 ->INVALID INTERVAL, no candidate; reset ->2 OVERLAPS. This only tests hypothetical interval collision.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real clinical, medical, substance or harmful advice, real services or scientific prediction is implied. The model is purely fictional local UI.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](courtyard-appointments.css), [runtime](courtyard-appointments.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/apothecary-courtyard-appointments@0.1.0` ([manifest](package.json)). Existing illustrated source and historical v0.1.0 records remain separate; [integration guidance](INTEGRATION.md) distinguishes historical v0.1.0 versus the separate verified exact JS/CSS-only GitHub v0.1.1 preview. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check touching interval no overlap, reverse invalid and reset default2, candidate row counts. No real calendar or booking.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.

Install the verified original-code preview with GitHub Packages authentication:

```sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/apothecary-courtyard-appointments@0.1.1
```

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-courtyard-appointments@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
