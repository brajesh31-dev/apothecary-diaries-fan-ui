# Accessibility — Evidence Desk

Labelled search, native source select/checkbox and named Pin buttons, aria-pressed. Visible tray list and count independent of art. Rebuild can remove focused card, and unpin while only-pinned hides it; inspect focus. Role=status reflects updates.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Search silk, pin Silk ribbon, enable only-pinned and reset filters. All six return and pin remains.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing test searches silk, pins, checks only, resets to six. Add incompatible source filter, reset retains pins, remove while only, leading/trailing whitespace behavior and keyboard focus.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
