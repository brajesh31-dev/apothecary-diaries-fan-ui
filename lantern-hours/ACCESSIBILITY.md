# Accessibility — Lantern Hours

Native labelled time and range, actual day-wrap text independent of clock graphic. Verify keyboard, negative and positive offsets, empty-time status and retained last state; no timing announcement guarantee.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Default00:30 next day; set time00:15 shift−60 gives23:15 previous day; shift0 same day; restore.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing default and previous-day plus exact minute-hand angle. Add same-day, boundaries ±180, empty time retains previous, reset and offset text.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
