# Tea Tray — native selector and state contract

Read [HTML](index.html), [JavaScript](tea-tray.js), [CSS](tea-tray.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#token` | `HTMLSelectElement` | read on Slot click | jade/gold/paper/empty |
| `#tray` | `HTMLDivElement` | generated button click | Replace selected slot |
| `#random` | `HTMLButtonElement` | click | Rotate once clockwise (deterministic) |
| `#clear` | `HTMLButtonElement` | click | Empty all |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#tray` | `HTMLDivElement` | 8 named buttons and data-item |
| `#contents` | `HTMLParagraphElement` | Actual Jade/Gold/Paper counts |
| `#summary` | `HTMLSpanElement` | n/8 FILLED |
| `#status` | `HTMLParagraphElement` | Slot or rotate notice |

## State invariants

Eight cell array initially jade at1, paper at3, gold at5, remainder empty. Select jade/gold/paper/empty; native slot button replaces one token, redraw sets data-item and aria-label Slot N token name. Fixed contents counts for each token type and total nonempty/8. Rotate button ID random is deterministic tray.unshift(tray.pop()), moves last slot to first and all others forward exactly one position, not random. Clear empties all eight; no undo/export. No real tea handling or serving.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional decorative cup/card tokens only, not food, drinks, substances, handling, cooking, animal or medical guidance.
