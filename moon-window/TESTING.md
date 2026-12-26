# Testing — Moon Window

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=moon-window node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing default, Full arc and New blank path. Add 75%, 100 normalized returns0 and WANING MODEL label, slider and preset consistency, no actual observation claims.

## Model details to guard

Normalized range0..100 default25 converts p slider/100, k=cos(2πp), visible fraction f=(1-k)/2; text (100f).toFixed(1)%, phase label p*100% cycle. At near-full f≥.99999 entire circle path; at tiny f≤.00001 empty path; intermediate SVG arcs use waxing/waning sweep and horizontal radius max(.001,abs(k)*91). Summary p≤.5 WAXING MODEL else WANING MODEL (0/50 included waxing by implementation). Preset native buttons data-pos0,25,50,75 set slider then render. Model p is normalized input, not real lunar calendar or astronomical observation. No time/coordinates/network/export.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
