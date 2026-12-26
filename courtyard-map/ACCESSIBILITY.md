# Accessibility — Courtyard Map

Native labelled selects/checkbox and reset, SVG aria-label and text sequence/weight independent of line colors. Closed edges have dash pattern. Verify keyboard and same/different endpoints, disconnected text; not accessible live routing.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Default weight6; close Garden ->7; destination Garden -> disconnected; restore.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing tests 6→7→No available→6. Add same node 0, closed same Garden special case, reverse route, all labels/line highlights, no real-world navigation.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
