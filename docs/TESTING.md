# Browser, artifact and package verification

The collection uses native browser controls and independent page state. Its existing source tests cover real operations rather than screenshot-only assertions. The development-only browser runtime is pinned and integrity-locked. Use an already available compatible browser/test runtime; if unavailable, report the blocker. Existing baseline source checks:

```sh
node tools/verify-source.cjs
node tools/verify-all.cjs
bash tools/verify-pack.sh
```

Source verification checks the 25-component catalog against the actual gallery array, manifest names, known HTML/CSS/JS entrypoints and unique original image hashes; original illustrated manifests must remain private, and production scripts must retain the local interaction boundary. The component suite checks each model at 930, 390, and 320 CSS pixels, including reduced motion at the smallest width, actual choice/undo actions, layout overflow, images, and user-triggered downloads. Gallery scenarios exercise the chapter search, category filters, embedded native interactions and correct resizing. The clean offline illustrated archive check verifies that each independently packaged component can actually install locally.

## Historical archive and Pages checks

The baseline neutral stage and artifact/root override were used for the v0.1.0 release. That format included neutral geometry and HTML, and its browser tests are historical evidence rather than proof of the proposed narrower candidate. The old stage and publisher are not new candidate instructions. Do not invoke old staging or publication during this deferred work.

The existing Pages builder assembles the illustrated gallery plus SEO metadata and sitemap. Source browser and built-artifact checks are separate from original-code-only archives. The [historical successful gallery run](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760962) and [historical locked audit](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760936) establish that revision's recorded result, not a permanent security guarantee or a new test run.

## New candidate verification (deferred)

When separately authorized, review the exact source revision and candidate allowlist for original JS/CSS, code-focused documents/license and necessary package metadata, with source-side type-only contracts describing actual native state. Exclude HTML, illustration files, neutral SVG replacement artwork, examples and unrelated source. Prepare local offline variants only under approved scope; static or package checks do not authorize registry calls.

For each clean offline consumer, verify exact installed JS and CSS resource paths, expected original bytes, and native interaction with separately authorized compatible test markup. The browser must not silently fall back to source runtime. Check model outcomes and local safe export content where actual tests exercise them. Keep source gallery, package archive and hosted deployment evidence separate.

The source tests cover model counts, selection, rejection, undo, page layout, image decoding, native input events and local downloads. Use invented inputs. Evidence and decorative scale examples are fictional model arithmetic, not real investigative or substance workflows. No actual dangerous substance, health or personal data should appear in fixtures.

Any failed or unavailable browser setup, invalid archive, unexpected path or rights concern is a blocker, not a passing result. Record exact revision, test status and limitations. See [packages](PACKAGES.md), [release](RELEASE.md), [accessibility](ACCESSIBILITY.md).


## Source-native and installed archive fixture checks

All 25 controls have independent source-derived native scenario fixtures and selector declarations. The shared runner executes them using silent native interactions at 930, 390 and 320 CSS pixels (smallest viewport requests reduced motion). Installed modes use actual offline archives in a temporary consumer with a matching standalone DOM and no decorative artwork; original JS/CSS byte checks prevent fallback to repository code. Source and installed cases are fictional local UI exercises only. The source-side declarations are not packaged. Test-only dependencies remain separate from the dependency-free runtime.


## Verified original-code GitHub preview

The [exact distribution inventory](STAGING-INVENTORY.md) records the 26 verified public GitHub package versions and 26 new named releases, all 78 attachment hashes/sizes and the 52 public npm archives prepared but not submitted. The 25 original controls and all earlier v0.1.0 package versions remain preserved. All source, installed-package, security and live Pages checks passed; the preview contains no illustrated HTML, artwork, media or newly generated type-side documentation.
