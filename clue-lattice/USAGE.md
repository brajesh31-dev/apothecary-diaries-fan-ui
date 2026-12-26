# Using Clue Lattice

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Click Ribbon Garden twice to confirm, four neighboring exclusions, undo restores one excluded, reset then undo.

Fresh document observations:
- `#summary`: text equals `0 CONFIRMED`.
- `#matrix button`: count equals `9`.
- `#matrix [data-state="0"]`: count equals `9`.
- `#undo`: disabled equals `True`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Nine state values 0 unknown, 1 excluded, 2 confirmed, starting all0. Native cell click snapshots full board then cycles (value+1)%3. A newly confirmed cell sets every other cell in the same row or column to excluded, including any previously confirmed one there. Cycling a confirmed cell to unknown does not restore former exclusions; only Undo replaces full previous snapshot. Reset snapshots current board and clears all; Undo disabled without history. Summary number of confirmed cells, not proof of a solved mystery. Generated labels combine object, location and state; no solver or external evidence.

Abstract invented label puzzle only; not evidence analysis of real people, diagnosis, medicine or investigation.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
