# Accessibility — Clue Lattice

Native cell buttons expose name and current state, visual symbol/label both update. Draw replaces all buttons with no explicit focus restoration; test keyboard focus after click and grid changes. Do not interpret color alone.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Click Ribbon Garden twice to confirm, four neighboring exclusions, undo restores one excluded, reset then undo.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing test verifies one confirmed and four excluded, undo restores one excluded. Add conflicting row/column confirmation, cycle confirmed to unknown without reversing neighbors, reset undo and empty-history guard.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
