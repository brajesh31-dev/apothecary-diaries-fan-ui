# Using Evidence Desk

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Search silk, pin Silk ribbon, enable only-pinned and reset filters. All six return and pin remains.

Fresh document observations:
- `#summary`: text equals `6 / 6 CLUES`.
- `#clues .card`: count equals `6`.
- `#pinned`: text equals `TRAY · No pins`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Six immutable invented clue label/source records. Query is case-insensitive name substring, not source text and not trimmed. Source select All or exact Garden/Hall/Archive, and only-pinned checkbox intersect with query. Pins stored as original record index Set independent of visible filters. Pin toggles membership; drawn cards use aria-pressed and same Pin label in both states, tray lists pinned names in insertion order or No pins. Reset clears query/source/only but preserves pin Set. Rebuilt cards can replace focused Pin node. No persistence, real case data, export or adjudication.

Invented craft objects and case labels only; no real investigation, people, medical/substance or harmful advice.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
