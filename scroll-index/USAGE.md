# Using Scroll Index

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

East shelf sorted by pages; first Silk dispatch, select Garden ledger, filter to West and note detail persists; reset clear.

Fresh document observations:
- `#summary`: text equals `5 SCROLLS`.
- `#detail`: text equals `Select a scroll.`.
- `#scrolls button`: count equals `5`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Five fixed invented records title/shelf/pages. Query lowercased title substring without trim, shelf All or exact East/West, conjunctive; sort filtered new array by title localeCompare or pages ascending. Draw named native buttons with data-pages. Selecting a button writes literal title · shelf · pages to detail and status; later query/filter/sort does not clear previously selected details even if hidden. Reset clears query/shelf, sets title sort and explicitly clears detail. No records, actual reading history, export or storage.

Invented stationery index, not actual private archive, reading records, case evidence, protected texts or external services.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
