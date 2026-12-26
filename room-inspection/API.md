# Room Inspection: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #list input | Six rebuilt checkboxes, change updates private Set. |
| #all,#clear | Native clicks, disabled boundaries. |
| #progress | Native max1, value size/6. |
| #summary | count/6 CHECKED, #status unused. |
| #download | Existing local JSON all flags. |

## State and model invariants

Six independent fictional decorative checks Scroll count, Silk arrangement, Model lantern, Paper tags, Chair positions, Decorative seals. Private Set starts empty. Checkbox change adds/deletes index, render recreates six controls from state. All fills Set, Clear empties; disabled all at six, clear at zero. Native progress fraction count/6; summary count/6 CHECKED. No actual inspection, safety sign-off, evidence assessment, physical facility or real compliance. Export every named check and boolean, not proof of inspection. No actual private room, medical or harmful advice.

## Export boundary

Existing fictional-room-checklist.json array six {name,checked}, including unchecked, local Blob download. No file created.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](room-inspection.js).
