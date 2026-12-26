# Testing — Garden Tiles

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=garden-tiles node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing one mirrored pair and undo. Add later mirror off, cream erases, clear undo, mirror preference not restored by history, exact painted count and label.

## Model details to guard

24 cells arranged 4 rows ×6, all zero cream. Color select1 jade,2 vermilion,3 gold,0 cream. Every tile click snapshots entire board; sets selected color and, if mirror checked (default), assigns matching horizontally reflected index within same row floor(i/6)*6+5-i%6. Mirror changes future tile edits, not existing state. Count nonzero only, cream is unpainted. Undo restores full board incl mirrored edit and disables at empty stack; Clear snapshots then zeros, undoable. Color/mirror preferences not included in snapshots. No real pattern export.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
