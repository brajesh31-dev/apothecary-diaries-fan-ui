# Evidence Scale: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #left,#right | Range0–6 default3/2, input. |
| #beam | SVG rotation; left/right blocks rebuilt. |
| #l-label,#r-label,#difference | Counts and side/difference label. |
| #equalize,#swap | Native click updates native values. |
| #summary | Constant MODEL UNITS. |

## State and model invariants

Two fictional block-count ranges0–6 defaults left3 right2. d=l−r, beam transform rotate(−4d around170 90). Default d1 angle−4°, label Left heavier by1. For left5 right2 d3 gives−12°. Each side recreates n decorative rects in three-wide rows, left base x45 right255; y135−floor(i/3)×14. Counts modeled units not calibrated mass, chemical substances, real evidence, actual scale or medical/harmful content. Equalize copies left to right, not average; Swap switches values and beam angle sign; no export or persistence. Summary constant MODEL UNITS.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](evidence-scale.js).
