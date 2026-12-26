# Using Moon Window

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Default50.0%; Full100.0%, New0.0% empty path, Last quarter50.0% and waning.

Fresh document observations:
- `#summary`: text equals `WAXING MODEL`.
- `#lit`: text equals `50.0% illuminated`.
- `#phase`: value equals `25`.
- `#phase-label`: text equals `25% cycle`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Normalized range0..100 default25 converts p slider/100, k=cos(2πp), visible fraction f=(1-k)/2; text (100f).toFixed(1)%, phase label p*100% cycle. At near-full f≥.99999 entire circle path; at tiny f≤.00001 empty path; intermediate SVG arcs use waxing/waning sweep and horizontal radius max(.001,abs(k)*91). Summary p≤.5 WAXING MODEL else WANING MODEL (0/50 included waxing by implementation). Preset native buttons data-pos0,25,50,75 set slider then render. Model p is normalized input, not real lunar calendar or astronomical observation. No time/coordinates/network/export.

Fictional trigonometric visual model, not actual Moon phases, sky/time prediction, field observation or astronomical instrument.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
