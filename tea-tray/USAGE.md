# Using Tea Tray

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Fill Slot2 with Jade, rotate: Slot3 Jade cup, count unchanged; clear all.

Fresh document observations:
- `#summary`: text equals `3/8 FILLED`.
- `#tray button`: count equals `8`.
- `#tray [data-item="empty"]`: count equals `5`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Eight cell array initially jade at1, paper at3, gold at5, remainder empty. Select jade/gold/paper/empty; native slot button replaces one token, redraw sets data-item and aria-label Slot N token name. Fixed contents counts for each token type and total nonempty/8. Rotate button ID random is deterministic tray.unshift(tray.pop()), moves last slot to first and all others forward exactly one position, not random. Clear empties all eight; no undo/export. No real tea handling or serving.

Fictional decorative cup/card tokens only, not food, drinks, substances, handling, cooking, animal or medical guidance.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
