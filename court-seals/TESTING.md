# Testing — Court Seals

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=court-seals node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing tests change initial TEST and diamond path, read actual downloaded SVG TEST. Add empty text, color stroke/fill, three motifs and inspect export markup (not external image), no generated protected art.

## Model details to guard

Native initials maxlength5 default JADE, color #9b463f, motif leaf/circle/diamond default leaf (circle option visible as Moon). Input updates letters textContent or em dash if empty, fill chosen ink; motif change replaces emblem group with one fixed original geometric path, stroke ink width8 fill none. Summary uppercase motif + SEAL. Export serializes actual #seal SVG via XMLSerializer into court-decorative-seal.svg image/svg+xml; string Blob adds no trailing newline and temporary URL revoked. No real seal functionality, credential verification, external art or upload.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
