# Garden Tiles — native selector and state contract

Read [HTML](index.html), [JavaScript](garden-tiles.js), [CSS](garden-tiles.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#tiles` | `HTMLDivElement` | generated button click | Paint one tile and reflected partner when enabled |
| `#color` | `HTMLSelectElement` | read on tile click | 1/2/3/0 |
| `#mirror` | `HTMLInputElement` | read on tile click | Mirror future edits |
| `#undo` | `HTMLButtonElement` | click | Restore entire board snapshot |
| `#clear` | `HTMLButtonElement` | click | Snapshot then zero all |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#tiles` | `HTMLDivElement` | 24 named native buttons with data-color |
| `#summary` | `HTMLSpanElement` | n PAINTED |
| `#status` | `HTMLParagraphElement` | Tile changed |

## State invariants

24 cells arranged 4 rows ×6, all zero cream. Color select1 jade,2 vermilion,3 gold,0 cream. Every tile click snapshots entire board; sets selected color and, if mirror checked (default), assigns matching horizontally reflected index within same row floor(i/6)*6+5-i%6. Mirror changes future tile edits, not existing state. Count nonzero only, cream is unpainted. Undo restores full board incl mirrored edit and disables at empty stack; Clear snapshots then zeros, undoable. Color/mirror preferences not included in snapshots. No real pattern export.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional decorative mosaic geometry only; no real tile installation, building specification, protected art, materials or substances.
