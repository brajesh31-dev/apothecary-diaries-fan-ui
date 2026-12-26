# Using Silk Palette

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Set black A and white B at 50 results #808080; set ratio25 => #404040, swap =>75% B and same blend.

Fresh document observations:
- `#summary`: text equals `DIGITAL BLEND`.
- `#percent`: text equals `50% B`.
- `#hex`: text equals `#7D6F4A`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Two native color values parsed as RGB channels, ratio slider 0–100 -> t ratio/100. Each mixed channel uses Math.round(A*(1-t)+B*t); hex lowercase internal and displayed uppercase. This is interpolation of numeric RGB channels, not gamma-correct light or practical dye mixing. Swap exchanges A/B and complements slider so result mathematically unchanged; output percent B changes. Save invokes render and downloads silk-palette.json containing a,b,mix (hex strings), ratio fractional number 0–1, pretty-printed two spaces plus trailing newline. No network or persistence.

Fictional digital color arithmetic only, not dyes, ingredients, substances, real materials, chemistry or practical mixing advice.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
