# Using Lantern Hours

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Default00:30 next day; set time00:15 shift−60 gives23:15 previous day; shift0 same day; restore.

Fresh document observations:
- `#summary`: text equals `LOCAL CLOCK`.
- `#readout`: text equals `00:30 · next day`.
- `#offset`: text equals `+60 min`.
- `#ticks line`: count equals `12`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Native time default23:30 and shift range -180..180 step15 default60. Convert hour/minute to integer minutes, add shift, use floor(n/1440) and normalized modulo to select 24-hour readout with previous/same/next day. Draw hour transform h%12*30+m*.5, minute transform m*6; tick lines initially created once. Offset displays explicit plus for nonnegative. Empty time returns early with status Choose a time and leaves previous geometry/readout. Valid render does not clear prior status. Reset time23:30 shift60. No live elapsed clock or actual timezone conversion.

Fictional time offset arithmetic, not actual clocks, calendars, time-zone conversion, scheduling, weather or safety timer.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
