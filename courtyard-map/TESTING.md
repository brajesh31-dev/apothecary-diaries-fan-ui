# Testing — Courtyard Map

Existing [browser suite](../tools/test-components.cjs) tests standalone 930/390/320 CSS-pixel pages, narrowest reduced motion, actual image decode, overflow, native actions and page errors. With its existing configured Playwright runtime, from full source repository root:

```sh
TEST_ONLY=courtyard-map node tools/test-components.cjs
```

No browser execution is claimed for this local documentation pass. Record commit, viewport, actual result and limitations. The [fixture](tests/fixtures/scenario.json) gives source-derived initial/step assertions; runner integration and hosted execution are separate.

## Actual and proposed checks

Existing tests 6→7→No available→6. Add same node 0, closed same Garden special case, reverse route, all labels/line highlights, no real-world navigation.

## Model details to guard

Fixed abstract graph five nodes Gate/Garden/Archive/Hall/Study, undirected positive model weights. Render computes shortest available path by repeatedly selecting remaining minimum-distance node, relaxing eligible incident edges; closed checkbox excludes edges touching Garden. Default Gate to Study via Garden/Hall total6; closed reroutes via Archive total7. Closed Garden as other endpoint is disconnected; same node remains zero-length path because its distance initialized zero (including closed Garden itself). Draw actual SVG edges/text, dashed closed routes, highlighted selected path and named endpoint circles; text path and total or No available route. Reset restores Gate/Study/open. No real map, location, routing service or live conditions.

Use real native events and outputs; preserve original source and art. Historical v0.1.0 neutral release, local illustrated source archive, v0.1.1 code-only candidate and actual deployed Pages are separate verification gates. No public npm submission, audio playback, real-world harmful data or guidance.
