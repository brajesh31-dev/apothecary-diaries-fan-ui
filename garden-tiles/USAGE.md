# Using Garden Tiles

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Click Tile1 cream with default mirror -> Tile1/6 jade; Undo0; turn mirror off, color gold, paint one; Clear then Undo.

Fresh document observations:
- `#summary`: text equals `0 PAINTED`.
- `#tiles button`: count equals `24`.
- `#undo`: disabled equals `True`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

24 cells arranged 4 rows ×6, all zero cream. Color select1 jade,2 vermilion,3 gold,0 cream. Every tile click snapshots entire board; sets selected color and, if mirror checked (default), assigns matching horizontally reflected index within same row floor(i/6)*6+5-i%6. Mirror changes future tile edits, not existing state. Count nonzero only, cream is unpainted. Undo restores full board incl mirrored edit and disables at empty stack; Clear snapshots then zeros, undoable. Color/mirror preferences not included in snapshots. No real pattern export.

Fictional decorative mosaic geometry only; no real tile installation, building specification, protected art, materials or substances.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
