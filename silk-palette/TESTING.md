# Testing — Silk Palette

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=silk-palette node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing case black/white50, swap retains, downloads actual mix. Add 0/100, uneven ratio preservation, actual fraction in exported JSON, identical colors and rounding.

## Model details to guard

Two native color values parsed as RGB channels, ratio slider 0–100 -> t ratio/100. Each mixed channel uses Math.round(A*(1-t)+B*t); hex lowercase internal and displayed uppercase. This is interpolation of numeric RGB channels, not gamma-correct light or practical dye mixing. Swap exchanges A/B and complements slider so result mathematically unchanged; output percent B changes. Save invokes render and downloads silk-palette.json containing a,b,mix (hex strings), ratio fractional number 0–1, pretty-printed two spaces plus trailing newline. No network or persistence.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
