# Lantern Queue: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#name` | Text maxlength30, trimmed on Add. |
| `#priority` | Select0/1 Standard/Ceremony, read on Add. |
| `#add,#serve,#undo` | Native click local list/history. |
| `#queue > li` | Sorted list, data-id; priority and padded ID text. |
| `#next-ticket,#summary,#status` | Local state readouts and feedback. |

## State and model invariants

Local waiting list starts two fictional Standard tickets IDs1/2, next3. Add trims nonempty label (native cap30), selected priority numeric0 Standard or1 Ceremony, increments ID; names can repeat, no max count. Sort copy by priority descending then id ascending (FIFO within priority). New Ceremony precedes all Standards regardless insertion. Serve removes sorted first and records full ticket object in served history. Undo pops last served and puts it back into waiting, then sorted according to priority and original ID (not unconditional front). Serve disabled empty, Undo disabled no served; raw handlers assume valid flag. Summary waiting count and NEXT label or QUEUE EMPTY. No actual priority access, bookings, medical/ceremonial status claim, scheduling notification or external queue.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](lantern-queue.js).
