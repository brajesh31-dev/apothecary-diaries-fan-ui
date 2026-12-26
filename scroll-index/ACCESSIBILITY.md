# Accessibility — Scroll Index

Labelled search, shelf/sort and named item buttons; text details and counts. Redrawn buttons may replace focus; selected detail can persist after filter hides item, so inspect this behavior and communicate stale detail. No live count guarantee.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: East shelf sorted by pages; first Silk dispatch, select Garden ledger, filter to West and note detail persists; reset clear.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing checks East pages order and Garden detail42. Add case-insensitive query, no trim, sort restore, stale detail after filter, reset clears, unknown query zero.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
