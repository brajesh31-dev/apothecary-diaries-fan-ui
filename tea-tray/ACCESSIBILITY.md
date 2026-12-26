# Accessibility — Tea Tray

Native labelled token selection and named slot buttons expose position/name; visible counts independently of icon color. Redraw replaces slots, no explicit focus restore; verify keyboard and clear. Rotate is clearly named despite ID.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Fill Slot2 with Jade, rotate: Slot3 Jade cup, count unchanged; clear all.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing tests add Jade to slot2, rotate, inspect Slot3 then clear8 empties. Add empty token individual clear, overwrite preserves count, rotations repeat after eight, exact contents and focus.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
