# Using Message Fold

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Set A! z with shift3 encode => D! c; Use output as input reverses to A! z in decode.

Fresh document observations:
- `#shift-label`: text equals `3`.
- `#mode`: value equals `encode`.
- `#summary`: text equals `13 CHARACTERS`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Toy local Caesar shift on ASCII letters A–Z/a–z only, slider 0–25 default3. Encode shifts forward, decode negative, modulo26 and original upper/lowercase; digits, punctuation, whitespace, and non-ASCII letters unchanged. Summary JS string.length in UTF-16 code units, not grapheme count. Use output as input copies current literal output back, toggles mode, redraws inverse using same shift. Download toy-cipher.txt exact current output text/plain;charset=utf-8, no extra newline, temporary URL revoked. Not encryption/security and no external sharing.

Toy alphabet exercise with original sample strings, not secure encryption, credential handling, protected text or communications.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
