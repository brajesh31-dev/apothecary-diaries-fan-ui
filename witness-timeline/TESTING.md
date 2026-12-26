# Testing — Witness Timeline

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=witness-timeline node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing inserts minute390 and verifies sorted [390,450,540,660], undo3. Add 0/1439, duplicate minute ID ordering, invalid blank/fraction and LIFO independent of sorted order.

## Model details to guard

Local list starts with three invented records at minutes450,540,660 and increasing IDs1–3. Insert trims nonempty event name; validates nonblank integer minute0–1439. Accepted insertion appends new monotonic ID and tracks it in insertion stack; rendered sorted by minute then ID, not storage order. Undo removes most recently added ID even if sorted earlier, never initial records; disabled when stack empty. Row data-minute is model minute and clock text HH:MM. Duplicate description/time allowed. No reset, export, editing or actual time log.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
