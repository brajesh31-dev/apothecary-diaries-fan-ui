# Lantern Hours — native selector and state contract

Read [HTML](index.html), [JavaScript](lantern-hours.js), [CSS](lantern-hours.css). The immediately invoked closure requires its own compatible source DOM, not a runtime component class, custom element or exported API.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#time` | `HTMLInputElement` | input | Native time default23:30 |
| `#shift` | `HTMLInputElement` | input | -180..180 step15 default60 |
| `#reset` | `HTMLButtonElement` | click | Restore sample time/shift |

| Output | DOM type | Observed state |
| --- | --- | --- |
| `#ticks` | `SVGGElement` | 12 static marks |
| `#hour` | `SVGLineElement` | SVG hour rotation |
| `#minute-hand` | `SVGLineElement` | SVG minute rotation |
| `#readout` | `HTMLDivElement` | HH:MM and day wrapping |
| `#offset` | `HTMLOutputElement` | Signed shift min |
| `#summary` | `HTMLSpanElement` | LOCAL CLOCK |
| `#status` | `HTMLParagraphElement` | Missing time notice |

## State invariants

Native time default23:30 and shift range -180..180 step15 default60. Convert hour/minute to integer minutes, add shift, use floor(n/1440) and normalized modulo to select 24-hour readout with previous/same/next day. Draw hour transform h%12*30+m*.5, minute transform m*6; tick lines initially created once. Offset displays explicit plus for nonnegative. Empty time returns early with status Choose a time and leaves previous geometry/readout. Valid render does not clear prior status. Reset time23:30 shift60. No live elapsed clock or actual timezone conversion.

Use actual native input/change/click per table; property assignment alone does not invoke handlers. Named generated buttons are created by the script, not additional static HTML inputs. There are no custom events, runtime exports, form association, persistent server storage, medical processing or external service. [DOM types](types/component.d.ts) describe observed native references and state only; [contract data](contracts/component.json) records exact source identifiers, and [fixture](tests/fixtures/scenario.json) provides expected actions.

Fictional time offset arithmetic, not actual clocks, calendars, time-zone conversion, scheduling, weather or safety timer.
