# Testing — Evidence Desk

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=evidence-desk node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing test searches silk, pins, checks only, resets to six. Add incompatible source filter, reset retains pins, remove while only, leading/trailing whitespace behavior and keyboard focus.

## Model details to guard

Six immutable invented clue label/source records. Query is case-insensitive name substring, not source text and not trimmed. Source select All or exact Garden/Hall/Archive, and only-pinned checkbox intersect with query. Pins stored as original record index Set independent of visible filters. Pin toggles membership; drawn cards use aria-pressed and same Pin label in both states, tray lists pinned names in insertion order or No pins. Reset clears query/source/only but preserves pin Set. Rebuilt cards can replace focused Pin node. No persistence, real case data, export or adjudication.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
