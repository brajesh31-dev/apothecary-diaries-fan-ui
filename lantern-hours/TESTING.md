# Testing — Lantern Hours

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=lantern-hours node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing default and previous-day plus exact minute-hand angle. Add same-day, boundaries ±180, empty time retains previous, reset and offset text.

## Model details to guard

Native time default23:30 and shift range -180..180 step15 default60. Convert hour/minute to integer minutes, add shift, use floor(n/1440) and normalized modulo to select 24-hour readout with previous/same/next day. Draw hour transform h%12*30+m*.5, minute transform m*6; tick lines initially created once. Offset displays explicit plus for nonnegative. Empty time returns early with status Choose a time and leaves previous geometry/readout. Valid render does not clear prior status. Reset time23:30 shift60. No live elapsed clock or actual timezone conversion.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
