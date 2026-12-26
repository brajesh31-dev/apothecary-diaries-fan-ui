# Accessibility — Garden Tiles

Each button name includes tile number and color; text summary, native color/mirror labels and disabled Undo. Rebuilding all buttons can replace focus; check keyboard and narrow grid. Do not rely on only color.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Click Tile1 cream with default mirror -> Tile1/6 jade; Undo0; turn mirror off, color gold, paint one; Clear then Undo.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing one mirrored pair and undo. Add later mirror off, cream erases, clear undo, mirror preference not restored by history, exact painted count and label.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
