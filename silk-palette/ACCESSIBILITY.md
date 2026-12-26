# Accessibility — Silk Palette

Native colour and labelled range inputs, readable hex and ratio beyond swatches, swap named. Test keyboard range steps, ratio endpoints and dark/light contrast separately; no contrast certification.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Set black A and white B at 50 results #808080; set ratio25 => #404040, swap =>75% B and same blend.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing case black/white50, swap retains, downloads actual mix. Add 0/100, uneven ratio preservation, actual fraction in exported JSON, identical colors and rounding.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
