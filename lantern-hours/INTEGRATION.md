# Integrating Lantern Hours

Serve complete illustrated source over same-origin local HTTP. Link to [standalone](index.html), or embed an independent document with title, e.g. relative to full source root:

```html
<iframe title="Lantern Hours fictional local demo" src="lantern-hours/index.html"></iframe>
```

The companion script binds actual IDs and local styles in its own document. Avoid duplicate IDs/global concatenation. Each iframe reload starts fresh independent state; no custom element registration, importable class, custom events or framework lifecycle. See [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Native time default23:30 and shift range -180..180 step15 default60. Convert hour/minute to integer minutes, add shift, use floor(n/1440) and normalized modulo to select 24-hour readout with previous/same/next day. Draw hour transform h%12*30+m*.5, minute transform m*6; tick lines initially created once. Offset displays explicit plus for nonnegative. Empty time returns early with status Choose a time and leaves previous geometry/readout. Valid render does not clear prior status. Reset time23:30 shift60. No live elapsed clock or actual timezone conversion.

## Installation boundary

```sh
npm pack ./lantern-hours --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-lantern-hours@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

Fictional time offset arithmetic, not actual clocks, calendars, time-zone conversion, scheduling, weather or safety timer.

Keep original illustration and rights notices in source. Use [fixture](tests/fixtures/scenario.json) to verify actual native integration behavior, not an assumed package import.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-lantern-hours@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
