# Browser, artifact and package verification

The collection uses native browser controls and independent page state. Its existing source tests cover real operations rather than screenshot-only assertions. The development-only browser runtime is pinned and integrity-locked; install it from the root without lifecycle scripts:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
node tools/verify-source.cjs
node tools/verify-all.cjs
bash tools/verify-pack.sh
```

Source verification checks the 25-component catalog against the actual gallery array, manifest names, known HTML/CSS/JS entrypoints and unique original image hashes; original illustrated manifests must remain private, and production scripts must retain the local interaction boundary. The component suite checks each model at 930, 390, and 320 CSS pixels, including reduced motion at the smallest width, actual choice/undo actions, layout overflow, images, and user-triggered downloads. Gallery scenarios exercise the chapter search, category filters, embedded native interactions and correct resizing. The clean offline illustrated archive check verifies that each independently packaged component can actually install locally.

The neutral and built artifact versions use the same existing assertions and explicit root override:

```sh
node tools/stage-code-packages.cjs dist/code-only
COMPONENT_ROOT="$PWD/dist/code-only/staged" node tools/verify-all.cjs
node tools/build-pages.cjs _site
COMPONENT_ROOT="$PWD/_site" node tools/verify-all.cjs
npm audit --prefix tools/test-runtime --package-lock-only --ignore-scripts --audit-level=low
```

The original and neutral editions must preserve text outputs, actual local state and download behavior, not pixel-identical artwork. Image decoding and SVG MIME type are explicitly checked. Use an empty build or staging folder and never reuse a failed artifact for publication. The [actual successful gallery run](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760962) verified all three roots plus packaging; the [read-only audit](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760936) passed with the locked dependency files. A later code change requires fresh verification; this record is not a permanent guarantee.
