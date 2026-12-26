# Moon Window — native selector and state contract

Read [HTML](index.html), [JavaScript](moon-window.js), [CSS](moon-window.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#phase` | `HTMLInputElement` | input | 0–100 normalized cycle |
| `[data-pos]` | `HTMLButtonElement` | click | Set preset New/Quarter/Full/Last quarter |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#moonview` | `SVGSVGElement` | Decorative SVG |
| `#light` | `SVGPathElement` | Calculated path d |
| `#lit` | `HTMLParagraphElement` | One-decimal percent illuminated |
| `#phase-label` | `HTMLOutputElement` | Percent cycle |
| `#summary` | `HTMLSpanElement` | WAXING MODEL or WANING MODEL |

## State invariants

Normalized range0..100 default25 converts p slider/100, k=cos(2πp), visible fraction f=(1-k)/2; text (100f).toFixed(1)%, phase label p*100% cycle. At near-full f≥.99999 entire circle path; at tiny f≤.00001 empty path; intermediate SVG arcs use waxing/waning sweep and horizontal radius max(.001,abs(k)*91). Summary p≤.5 WAXING MODEL else WANING MODEL (0/50 included waxing by implementation). Preset native buttons data-pos0,25,50,75 set slider then render. Model p is normalized input, not real lunar calendar or astronomical observation. No time/coordinates/network/export.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional trigonometric visual model, not actual Moon phases, sky/time prediction, field observation or astronomical instrument.
