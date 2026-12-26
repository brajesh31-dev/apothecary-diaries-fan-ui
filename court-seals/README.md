# Court Seals

![Original unofficial chapter illustration](assets/court-seals.webp)

Existing independent local Palace Mystery UI model in The Apothecary Diaries unofficial fan collection. Original fictional examples, not real medical, substance, poison or harmful advice.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual model and controls

Native initials maxlength5 default JADE, color #9b463f, motif leaf/circle/diamond default leaf (circle option visible as Moon). Input updates letters textContent or em dash if empty, fill chosen ink; motif change replaces emblem group with one fixed original geometric path, stroke ink width8 fill none. Summary uppercase motif + SEAL. Export serializes actual #seal SVG via XMLSerializer into court-decorative-seal.svg image/svg+xml; string Blob adds no trailing newline and temporary URL revoked. No real seal functionality, credential verification, external art or upload.

## Worked sample

Enter TEST, choose Diamond then empty initials, check em dash and one geometric path.

The [fixture](tests/fixtures/scenario.json) specifies native interactive actions and expected outputs grounded in existing source; no current browser PASS is asserted by this documentation. Reopening the standalone document restores fresh closure state. No custom element, runtime export or network service.

## Local source and code-only preview

```sh
npm pack ./court-seals --offline --ignore-scripts
```

Run from full repository root for the illustrated local source archive, including existing HTML/art. It is not the new v0.1.1 code-only artifact. Install the actual authorized tarball in a fresh local directory offline, with lifecycle scripts disabled.

The existing v0.1.0 release and historical neutral-source package are unchanged. The verified separate v0.1.1 preview is eligible exact original JS/CSS, with package metadata and original-software notices, no HTML, artwork, neutral replacement scene, source fixtures or applications. Types here are source-side developer declarations, not runtime APIs or guaranteed shipped files. Compatible authorized native markup is required. The public GitHub Packages v0.1.1 version is verified; use normal package authentication:

```sh
npm install @brajesh31-dev/apothecary-court-seals@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This version is verified in GitHub Packages; public npm submission is deferred.

## Boundaries and accessibility

Fictional decorative emblem only; no official document/seal, impersonation, credentials, protected art, real identity or medical advice. Use invented initials.

Native labelled text/select/color and actual readable SVG text/summary independent of color. Review empty initials, focus, contrast manually. The SVG is decorative, not authority certification; check text equivalent and export action keyboard.

Original illustrated source and license remain intact. MIT applies to original software only, not anime IP or artwork. No affiliation or official materials.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-court-seals@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
