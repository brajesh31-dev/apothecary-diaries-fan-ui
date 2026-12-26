# Using Witness Timeline

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Insert default minute390 then add a generic invented sample at minute540; undo latest then original new insertion.

Fresh document observations:
- `#summary`: text equals `3 EVENTS`.
- `#events .event`: count equals `3`.
- `#undo`: disabled equals `True`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Local list starts with three invented records at minutes450,540,660 and increasing IDs1–3. Insert trims nonempty event name; validates nonblank integer minute0–1439. Accepted insertion appends new monotonic ID and tracks it in insertion stack; rendered sorted by minute then ID, not storage order. Undo removes most recently added ID even if sorted earlier, never initial records; disabled when stack empty. Row data-minute is model minute and clock text HH:MM. Duplicate description/time allowed. No reset, export, editing or actual time log.

Fictional scene timeline only, not real testimony, case evidence, actual scheduling or medical advice.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
