# Evidence Desk — native selector and state contract

Read [HTML](index.html), [JavaScript](evidence-desk.js), [CSS](evidence-desk.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#query` | `HTMLInputElement` | input | Literal case-insensitive label substring |
| `#source` | `HTMLSelectElement` | change | All or exact source |
| `#only` | `HTMLInputElement` | change | Restrict visible clues to pinned |
| `#reset` | `HTMLButtonElement` | click | Restore filter defaults only |
| `#clues` | `HTMLDivElement` | generated button click | Toggle corresponding pin |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#summary` | `HTMLSpanElement` | Visible/6 CLUES |
| `#clues` | `HTMLDivElement` | Filtered cards and pressed state |
| `#pinned` | `HTMLParagraphElement` | TRAY · names or No pins |
| `#status` | `HTMLParagraphElement` | Local clue tray updated |

## State invariants

Six immutable invented clue label/source records. Query is case-insensitive name substring, not source text and not trimmed. Source select All or exact Garden/Hall/Archive, and only-pinned checkbox intersect with query. Pins stored as original record index Set independent of visible filters. Pin toggles membership; drawn cards use aria-pressed and same Pin label in both states, tray lists pinned names in insertion order or No pins. Reset clears query/source/only but preserves pin Set. Rebuilt cards can replace focused Pin node. No persistence, real case data, export or adjudication.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Invented craft objects and case labels only; no real investigation, people, medical/substance or harmful advice.
