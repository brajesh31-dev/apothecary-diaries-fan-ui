# Using Court Seals

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Enter TEST, choose Diamond then empty initials, check em dash and one geometric path.

Fresh document observations:
- `#summary`: text equals `LEAF SEAL`.
- `#letters`: text equals `JADE`.
- `#emblem path`: count equals `1`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Native initials maxlength5 default JADE, color #9b463f, motif leaf/circle/diamond default leaf (circle option visible as Moon). Input updates letters textContent or em dash if empty, fill chosen ink; motif change replaces emblem group with one fixed original geometric path, stroke ink width8 fill none. Summary uppercase motif + SEAL. Export serializes actual #seal SVG via XMLSerializer into court-decorative-seal.svg image/svg+xml; string Blob adds no trailing newline and temporary URL revoked. No real seal functionality, credential verification, external art or upload.

Fictional decorative emblem only; no official document/seal, impersonation, credentials, protected art, real identity or medical advice. Use invented initials.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
