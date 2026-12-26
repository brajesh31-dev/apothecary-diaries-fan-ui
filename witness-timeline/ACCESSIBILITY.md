# Accessibility — Witness Timeline

Native labeled description and number, actual ordered list/time and named undo. Check zero, 1439, same minute ordering, visible validation and status. No live sorting semantics guarantee beyond textual list.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Insert default minute390 then add a generic invented sample at minute540; undo latest then original new insertion.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing inserts minute390 and verifies sorted [390,450,540,660], undo3. Add 0/1439, duplicate minute ID ordering, invalid blank/fraction and LIFO independent of sorted order.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
