# Evidence Desk

![Original unofficial illustrated Evidence Desk palace scene](assets/evidence-desk.webp)

Search fictional case evidence, filter its source, and pin a clue to the review tray.

**Chapter:** Evidence · Clue inventory. This is one independently usable, locally controlled document from the unofficial Apothecary Diaries Fan UI.

## Run this component

Open [live standalone demo](https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/evidence-desk/), or serve the source repository using loopback HTTP. The original document's HTML, CSS, JavaScript, and art are in this folder; it requires no production JavaScript dependencies. Keep assets beside the entrypoint.

## Worked interaction

Type silk in #query, observe exactly one clue, activate Pin Silk ribbon, enable #only, then Reset filters restores all six cards; the pin tray remains independent of filter choices.

## State and integration contract

Filter inputs change only which evidence cards render; pin membership belongs to the local model, not the query string. Observable DOM: `#query, #source, #only, #clues, #pinned`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

The selectors identify real outputs or native controls in this component's standalone document; do not inject its existing script into a shared host DOM. For independent instances, use a separate document or iframe pointed at the installed folder's `index.html` with a meaningful iframe title. A reset or undo must update the visible state and actual model together; refreshing the component creates a new page-local instance. Keyboard users should be able to focus and activate native controls without using the image itself as an input.

## Local illustrated source archive

From the root of the source repository:

```sh
npm pack ./evidence-desk --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-evidence-desk-0.1.0.tgz --ignore-scripts
```

The illustrated source manifest is intentionally private. The [public neutral code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-evidence-desk) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact code-only version:

```sh
npm install @brajesh31-dev/apothecary-evidence-desk@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The [code-only release](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/releases/tag/v0.1.0) also provides the neutral tarball and SHA256SUMS. The automatically generated repository source archives contain illustrated source, not the verified code-only release attachments. Never publish the illustrated local archive to a registry. The main-branch guide is maintained separately from the immutable published version.

## QA

From the source repository root, use the integrity-locked Playwright test runtime and the existing dedicated chapter tests:

```sh
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
TEST_ONLY=evidence-desk node tools/test-components.cjs
```

These assertions exercise the real model with fictional inputs at 930, 390, and 320 CSS pixels; the smallest width checks reduced motion. Verify actual image loading and no horizontal overflow. A runtime or download failure is a failure, not a reason to weaken an assertion.

## License and boundaries

Original software MIT; original unofficial fan-inspired illustration and underlying anime property remain excluded. No real-world case records, medical advice or externally synchronized data. [Source catalog](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/blob/main/catalog.json) · [Design notes](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/blob/main/DESIGN.md) · [Security policy](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/blob/main/SECURITY.md) · [Contribution guide](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/blob/main/CONTRIBUTING.md).
