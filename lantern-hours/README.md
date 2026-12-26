# Lantern Hours

![Original unofficial chapter illustration](assets/lantern-hours.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Native time default23:30 and shift range -180..180 step15 default60. Convert hour/minute to integer minutes, add shift, use floor(n/1440) and normalized modulo to select 24-hour readout with previous/same/next day. Draw hour transform h%12*30+m*.5, minute transform m*6; tick lines initially created once. Offset displays explicit plus for nonnegative. Empty time returns early with status Choose a time and leaves previous geometry/readout. Valid render does not clear prior status. Reset time23:30 shift60. No live elapsed clock or actual timezone conversion.

## Worked sample

Default00:30 next day; set time00:15 shift−60 gives23:15 previous day; shift0 same day; restore.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./lantern-hours --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-lantern-hours@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional time offset arithmetic, not actual clocks, calendars, time-zone conversion, scheduling, weather or safety timer.

Native labelled time and range, actual day-wrap text independent of clock graphic. Verify keyboard, negative and positive offsets, empty-time status and retained last state; no timing announcement guarantee.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-lantern-hours@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
