# Courtyard Map — native selector and state contract

Read [HTML](index.html), [JavaScript](courtyard-map.js), [CSS](courtyard-map.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#from` | `HTMLSelectElement` | change | Choose model start |
| `#to` | `HTMLSelectElement` | change | Choose model destination |
| `#closed` | `HTMLInputElement` | change | Exclude Garden edges |
| `#reset` | `HTMLButtonElement` | click | Restore default abstract route |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#map` | `SVGSVGElement` | Original local SVG diagram |
| `#edges` | `SVGGElement` | Model edge lines and text |
| `#nodes` | `SVGGElement` | Named circles/text |
| `#route` | `HTMLParagraphElement` | Node sequence and weighted total or No available route |
| `#summary` | `HTMLSpanElement` | DISTANCE n or DISCONNECTED |

## State invariants

Fixed abstract graph five nodes Gate/Garden/Archive/Hall/Study, undirected positive model weights. Render computes shortest available path by repeatedly selecting remaining minimum-distance node, relaxing eligible incident edges; closed checkbox excludes edges touching Garden. Default Gate to Study via Garden/Hall total6; closed reroutes via Archive total7. Closed Garden as other endpoint is disconnected; same node remains zero-length path because its distance initialized zero (including closed Garden itself). Draw actual SVG edges/text, dashed closed routes, highlighted selected path and named endpoint circles; text path and total or No available route. Reset restores Gate/Study/open. No real map, location, routing service or live conditions.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Abstract invented palace graph only, no real-world route, evasion, actual location, security access or navigation safety.
