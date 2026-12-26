# Clue Lattice — native selector and state contract

Read [HTML](index.html), [JavaScript](clue-lattice.js), [CSS](clue-lattice.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#matrix` | `HTMLDivElement` | generated button click | 9 named association cells cycle actual state |
| `#undo` | `HTMLButtonElement` | click | Restore previous full board |
| `#reset` | `HTMLButtonElement` | click | Snapshot then clear all cells |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#matrix` | `HTMLDivElement` | Grid of named buttons with data-state 0/1/2 |
| `#summary` | `HTMLSpanElement` | n CONFIRMED |
| `#status` | `HTMLParagraphElement` | Undo restored or grid cleared |

## State invariants

Nine state values 0 unknown, 1 excluded, 2 confirmed, starting all0. Native cell click snapshots full board then cycles (value+1)%3. A newly confirmed cell sets every other cell in the same row or column to excluded, including any previously confirmed one there. Cycling a confirmed cell to unknown does not restore former exclusions; only Undo replaces full previous snapshot. Reset snapshots current board and clears all; Undo disabled without history. Summary number of confirmed cells, not proof of a solved mystery. Generated labels combine object, location and state; no solver or external evidence.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Abstract invented label puzzle only; not evidence analysis of real people, diagnosis, medicine or investigation.
