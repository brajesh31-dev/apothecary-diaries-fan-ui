# Evidence Desk

![Original unofficial chapter illustration](assets/evidence-desk.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Six immutable invented clue label/source records. Query is case-insensitive name substring, not source text and not trimmed. Source select All or exact Garden/Hall/Archive, and only-pinned checkbox intersect with query. Pins stored as original record index Set independent of visible filters. Pin toggles membership; drawn cards use aria-pressed and same Pin label in both states, tray lists pinned names in insertion order or No pins. Reset clears query/source/only but preserves pin Set. Rebuilt cards can replace focused Pin node. No persistence, real case data, export or adjudication.

## Worked sample

Search silk, pin Silk ribbon, enable only-pinned and reset filters. All six return and pin remains.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./evidence-desk --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-evidence-desk@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Invented craft objects and case labels only; no real investigation, people, medical/substance or harmful advice.

Labelled search, native source select/checkbox and named Pin buttons, aria-pressed. Visible tray list and count independent of art. Rebuild can remove focused card, and unpin while only-pinned hides it; inspect focus. Role=status reflects updates.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-evidence-desk@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
