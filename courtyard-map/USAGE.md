# Using Courtyard Map

Open the [standalone chapter](index.html) over loopback HTTP. The original scene gives fictional context; native actions and text expose actual state.

## Sample walkthrough

Default weight6; close Garden ->7; destination Garden -> disconnected; restore.

Fresh document observations:
- `#summary`: text equals `DISTANCE 6`.
- `#route`: text equals `Gate → Garden → Hall → Study · 6 units`.
- `#nodes circle`: count equals `5`.

Use the [fixture](tests/fixtures/scenario.json) to perform actual actions and compare after each step. Don't treat a picture or stale status as proof of state. Reload restores local model state.

## Correction and repetition

Fixed abstract graph five nodes Gate/Garden/Archive/Hall/Study, undirected positive model weights. Render computes shortest available path by repeatedly selecting remaining minimum-distance node, relaxing eligible incident edges; closed checkbox excludes edges touching Garden. Default Gate to Study via Garden/Hall total6; closed reroutes via Archive total7. Closed Garden as other endpoint is disconnected; same node remains zero-length path because its distance initialized zero (including closed Garden itself). Draw actual SVG edges/text, dashed closed routes, highlighted selected path and named endpoint circles; text path and total or No available route. Reset restores Gate/Study/open. No real map, location, routing service or live conditions.

Abstract invented palace graph only, no real-world route, evasion, actual location, security access or navigation safety.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
