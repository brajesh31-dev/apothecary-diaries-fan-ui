# Chamber Roster: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#name` | Text maxlength30, trimmed on assign. |
| `#room` | Native Garden/Archive/Hall select, read on click. |
| `#assign` | Click, validates label and room. |
| `#rooms .card` | Rebuilt room count/label rows and Release button. |
| `#undo` | Click pops last release if enabled; may skip duplicate. |
| `#summary,#status` | Occupied/7 and local message. |

## State and model invariants

Three fictional roster rooms: Garden capacity2, Archive capacity2, Hall capacity3, total7; initial two placeholder labels, one Garden and one Hall. Assign trims text and rejects empty, global duplicate exact case-sensitive label or full selected room; no normalization across case. On success append label, redraw and status Attendant assigned. Input remains unchanged. Release by actual row pushes {room,name} to released stack then removes that entry. Undo reverses latest release only; disabled if stack empty or original room full. Subtle case: if same label reassigned elsewhere since release, undo pops history but skips reinsertion (would duplicate), still status Release reversed; inspect actual count/rows. No actual person, access control, staffing, clinical duties, safety or booking.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](chamber-roster.js).
