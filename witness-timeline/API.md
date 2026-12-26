# Witness Timeline — native selector and state contract

Read [HTML](index.html), [JavaScript](witness-timeline.js), [CSS](witness-timeline.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#event` | `HTMLInputElement` | read on Insert | Description maxlength45 default sample |
| `#minute` | `HTMLInputElement` | read on Insert | Integer0–1439, default390 |
| `#insert` | `HTMLButtonElement` | click | Validate and append unique ID |
| `#undo` | `HTMLButtonElement` | click | Remove latest insertion by ID |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#events` | `HTMLOListElement` | Time-sorted li with data-minute, formatted time/name |
| `#summary` | `HTMLSpanElement` | n EVENTS |
| `#status` | `HTMLParagraphElement` | Inserted, invalid, or last insertion removed |

## State invariants

Local list starts with three invented records at minutes450,540,660 and increasing IDs1–3. Insert trims nonempty event name; validates nonblank integer minute0–1439. Accepted insertion appends new monotonic ID and tracks it in insertion stack; rendered sorted by minute then ID, not storage order. Undo removes most recently added ID even if sorted earlier, never initial records; disabled when stack empty. Row data-minute is model minute and clock text HH:MM. Duplicate description/time allowed. No reset, export, editing or actual time log.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional scene timeline only, not real testimony, case evidence, actual scheduling or medical advice.
