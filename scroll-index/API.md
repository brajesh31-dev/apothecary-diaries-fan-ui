# Scroll Index — native selector and state contract

Read [HTML](index.html), [JavaScript](scroll-index.js), [CSS](scroll-index.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#query` | `HTMLInputElement` | input | Case-insensitive title substring |
| `#shelf` | `HTMLSelectElement` | change | All/East/West |
| `#sort` | `HTMLSelectElement` | change | title/pages |
| `#clear` | `HTMLButtonElement` | click | Reset view and detail |
| `#scrolls` | `HTMLDivElement` | generated button click | Show corresponding static record |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#scrolls` | `HTMLDivElement` | Filtered sorted named buttons with data-pages |
| `#detail` | `HTMLDivElement` | Selected static record |
| `#summary` | `HTMLSpanElement` | n SCROLLS |
| `#status` | `HTMLParagraphElement` | Details opened |

## State invariants

Five fixed invented records title/shelf/pages. Query lowercased title substring without trim, shelf All or exact East/West, conjunctive; sort filtered new array by title localeCompare or pages ascending. Draw named native buttons with data-pages. Selecting a button writes literal title · shelf · pages to detail and status; later query/filter/sort does not clear previously selected details even if hidden. Reset clears query/shelf, sets title sort and explicitly clears detail. No records, actual reading history, export or storage.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Invented stationery index, not actual private archive, reading records, case evidence, protected texts or external services.
