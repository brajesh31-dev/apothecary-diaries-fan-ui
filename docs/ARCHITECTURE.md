# Source architecture and integration

## Application layers

The root gallery builds chapter cards from its authored catalog, filters by category/text and displays a selected standalone local document inside a same-origin iframe. It updates the preview title, standalone route and height. The 25 components are independent native markup, CSS and document-level IIFE JavaScript, not instances connected to one shared model.

Each chapter owns its local input fields and generated output regions. The source scripts use DOM queries, arrays, sets, numeric values and style/SVG operations. There is no exported runtime factory, custom-element mount API or CustomEvent detail protocol in the audited baseline. A fixture documents actual selectors, native action and visible output; a type-only contract must not invent a runtime import or event.

## Model families and observable state

| Pattern | Existing examples | Boundary |
|---|---|---|
| Local search and selection | Evidence Desk, Scroll Index, Case Notes | Filters operate on invented local records; pin/selection may be independent of search. Not actual evidence handling. |
| Ordering and reconciliation | Witness Timeline, Lantern Queue, Courtyard Appointments | Local timestamp order, queue rules or sample overlap detection. No appointment scheduling service. |
| Capacity/count and arithmetic | Gift Ledger, Chamber Roster, Jade Beads, Paper Measure, Evidence Scale | Model counts, slots, dimensions and decorative block weights. No real substance, medical or safety measurements. |
| Geometry and styling | Court Seals, Garden Tiles, Festival Banner, Silk Palette, Letter Press | SVG/CSS/color preview from native fields; local decorative art only. |
| Local calendar/time | Lantern Hours, Moon Window, Scroll Bookmark | Illustrative clock, normalized moon fraction and session bookmark. No live astronomical source or real calendar access. |
| Educational text transform | Message Fold | Reversible toy lettering shift, not cryptography or communication security. |

Text outputs, selected/disabled state and generated DOM are the visible contracts. The palette, map and scale are independent; they should not be interpreted as a real scientific model, diagnostic tool, security device or guide to harmful activities. Keep inputs fictitious.

## State and interaction lifecycle

```mermaid
flowchart LR
  A[Native input] --> B[Local chapter handler]
  B --> C[Validation and local model]
  C --> D[Visible text, list or geometry]
  C --> E[Authored local download]
```

Some controls derive outputs directly from field values; others maintain history, list data, pin sets, or saved page state. Do not assume all controls have undo/reset or a download simply because another does. A generated list may be replaced after a change, so re-query actual output elements and inspect focus after redraw. The toy cipher shifts supplied letters in local state and is never a confidentiality guarantee.

The existing source gallery loads its own local artwork and documents. A separate host should supply compatible native markup and own assets. Keep IDs unique; mounting multiple copies directly into a single document is not supported by the current IIFEs. Use isolated iframes or separate documents for independent instances without changing runtime.

## Source and archive layers

Source gallery contains all 25 interactive chapters and 26 images. The historical v0.1.0 release used neutral art and HTML. The proposed v0.1.1 original-code-only candidate is architecturally different: reviewed JS/CSS and approved code docs/licensing/metadata, no markup, art or replacements. Existing source fixtures can support isolated tests of installed code without becoming archive contents. Use exact installed-runtime response bytes and actual UI events as evidence, not source fallback or screenshot-only validation.

See [package editions](PACKAGES.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
