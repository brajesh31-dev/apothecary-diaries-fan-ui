# Courtyard Appointments: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#start,#end` | Native time inputs, input event. |
| `#reset` | Resets default times. |
| `#schedule .schedule-row` | Three static reconstructed rows plus candidate if valid; candidate bar data-candidate=true. |
| `#conflicts,#summary` | Overlap names/status, count or INVALID INTERVAL. |

## State and model invariants

Three fixed fictional sample intervals Archive review09:00–10:30, Garden inspection11:00–12:00, Hall report13:15–14:30. Candidate native same-day start/end time strings converted to minutes. Valid finite and start<end; no overnight. Strict overlap a<entry.end and b>entry.start means touching boundaries not conflict; default10:15–11:15 overlaps first two. Candidate11:00–12:00 overlaps Garden only. Candidate10:30–11:00 touches both boundaries ->0. Invalid no candidate row and summary INVALID INTERVAL. Schedule bars day minutes/1440 percent left/width; base rows plus candidate (not inserted record). Reset to10:15–11:15. No actual appointment, availability, real institution booking, medical consultation, timezone, dates, travel buffers or harmful advice.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](courtyard-appointments.js).
