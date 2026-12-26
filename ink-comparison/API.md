# Ink Comparison: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#paper,#ink` | Native color input; input event. |
| `#preset` | Click sets white/black. |
| `#swap` | Click swaps current values. |
| `#sample` | Inline foreground/background. |
| `#ratio,#rating,#summary` | Numeric rounded ratio, source threshold label and CONTRAST MODEL. |

## State and model invariants

Two native color inputs paper and ink. Relative luminance calculation normalizes sRGB channels, uses threshold .04045 for linear conversion, weights .2126/.7152/.0722 and ratio(lighter+.05)/(darker+.05). Display rounds ratio to two decimals; classification uses unrounded value. Source label AAA normal text >=7, AA normal text >=4.5, Large text AA only >=3, otherwise Below AA thresholds. These are modeled color-pair labels implemented by original source, not certification of any interface or current accessibility compliance. White/black preset ratio21.00:1, AAA label; identical colors1.00:1 Below AA. Swap background/foreground preserves ratio but flips preview style. Default paper #fff7df and ink#35493b. No pigment chemistry, medical or harmful advice, real ink manufacturing or external action.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](ink-comparison.js).
