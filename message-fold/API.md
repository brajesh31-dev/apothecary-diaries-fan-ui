# Message Fold — native selector and state contract

Read [HTML](index.html), [JavaScript](message-fold.js), [CSS](message-fold.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#message` | `HTMLTextAreaElement` | input | Textarea maxlength200 |
| `#shift` | `HTMLInputElement` | input | 0–25 default3 |
| `#mode` | `HTMLSelectElement` | change | encode/decode |
| `#use` | `HTMLButtonElement` | click | Copy output and toggle inverse mode |
| `#export` | `HTMLButtonElement` | click | Local toy text |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#output` | `HTMLParagraphElement` | Literal transformed text |
| `#shift-label` | `HTMLOutputElement` | Selected shift |
| `#summary` | `HTMLSpanElement` | n CHARACTERS |
| `#status` | `HTMLParagraphElement` | Inverse action notice |

## State invariants

Toy local Caesar shift on ASCII letters A–Z/a–z only, slider 0–25 default3. Encode shifts forward, decode negative, modulo26 and original upper/lowercase; digits, punctuation, whitespace, and non-ASCII letters unchanged. Summary JS string.length in UTF-16 code units, not grapheme count. Use output as input copies current literal output back, toggles mode, redraws inverse using same shift. Download toy-cipher.txt exact current output text/plain;charset=utf-8, no extra newline, temporary URL revoked. Not encryption/security and no external sharing.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Toy alphabet exercise with original sample strings, not secure encryption, credential handling, protected text or communications.
