# Paper Measure: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#width` | Number50–300, input, effective clamp. |
| `#ratio` | Select 1/.75/.5, change. |
| `#margin` | Range 0–20 input. |
| `#outer,#inner` | SVG rect geometry computed each render. |
| `#margin-label,#area,#summary` | Effective margin, area text, overall paper dimensions; #status unused. |

## State and model invariants

Width input effective w clamped50–300, fallback50 for empty/zero/NaN; no rounding before calculation. Height=w×chosen ratio1, .75 or .5. Effective margin min(selected margin,h/2,w/2), inner sides w−2m and h−2m. Default width180/ratio1/margin10 ->160.0×160.0 inner and25600.0mm². For width100 ratio.75 margin10 ->80×55,4400mm². Width50 ratio.5 height25; requested margin20 clamps12.5; inner25×0 area0, no invalid flag. Diagram scale min270/w,220/h, centered in320×270; outer rect and inner rect computed proportionally. Input width field not rewritten to clamped value; requested margin slider not rewritten either, output margin-label effective value. Toy geometry not physical paper, medical/craft safety, print hardware or precise production measurement.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](paper-measure.js).
