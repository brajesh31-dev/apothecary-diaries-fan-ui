# Silk Palette — native selector and state contract

Read [HTML](index.html), [JavaScript](silk-palette.js), [CSS](silk-palette.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#a` | `HTMLInputElement` | input | Native hex color A |
| `#b` | `HTMLInputElement` | input | Native hex color B |
| `#ratio` | `HTMLInputElement` | input | 0–100 percent B |
| `#swap` | `HTMLButtonElement` | click | Swap A/B complement ratio |
| `#save` | `HTMLButtonElement` | click | Local palette JSON |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#sw1` | `HTMLDivElement` | A background |
| `#sw2` | `HTMLDivElement` | B background |
| `#mix` | `HTMLDivElement` | Mixed background |
| `#hex` | `HTMLPreElement` | Uppercase hex |
| `#percent` | `HTMLOutputElement` | Integer percent B |
| `#summary` | `HTMLSpanElement` | DIGITAL BLEND |
| `#status` | `HTMLParagraphElement` | Swap message |

## State invariants

Two native color values parsed as RGB channels, ratio slider 0–100 -> t ratio/100. Each mixed channel uses Math.round(A*(1-t)+B*t); hex lowercase internal and displayed uppercase. This is interpolation of numeric RGB channels, not gamma-correct light or practical dye mixing. Swap exchanges A/B and complements slider so result mathematically unchanged; output percent B changes. Save invokes render and downloads silk-palette.json containing a,b,mix (hex strings), ratio fractional number 0–1, pretty-printed two spaces plus trailing newline. No network or persistence.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional digital color arithmetic only, not dyes, ingredients, substances, real materials, chemistry or practical mixing advice.
