# Using Gift Ledger

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Add three Silk to fill cap12; undo to11; reset9; undo returns11.

Fresh document observations:
- `#summary`: text equals `9/12 SLOTS`.
- `#balance`: text equals `9 used · 3 free`.
- `#shelf .crate`: count equals `12`.
- `#undo`: disabled equals `True`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Three counts Silk4, Paper3, Jade2, total9 of cap12. Draw always twelve shelf crate elements, grouped by count with data-kind index or empty, text marks S/P/J, balance used/free and summary. Generated plus/minus disabled at shared cap or item zero; change handler also rejects invalid bounds. Accepted change snapshots complete vector; Reset snapshots then restores initial 4,3,2, not all zero. Undo restores last vector including reset, disabled empty history. No actual transactions, storage service or export.

Fictional decorative crate allocation only, no real inventory, payment, physical load, goods, substance or material safety.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
