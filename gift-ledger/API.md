# Gift Ledger — native selector and state contract

Read [HTML](index.html), [JavaScript](gift-ledger.js), [CSS](gift-ledger.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#allocations` | `HTMLDivElement` | generated button click | Per-group +/− adjust count |
| `#undo` | `HTMLButtonElement` | click | Restore full count vector |
| `#reset` | `HTMLButtonElement` | click | Snapshot and restore sample counts |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#shelf` | `HTMLDivElement` | 12 crates data-kind and symbols |
| `#balance` | `HTMLParagraphElement` | Used and free count |
| `#allocations` | `HTMLDivElement` | Generated count rows and disabled actions |
| `#summary` | `HTMLSpanElement` | n/12 SLOTS |
| `#status` | `HTMLParagraphElement` | Change or reverse notice |

## State invariants

Three counts Silk4, Paper3, Jade2, total9 of cap12. Draw always twelve shelf crate elements, grouped by count with data-kind index or empty, text marks S/P/J, balance used/free and summary. Generated plus/minus disabled at shared cap or item zero; change handler also rejects invalid bounds. Accepted change snapshots complete vector; Reset snapshots then restores initial 4,3,2, not all zero. Undo restores last vector including reset, disabled empty history. No actual transactions, storage service or export.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional decorative crate allocation only, no real inventory, payment, physical load, goods, substance or material safety.
