# Testing — Message Fold

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=message-fold node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing source test verifies original sample inverse and actual downloaded text. Add shift0/25, mixed case and punctuation, empty input, inverse preserves literal content and UTF16 count caveat.

## Model details to guard

Toy local Caesar shift on ASCII letters A–Z/a–z only, slider 0–25 default3. Encode shifts forward, decode negative, modulo26 and original upper/lowercase; digits, punctuation, whitespace, and non-ASCII letters unchanged. Summary JS string.length in UTF-16 code units, not grapheme count. Use output as input copies current literal output back, toggles mode, redraws inverse using same shift. Download toy-cipher.txt exact current output text/plain;charset=utf-8, no extra newline, temporary URL revoked. Not encryption/security and no external sharing.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
