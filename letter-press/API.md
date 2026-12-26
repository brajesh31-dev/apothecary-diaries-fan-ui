# Letter Press: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #title,#body | Raw native text mirror, input. |
| #size,#spacing | Native ranges, input; spacing/10 line-height. |
| #font | Native family select, change. |
| #heading,#letter | TextContent and inline type styles. |
| #size-label,#spacing-label,#summary | Actual model type labels. |
| #export | Existing style-only CSS. |

## State and model invariants

Native raw title/body text maxlength40/250, size14–30 default20 px, spacing10–24 default16 divided10=line height1.6, fixed family Georgia,serif / Arial,sans-serif / monospace. Render sets heading/body through textContent, body fontSize/lineHeight/fontFamily, heading family only. Summary size PX / LH one decimal. Original marketing says color but no color control exists. Empty fields blank no fallback. No letter delivery, protected text, medication/harmful advice or external service. Existing CSS export only style rule font-family,size,line-height, excludes text/header/color. Reload defaults.

## Export boundary

Existing fictional-letter-style.css one .letter rule with current family,size,line-height and newline; Blob text/css. Heading/body contents excluded, no download performed.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](letter-press.js).
