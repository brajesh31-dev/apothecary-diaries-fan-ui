# Case Notes: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #title,#body | Text/textarea read on Save and populated on Edit. |
| #query | Search input, literal lowercase filter. |
| #save | Click add/update, text Add note / Save edit. |
| #notes .card | Filtered rebuilt cards with Edit/Delete IDs. |
| #undo | Undo last deletion only. |
| #export | Existing text export all notes. |
| #summary,#status | Visible/total and last save/error. |

## State and model invariants

Local fictional text array starts one generic Garden record id1, next2; deletion stack and edit id. Save trims title/body, rejects blanks status Title and text required. When editing updates matching record and clears editing state/button label, otherwise new ID. Fields remain populated on save. Edit fills fields and changes Save edit; deleting current editing record clears editing/button label but not draft. Delete copies complete record; Undo restores last deletion and sorts by ID, not undoing text edits. Search lowercases literal substring across title+body, no trim, visible list only. Summary visible/total. Export all saved notes including hidden by search, not draft/deleted history. No real case records, medical/substance/poison or harmful advice, private information or protected text.

## Export boundary

Existing fictional-case-notes.txt exports all current saved titles/bodies joined by blank lines, UTF-8 local Blob request. No actual file created in review.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](case-notes.js).
