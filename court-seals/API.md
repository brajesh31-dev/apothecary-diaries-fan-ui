# Court Seals — native selector and state contract

Read [HTML](index.html), [JavaScript](court-seals.js), [CSS](court-seals.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#initials` | `HTMLInputElement` | input | maxlength5 native user label |
| `#motif` | `HTMLSelectElement` | change | leaf/circle/diamond |
| `#ink` | `HTMLInputElement` | input | Native ink color |
| `#export` | `HTMLButtonElement` | click | Local SVG download |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#seal` | `SVGSVGElement` | Original geometric SVG |
| `#emblem` | `SVGGElement` | Single generated path with chosen stroke |
| `#letters` | `SVGTextElement` | Literal text or — and fill |
| `#summary` | `HTMLSpanElement` | Motif + SEAL |
| `#status` | `HTMLParagraphElement` | Decorative export notice |

## State invariants

Native initials maxlength5 default JADE, color #9b463f, motif leaf/circle/diamond default leaf (circle option visible as Moon). Input updates letters textContent or em dash if empty, fill chosen ink; motif change replaces emblem group with one fixed original geometric path, stroke ink width8 fill none. Summary uppercase motif + SEAL. Export serializes actual #seal SVG via XMLSerializer into court-decorative-seal.svg image/svg+xml; string Blob adds no trailing newline and temporary URL revoked. No real seal functionality, credential verification, external art or upload.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional decorative emblem only; no official document/seal, impersonation, credentials, protected art, real identity or medical advice. Use invented initials.
