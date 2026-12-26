# Lantern Queue: embedding and distribution

Serve the original edition using a local static server (loopback). To use the independent chapter, open `/lantern-queue/index.html` from that origin; keep original script deferred and relative CSS/art paths. The script uses document-wide selectors rather than a root scope or reusable registration API. Embed the complete same-origin page in an iframe if multiple controls share an application. Native field updates must dispatch the real event listed in [API](API.md); no cross-origin messaging API exists. Do not merge two copies of markup with duplicate IDs. The [contract](contracts/component.json) inventories declared controls; dynamic output descriptions are in API.

Source-specific integration boundary: Priority first then ticket ID. Undo reinserts and re-sorts; don't assume front if higher priority exists. No guard inside raw Serve/Undo beyond disabled UI, do not bypass. No real priority service.

Manifest name `@brajesh31-dev/apothecary-lantern-queue` version `0.1.0`. This baseline manifest includes assets/ and is **not** a verified public code-only package. Source gallery HTML references [the fan-inspired WebP](assets/lantern-queue.webp); its runtime does not load that illustration. MIT covers original software, not artwork or anime IP. The verified separate v0.1.1 code-only archive does exclude original raster fan art and HTML, preserve exact original JS/CSS and verify archive files with a supplied compatible host before publication. No public npm submission is instructed.

The exact v0.1.1 GitHub Packages archive is verified public; use normal registry authentication:

```sh
npm install @brajesh31-dev/apothecary-lantern-queue@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The v0.1.1 GitHub Packages version and release attachment are verified; public npm remains deferred. The historical source manifest has no automatic framework entrypoint. The verified separate v0.1.1 artifact preserves exact original JS/CSS and excludes the illustrated source HTML, images, examples and newly written declaration/contract/fixture docs unless independently reviewed later. Provide compatible standalone host DOM and independently authorized decoration. No runtime class or auto-mount export.

Verified GitHub Packages identity: `@brajesh31-dev/apothecary-lantern-queue@0.1.1`. See the [distribution inventory](../docs/STAGING-INVENTORY.md) for exact archives and hashes. Public npm staging remains deferred.
