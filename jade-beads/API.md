# Jade Beads: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #bead-controls .row button | Generated minus/plus, disabled at bounds, native click. |
| #abacus .bead | 27 spans, data-active true/false. |
| #carry | Click add one with decimal carry, disabled999. |
| #reset | Zeros digits. |
| #number,#summary,#status | Total, constant PLACE VALUE and carry feedback. |

## State and model invariants

Three decimal place columns Hundreds, Tens, Ones each digit0–9. Initial digits1,2,3 ->123. Each column nine decorative beads, active if j<digit. Native plus/minus change one place independently, disabled at9/0; no carry for manual plus. Separate Carry button adds one to whole number using render result then decomposes decimal digits, disabled999. Reset zeros all digits rather than initial123. Number not zero-padded; summary constant PLACE VALUE. No actual counting device, currency or measurement. Render rebuilds beads and controls, no public API.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](jade-beads.js).
