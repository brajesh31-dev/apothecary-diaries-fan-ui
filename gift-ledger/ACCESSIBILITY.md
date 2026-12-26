# Accessibility — Gift Ledger

Native buttons named by group/operation and disabled bounds; text counts independent of marks/colors. Redraw replaces allocation buttons without explicit focus restore; verify actual focus/Tab. Status gives change/undo text.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Add three Silk to fill cap12; undo to11; reset9; undo returns11.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing test fills12 and plus another category disabled, undo11. Additional zero guard, reset undo, count actual shelf data-kind and cross-category cap.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
