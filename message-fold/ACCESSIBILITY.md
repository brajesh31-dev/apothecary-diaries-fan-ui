# Accessibility — Message Fold

Native textarea/range/select labels, visible output and count. Test mixed case, nonletters preserved, wrap and keyboard inverse/download. No real protected data or text privacy promise.

## Manual acceptance

Begin at [standalone](index.html); use Tab/Shift+Tab and appropriate keyboard controls; verify focus, names, pressed or disabled states and current outputs after dynamic redraw. Reproduce: Set A! z with shift3 encode => D! c; Use output as input reverses to A! z in decode.

Inspect actual layout at 930, 390 and 320 CSS pixels and browser zoom; confirm text wrapping, touch/keyboard targets and no horizontal overflow. Reduced-motion CSS handling must not alter local model logic. Check accessible status vs visual counts, and actual contrast when user controls change colors. Do not assume a visible summary is announced or assert universal conformance.

Source-specific tests and limitations: Existing source test verifies original sample inverse and actual downloaded text. Add shift0/25, mixed case and punctuation, empty input, inverse preserves literal content and UTF16 count caveat.

No access certification, real investigation, real personal/medical data or harmful advice. Use neutral fictional samples. [API](API.md) · [Testing](TESTING.md).
