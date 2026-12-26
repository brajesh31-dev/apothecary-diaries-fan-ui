# The Apothecary Diaries — unofficial fan UI

![Original unofficial palace mystery manga-inspired cover](art/palace-cover.webp)

**25 independently interactive browser controls · native HTML/CSS/JavaScript · 26 original illustrated assets · local state, no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/) · [Component catalog](catalog.json) · [Design](DESIGN.md)

## Contents

- [Gallery](#gallery)
- [Chapters](#chapters)
- [Local installation and safe distribution](#local-installation-and-safe-distribution)
- [Discoverability and verified deployment](#discoverability-and-verified-deployment)
- [Architecture and instance isolation](#architecture-and-instance-isolation)
- [Worked component recipes](#worked-component-recipes)
- [Accessibility and visual language](#accessibility-and-visual-language)
- [Verification and maintenance](#verification-and-maintenance)
- [Security and project boundaries](#security-and-project-boundaries)
- [Integration and evidence boundaries](#integration-and-evidence-boundaries)
- [Engineering handbook](#engineering-handbook)


25 independent functional palace-mystery UI components, inspired by the series and its historical court mystery atmosphere. This is an unofficial fan project, not endorsed or affiliated with any anime rights holders. Original fan-inspired art was generated for this project; no official frames, logos, manga scans, or external asset requests. MIT applies to original software, not anime IP or third-party artwork. No medical, substance, poison or real-world harmful advice. All model records are invented.

## Gallery
https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/

## Chapters
- [Evidence Desk](evidence-desk/): Search fictional case evidence, filter its source, and pin a clue to the review tray.
- [Witness Timeline](witness-timeline/): Insert fictional witness events, sort by actual time, and reverse the most recent addition.
- [Clue Lattice](clue-lattice/): Cycle a fictional 3×3 association matrix through unknown, excluded, and confirmed; undo or reset marks.
- [Court Seals](court-seals/): Personalize a decorative fictional court seal with initials and geometric emblem; export the actual SVG.
- [Silk Palette](silk-palette/): Blend two digital silk colors in a real RGB interpolation and export the selected palette values.
- [Courtyard Map](courtyard-map/): Choose two fictional palace areas, close garden paths, and find the shortest available route on a miniature map.
- [Gift Ledger](gift-ledger/): Allocate decorated fictional gift crates within a shared 12-slot storage capacity.
- [Lantern Hours](lantern-hours/): Read a fictional palace clock, shift its time by selectable quarter-hour steps, and observe calendar-day wrapping.
- [Message Fold](message-fold/): Experiment with a toy Caesar shift on Latin letters, preserving punctuation and case. Decode the same text with a reversible setting.
- [Scroll Index](scroll-index/): Browse invented palace archive scrolls by title, shelf and page count; choose a scroll to reveal its recorded details.
- [Garden Tiles](garden-tiles/): Arrange a small decorative tile mosaic with a working mirror mode and undo full tile edits.
- [Moon Window](moon-window/): Slide a normalized moon-cycle model to calculate illumination and draw its matching visible light geometry.
- [Tea Tray](tea-tray/): Arrange decorative cup and paper tokens on a fictional serving tray, with real empty slots and clearing.
- [Chamber Roster](chamber-roster/): Allocate fictional attendants into three palace rooms with exact occupancy limits and reversible releases.
- [Paper Measure](paper-measure/): Set fictional paper width, locked aspect ratio and border margins to see the exact printable area in a scaled diagram.
- [Festival Banner](festival-banner/): Draw a fictional palace festival banner using repeat count, motif and color controls; download its exact vector artwork.
- [Ink Comparison](ink-comparison/): Compare digital ink and paper colors using the actual WCAG contrast ratio and inspect a live type specimen.
- [Lantern Queue](lantern-queue/): Add fictional paper tickets, serve the priority-aware FIFO queue, and undo the most recent service.
- [Courtyard Appointments](courtyard-appointments/): Enter a model appointment and detect actual interval conflicts against a fictional palace schedule.
- [Case Notes](case-notes/): Create, edit, search, delete and restore original fictional case notes, then export the current text locally.
- [Scroll Bookmark](scroll-bookmark/): Move an actual model bookmark through a fictional manuscript, save a page and restore it in this session.
- [Jade Beads](jade-beads/): Move jade bead counters for ones, tens and hundreds to calculate an actual three-digit place-value total.
- [Room Inspection](room-inspection/): Inspect a fictional room by completing a set of independent decorative inventory checks and exporting an exact checklist state.
- [Evidence Scale](evidence-scale/): Compare fictional decorative block weights on a responsive balance beam with exact model-unit differences.
- [Letter Press](letter-press/): Compose a fictional court letter and apply live typography settings, color and spacing; export matching CSS.

## Run locally
Use a loopback-only static server (e.g. `python3 -m http.server 8000 --bind 127.0.0.1`); open localhost:8000. Each directory has standalone HTML, CSS, JS, WebP, README, code license, and npm manifest. The source manifests describe full-source local inspection artifacts, not a registry edition. Do not submit prepared public npm archives while the owner has deferred that workflow. The historical v0.1.0 release and 26 public names remain distinct.

Browser tests use Playwright Chromium at 930, 390, and 320 pixels; npm archive tests install offline into independent temporary directories. The existing Pages workflow verifies source artifacts before deployment; verify any new run independently.

## Local installation and safe distribution

The source repository owns one complete gallery plus independent chapter folders. Clone the repository and start a loopback-only server:

```sh
git clone https://github.com/brajesh31-dev/apothecary-diaries-fan-ui.git
cd apothecary-diaries-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and use the chapter search, category buttons, embedded demo and standalone links. If working from a source archive, keep the relative folder tree intact. An independently installable local npm archive can be created with `npm pack . --offline --ignore-scripts` and installed without network dependencies. Source manifests are intentionally private because they contain original fan-inspired images; this prevents accidental registry publication, while permitting local pack and install. The historical v0.1.0 public edition used neutral geometric SVGs and HTML. The verified GitHub v0.1.1 preview instead includes audited original JavaScript/CSS only, necessary code-focused docs/license/metadata (type-only declarations remain in source), no HTML, source artwork, neutral artwork or generated SVG replacements. Both offline preparation and GitHub preview publication are verified; public npm submission has not occurred. The source gallery remains unchanged.

### Historical public release v0.1.0 (neutral-art/HTML edition)

The [verified public release](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/releases/tag/v0.1.0) contains 26 code-only `.tgz` archives, SHA256SUMS and package manifest. Each of the 25 independently usable components and the umbrella package was published to GitHub Packages, with exact artifact integrity verified by the [registry publishing workflow](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51746242368) and public visibility independently confirmed. The [historical umbrella package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-diaries-fan-ui) is identified by @brajesh31-dev/apothecary-diaries-fan-ui@0.1.0. The link records the existing historical package identity, not a request to authenticate, poll or submit to a registry now.

Historical source and neutral edition were tested for equivalent interactions using the prior artifact layout. The historical explicit release tarballs and checksums are immutable; GitHub automatic source archives contain illustrated source and are not software-only packages. The narrower v0.1.1 edition has separate exact-source verification.

### Verified v0.1.1 original-code-only GitHub preview

The verified format deliberately excludes component HTML, gallery files, original illustrations, replacement artwork and generated SVG placeholders. The eligible original JavaScript/CSS paths, code-focused documentation/license, necessary metadata are validated from the exact source baseline; newly written type-only declarations remain in source. SVG geometry created by an approved original runtime during ordinary local interaction is distinct from a bundled SVG asset; neither generated example output nor standalone artwork belongs in the artifact. All 25 native controls remain in the illustrated source gallery regardless of candidate eligibility. A candidate package is not a complete illustrated app and the old neutral-edition verification cannot be used as evidence of its readiness.

The builder produced three offline variants. GitHub Packages and 26 named original-code previews are verified; the 52 public npm archives are prepared but not submitted. Public npm staging and polling remain deferred. Read [package boundaries](docs/PACKAGES.md), [consumer integration](docs/INSTALLATION.md) and [release policy](docs/RELEASE.md).

## Discoverability and verified deployment

The [live gallery](https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/) exposes a canonical URL and accurate Open Graph/Twitter sharing metadata referencing its existing original cover. The Pages artifact has a [catalog-generated sitemap](https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/sitemap.xml) with 26 valid entries (root plus every chapter). Actual [source, package, neutral browser and built artifact CI](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760962) passed, as did [locked security audit](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51745760936). These are historical source/neutral-gallery verification references for that revision, not fresh evidence of a new deployment or of v0.1.1. They do not establish search indexing or ranking.

## Architecture and instance isolation

Each component's HTML declares native form controls and named output regions, its companion CSS owns the visual layout, and its JavaScript closure owns page-local state. The gallery embeds a component in a same-origin iframe, updates its title and standalone address, and resizes the preview to the component document. Use independent iframes for separate instances: these current source modules are standalone documents, not yet custom-element APIs. Avoid inserting their scripts into one shared DOM because selector IDs belong to each document. The existing JSON catalog documents exact slugs, entries, asset references and package names verified against the source manifests. It allows tools to query the actual collection without scraping descriptive prose.

## Worked component recipes

### Evidence Desk

![Original unofficial Evidence Desk palace scene](evidence-desk/assets/evidence-desk.webp)

**Evidence / Search and pin.** Search fictional case evidence, filter its source, and pin a clue to the review tray.

**Worked interaction:** Type silk in #query, observe exactly one clue, activate Pin Silk ribbon, enable #only, then Reset filters restores all six cards; the pin tray remains independent of filter choices.

**State contract:** Filter inputs change only which evidence cards render; pin membership belongs to the local model, not the query string. Observable DOM: `#query, #source, #only, #clues, #pinned`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](evidence-desk/) · [Local guide](evidence-desk/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./evidence-desk --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-evidence-desk-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-evidence-desk@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-evidence-desk@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-evidence-desk) · No illustrated source package may be published.

### Witness Timeline

![Original unofficial Witness Timeline palace scene](witness-timeline/assets/witness-timeline.webp)

**Evidence / Chronological insertion.** Insert fictional witness events, sort by actual time, and reverse the most recent addition.

**Worked interaction:** Insert event produces minute sequence 390, 450, 540, 660. Undo addition restores three entries.

**State contract:** Sort actual numeric time, not chronology of insertion; an undo removes the inserted record without invalidating ordering. Observable DOM: `.event[data-minute]`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](witness-timeline/) · [Local guide](witness-timeline/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./witness-timeline --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-witness-timeline-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-witness-timeline@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-witness-timeline@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-witness-timeline) · No illustrated source package may be published.

### Clue Lattice

![Original unofficial Clue Lattice palace scene](clue-lattice/assets/clue-lattice.webp)

**Evidence / Three-state matrix.** Cycle a fictional 3×3 association matrix through unknown, excluded, and confirmed; undo or reset marks.

**Worked interaction:** Activate Ribbon Garden: unknown and then Ribbon Garden: excluded; one confirmed cell appears. Undo mark returns prior state.

**State contract:** Unknown, excluded and confirmed are explicit states; text labels expose state rather than relying on color. Observable DOM: `[data-state], labeled matrix buttons`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](clue-lattice/) · [Local guide](clue-lattice/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./clue-lattice --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-clue-lattice-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-clue-lattice@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-clue-lattice@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-clue-lattice) · No illustrated source package may be published.

### Court Seals

![Original unofficial Court Seals palace scene](court-seals/assets/court-seals.webp)

**Design / Vector export.** Personalize a decorative fictional court seal with initials and geometric emblem; export the actual SVG.

**Worked interaction:** Enter TEST and select diamond; #letters reads TEST and the generated emblem path changes. Download decorative SVG contains TEST.

**State contract:** Decorative seal only, not an authentication token or official credential. Observable DOM: `#initials, #motif, #letters, #emblem path`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](court-seals/) · [Local guide](court-seals/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./court-seals --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-court-seals-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-court-seals@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-court-seals@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-court-seals) · No illustrated source package may be published.

### Silk Palette

![Original unofficial Silk Palette palace scene](silk-palette/assets/silk-palette.webp)

**Design / Color interpolation.** Blend two digital silk colors in a real RGB interpolation and export the selected palette values.

**Worked interaction:** Set #a to black, #b white, ratio 50; result #808080. Swapping colors keeps midpoint; downloaded JSON contains mix #808080.

**State contract:** Channel-wise interpolation is deterministic; swap respects the current proportion. Observable DOM: `#a, #b, #ratio, #hex`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](silk-palette/) · [Local guide](silk-palette/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./silk-palette --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-silk-palette-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-silk-palette@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-silk-palette@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-silk-palette) · No illustrated source package may be published.

### Courtyard Map

![Original unofficial Courtyard Map palace scene](courtyard-map/assets/courtyard-map.webp)

**Court logistics / Available map route.** Choose two fictional palace areas, close garden paths, and find the shortest available route on a miniature map.

**Worked interaction:** Initial route is 6 units. Closing a garden path gives 7 units; selecting Garden reports no available route, Restore route reinstates six units.

**State contract:** Graph route is fictional geometry and can be unreachable; no real navigation advice. Observable DOM: `#from, #to, #closed, #route`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](courtyard-map/) · [Local guide](courtyard-map/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./courtyard-map --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-courtyard-map-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-courtyard-map@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-courtyard-map@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-courtyard-map) · No illustrated source package may be published.

### Gift Ledger

![Original unofficial Gift Ledger palace scene](gift-ledger/assets/gift-ledger.webp)

**Court logistics / Capacity constraints.** Allocate decorated fictional gift crates within a shared 12-slot storage capacity.

**Worked interaction:** Initial 9 used · 3 free. Add Silk three times; 12 used · 0 free, later adding Paper disabled. Undo allocation restores 11 used.

**State contract:** The shared capacity limits every allocation choice, not just the selected crate. Observable DOM: `#balance, + Silk, + Paper, Undo allocation`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](gift-ledger/) · [Local guide](gift-ledger/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./gift-ledger --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-gift-ledger-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-gift-ledger@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-gift-ledger@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-gift-ledger) · No illustrated source package may be published.

### Lantern Hours

![Original unofficial Lantern Hours palace scene](lantern-hours/assets/lantern-hours.webp)

**Time & math / Day-wrap clock.** Read a fictional palace clock, shift its time by selectable quarter-hour steps, and observe calendar-day wrapping.

**Worked interaction:** Initial 00:30 · next day. Set 00:15, shift -60; 23:15 · previous day, minute hand rotates to match.

**State contract:** Local arithmetic wraps the day, with label and drawn hands both reflecting the result. Observable DOM: `#time, #shift, #readout, #minute-hand`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](lantern-hours/) · [Local guide](lantern-hours/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./lantern-hours --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-lantern-hours-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-lantern-hours@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-lantern-hours@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-lantern-hours) · No illustrated source package may be published.

### Message Fold

![Original unofficial Message Fold palace scene](message-fold/assets/message-fold.webp)

**Reading & records / Educational reversible substitution.** Experiment with a toy Caesar shift on Latin letters, preserving punctuation and case. Decode the same text with a reversible setting.

**Worked interaction:** Default output Mdgh dw gdzq. Use output as input restores Jade at dawn.; downloaded toy-cipher.txt contains restored message.

**State contract:** A toy alphabet rotation is not cryptographic protection for private information. Observable DOM: `#output, Use output as input`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](message-fold/) · [Local guide](message-fold/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./message-fold --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-message-fold-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-message-fold@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-message-fold@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-message-fold) · No illustrated source package may be published.

### Scroll Index

![Original unofficial Scroll Index palace scene](scroll-index/assets/scroll-index.webp)

**Reading & records / Sorted archive selection.** Browse invented palace archive scrolls by title, shelf and page count; choose a scroll to reveal its recorded details.

**Worked interaction:** Choose East and pages; visible titles become Silk dispatch, Garden ledger, Moon record. Select Garden ledger, detail shows 42 pages.

**State contract:** Filtering and sorting preserve the identity of the selected record. Observable DOM: `#shelf, #sort, #scrolls, #detail`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](scroll-index/) · [Local guide](scroll-index/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./scroll-index --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-scroll-index-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-scroll-index@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-scroll-index@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-scroll-index) · No illustrated source package may be published.

### Garden Tiles

![Original unofficial Garden Tiles palace scene](garden-tiles/assets/garden-tiles.webp)

**Design / Mirrored tile editing.** Arrange a small decorative tile mosaic with a working mirror mode and undo full tile edits.

**Worked interaction:** Activate Tile 1 cream; two cells change to palette index 1. Undo removes both changes as one operation.

**State contract:** Mirror pairs are a single edit; the undo unit matches the user's gesture. Observable DOM: `[data-color], named tile buttons`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](garden-tiles/) · [Local guide](garden-tiles/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./garden-tiles --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-garden-tiles-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-garden-tiles@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-garden-tiles@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-garden-tiles) · No illustrated source package may be published.

### Moon Window

![Original unofficial Moon Window palace scene](moon-window/assets/moon-window.webp)

**Time & math / Lunar illustration.** Slide a normalized moon-cycle model to calculate illumination and draw its matching visible light geometry.

**Worked interaction:** Initial light 50.0%. Choose Full to reveal 100.0% and matching SVG path; New clears the path.

**State contract:** This is a decorative normalized phase model, not an astronomical prediction. Observable DOM: `#lit, #light, Full and New controls`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](moon-window/) · [Local guide](moon-window/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./moon-window --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-moon-window-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-moon-window@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-moon-window@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-moon-window) · No illustrated source package may be published.

### Tea Tray

![Original unofficial Tea Tray palace scene](tea-tray/assets/tea-tray.webp)

**Court logistics / Spatial token rotation.** Arrange decorative cup and paper tokens on a fictional serving tray, with real empty slots and clearing.

**Worked interaction:** Choose Slot 2 Empty; two jade tokens now visible. Rotate tray clockwise moves one to Slot 3 Jade cup. Clear all restores eight empty slots.

**State contract:** Rotation preserves individual slot contents and changes positions as a single action. Observable DOM: `[data-item], named slot buttons`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](tea-tray/) · [Local guide](tea-tray/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./tea-tray --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-tea-tray-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-tea-tray@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-tea-tray@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-tea-tray) · No illustrated source package may be published.

### Chamber Roster

![Original unofficial Chamber Roster palace scene](chamber-roster/assets/chamber-roster.webp)

**Court logistics / Room capacity and restore.** Allocate fictional attendants into three palace rooms with exact occupancy limits and reversible releases.

**Worked interaction:** Assign an attendant, summary becomes 3/7. Add another to the same room for Room full; release Lantern bearer and Undo release restores that row.

**State contract:** Limits belong to each fictional room; restore reverses the selected release. Observable DOM: `#summary, #name, #status, named release controls`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](chamber-roster/) · [Local guide](chamber-roster/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./chamber-roster --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-chamber-roster-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-chamber-roster@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-chamber-roster@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-chamber-roster) · No illustrated source package may be published.

### Paper Measure

![Original unofficial Paper Measure palace scene](paper-measure/assets/paper-measure.webp)

**Time & math / Printable geometry.** Set fictional paper width, locked aspect ratio and border margins to see the exact printable area in a scaled diagram.

**Worked interaction:** Set width 200, ratio 0.5, margin 10: output 180.0 × 80.0 mm · 14400.0 mm². Diagram scales proportionally.

**State contract:** Width and area are a simple geometric model with independent printable inset. Observable DOM: `#width, #ratio, #margin, #area, #inner`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](paper-measure/) · [Local guide](paper-measure/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./paper-measure --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-paper-measure-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-paper-measure@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-paper-measure@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-paper-measure) · No illustrated source package may be published.

### Festival Banner

![Original unofficial Festival Banner palace scene](festival-banner/assets/festival-banner.webp)

**Design / Repeated ornament export.** Draw a fictional palace festival banner using repeat count, motif and color controls; download its exact vector artwork.

**Worked interaction:** Set repeat five and flower motif; five motif groups and thirty circles appear, exported SVG contains PALACE FESTIVAL.

**State contract:** Decorative vector is built from local shapes; export matches model parameters. Observable DOM: `#repeat, #shape, #motifs`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](festival-banner/) · [Local guide](festival-banner/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./festival-banner --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-festival-banner-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-festival-banner@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-festival-banner@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-festival-banner) · No illustrated source package may be published.

### Ink Comparison

![Original unofficial Ink Comparison palace scene](ink-comparison/assets/ink-comparison.webp)

**Design / Contrast check.** Compare digital ink and paper colors using the actual WCAG contrast ratio and inspect a live type specimen.

**Worked interaction:** Black and white gives 21.00:1. Swapping preserves ratio; setting both black gives 1.00:1.

**State contract:** Ratio is mathematical and does not certify whole application accessibility. Observable DOM: `#ink, #ratio, Swap ink and paper`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](ink-comparison/) · [Local guide](ink-comparison/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./ink-comparison --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-ink-comparison-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-ink-comparison@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-ink-comparison@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-ink-comparison) · No illustrated source package may be published.

### Lantern Queue

![Original unofficial Lantern Queue palace scene](lantern-queue/assets/lantern-queue.webp)

**Court logistics / Priority queue.** Add fictional paper tickets, serve the priority-aware FIFO queue, and undo the most recent service.

**Worked interaction:** Add priority 1 ticket. Next is Garden guest; serving advances to Hall guest, Undo service restores Garden guest.

**State contract:** Priority and chronological queue rules are distinct; undo returns the precise served item. Observable DOM: `#priority, #next-ticket, Serve next`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](lantern-queue/) · [Local guide](lantern-queue/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./lantern-queue --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-lantern-queue-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-lantern-queue@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-lantern-queue@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-lantern-queue) · No illustrated source package may be published.

### Courtyard Appointments

![Original unofficial Courtyard Appointments palace scene](courtyard-appointments/assets/courtyard-appointments.webp)

**Court logistics / Interval overlaps.** Enter a model appointment and detect actual interval conflicts against a fictional palace schedule.

**Worked interaction:** Initial conflicts list Archive review and Garden inspection. Set 12:00–13:00 yields No conflicts.; 12:00–11:00 yields End must follow.

**State contract:** A reversed interval is invalid, not an empty successful reservation. Observable DOM: `#start, #end, #conflicts`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](courtyard-appointments/) · [Local guide](courtyard-appointments/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./courtyard-appointments --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-courtyard-appointments-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-courtyard-appointments@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-courtyard-appointments@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-courtyard-appointments) · No illustrated source package may be published.

### Case Notes

![Original unofficial Case Notes palace scene](case-notes/assets/case-notes.webp)

**Reading & records / Stateful editing and export.** Create, edit, search, delete and restore original fictional case notes, then export the current text locally.

**Worked interaction:** Add note, Edit 2, enter Edited local text, Save edit, Delete 2, Undo deletion. Download contains Edited local text.

**State contract:** Identity survives editing and restoration; export reflects actual current records. Observable DOM: `#notes, #body, named edit/delete buttons`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](case-notes/) · [Local guide](case-notes/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./case-notes --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-case-notes-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-case-notes@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-case-notes@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-case-notes) · No illustrated source package may be published.

### Scroll Bookmark

![Original unofficial Scroll Bookmark palace scene](scroll-bookmark/assets/scroll-bookmark.webp)

**Reading & records / Explicit reading mark.** Move an actual model bookmark through a fictional manuscript, save a page and restore it in this session.

**Worked interaction:** Total 200, page 50 shows 25.0% READ. Save mark, change page 100, Restore mark resets 50; JSON contains total 200/page 50.

**State contract:** Saved state is limited to the page session, not external storage or account sync. Observable DOM: `#total, #page, #summary`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](scroll-bookmark/) · [Local guide](scroll-bookmark/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./scroll-bookmark --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-scroll-bookmark-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-scroll-bookmark@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-scroll-bookmark@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-scroll-bookmark) · No illustrated source package may be published.

### Jade Beads

![Original unofficial Jade Beads palace scene](jade-beads/assets/jade-beads.webp)

**Time & math / Place-value carry.** Move jade bead counters for ones, tens and hundreds to calculate an actual three-digit place-value total.

**Worked interaction:** Initial 123. Increment Ones six times to 129; Add one with carry gives 130; Clear beads removes all active beads.

**State contract:** Carry changes the place-value model, labels and bead marks together. Observable DOM: `#number, .bead[data-active], Add one with carry`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](jade-beads/) · [Local guide](jade-beads/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./jade-beads --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-jade-beads-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-jade-beads@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-jade-beads@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-jade-beads) · No illustrated source package may be published.

### Room Inspection

![Original unofficial Room Inspection palace scene](room-inspection/assets/room-inspection.webp)

**Evidence / Independent checklist flags.** Inspect a fictional room by completing a set of independent decorative inventory checks and exporting an exact checklist state.

**Worked interaction:** Check Scroll count, 1/6 CHECKED. Complete all sets progress to 1; exported JSON contains all checked values, Clear checks sets progress 0.

**State contract:** Checklist records local fictional checks, not real safety or inspection certification. Observable DOM: `#summary, #progress, labeled checkboxes`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](room-inspection/) · [Local guide](room-inspection/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./room-inspection --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-room-inspection-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-room-inspection@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-room-inspection@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-room-inspection) · No illustrated source package may be published.

### Evidence Scale

![Original unofficial Evidence Scale palace scene](evidence-scale/assets/evidence-scale.webp)

**Time & math / Balanced visual geometry.** Compare fictional decorative block weights on a responsive balance beam with exact model-unit differences.

**Worked interaction:** Initial Left heavier by 1. Swap sides reports Right heavier by 1 and three right blocks; Balance equal resets beam rotate to zero.

**State contract:** Decorative model units and beam visual agree; not a real measuring instrument. Observable DOM: `#difference, #right-blocks, #beam`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](evidence-scale/) · [Local guide](evidence-scale/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./evidence-scale --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-evidence-scale-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-evidence-scale@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-evidence-scale@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-evidence-scale) · No illustrated source package may be published.

### Letter Press

![Original unofficial Letter Press palace scene](letter-press/assets/letter-press.webp)

**Design / Live type specimen and CSS.** Compose a fictional court letter and apply live typography settings, color and spacing; export matching CSS.

**Worked interaction:** Set size 26, spacing 20 and Arial; computed 26px and 52px line height. Download CSS contains font-size: 26px; line-height: 2.

**State contract:** Only fixed stylesheet values and fictional letter text; export reflects current choices. Observable DOM: `#size, #spacing, #font, #letter`. This recipe is grounded in the existing real browser assertions, not a proposed future behavior.

[Standalone source](letter-press/) · [Local guide](letter-press/README.md)

Legacy full-source offline inspection commands (historical; include artwork, not the new v0.1.1 preview):

```sh
npm pack ./letter-press --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-apothecary-letter-press-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 neutral-edition identity: `@brajesh31-dev/apothecary-letter-press@0.1.0`. Verified original-code GitHub preview: `@brajesh31-dev/apothecary-letter-press@0.1.1`. This records the existing package, not the v0.1.1 code-only preview.

[Historical v0.1.0 package](https://github.com/users/brajesh31-dev/packages/npm/package/apothecary-letter-press) · No illustrated source package may be published.

## Accessibility and visual language

Cream paper, dark jade lacquer, vermilion accents and antique gold give the collection a court-mystery anthology feel. The live models use actual labels and updates: a mirrored tile grid changes two related cells; a miniature clock changes its visible hands and day label; a seal or banner alters local SVG geometry; and a route changes its path distance rather than only its color. Text output constitutes the observable contract. Keyboard focus remains meaningful on native inputs and buttons. Where a redraw destroys old nodes, check the next focus target independently. Image alt text describes the original unofficial scene and is supplementary, not the only indication of control state. At narrow widths, verify the illustration decodes and the document does not overflow horizontally. The test harness exercises 930, 390 and 320 CSS pixels, with reduced motion at 320. These checks are helpful evidence, not a comprehensive accessibility certification.

## Verification and maintenance

Run the existing real browser suite and clean archive verification. The browser test runtime depends on a pinned Playwright version and Chromium shell; no production package carries it. Where the runtime is already installed, use:

```sh
export PLAYWRIGHT_MODULE=/absolute/path/to/playwright
node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The component suite tests three widths, actual DOM events, computed geometry, focus-compatible native controls, user-triggered download filenames and payloads, image decoding, page errors and overflow. The gallery suite tests category filtering, search, standalone URL, nested live interaction, preview height and response errors. Package installation tests use a new temporary cache and local archives. A failed browser installation or security audit is a blocker rather than a passing result. Verify the current Pages workflow before marking a new deployment live. Preserve independently functioning behavior and test coverage when updating artwork, source or component names. Each genuine change belongs in one file commit on main or in a reviewed contributor fork; do not manufacture cosmetic commits or bypass branch protections.

## Security and project boundaries

The source is an unofficial decorative and educational project. All example records are fictional and page-local. Do not enter real names, credentials, private correspondence, evidence or personal health information. Download actions create local files only when invoked, and do not send records to third parties. Toy ciphers are not security tools, and mathematical models do not constitute medical, legal, investigative, safety or real-world operational advice. Do not use this collection to model actual harmful substances or dangerous activity. Report vulnerabilities privately to the maintainer, with a source revision, reproduction in fictional inputs, browser and impact; do not publish exploit details or secrets. Keep the original software MIT license and rightsholder exclusions intact. The illustrated source gallery's search metadata may describe the fan project accurately, but proposed v0.1.1 packages must omit all source HTML, artwork, generated SVG replacements, gallery-only metadata and unauthorized content.

Read the [design notes](DESIGN.md), [security policy](SECURITY.md) and [contribution guide](CONTRIBUTING.md). Search discovery is not a promise of indexing or ranking. Release availability and package visibility are independently verified, never inferred from the source manifest or CI test status.


## Integration and evidence boundaries

The visual source is a fictional court-themed anthology, not a diagnosis or treatment tool. Palace props, quantities, clue relationships, map routes, timing, decorative weights and pigment values exist only in invented local models. Keep them independent of medical decisions, substance preparation, harmful procedures, real evidence handling and confidential records. Ink Contrast calculates a color contrast number for text; it does not establish accessibility compliance. Courtyard Map applies a model graph and shortest-route logic to invented locations, not guidance for navigating a real site. Evidence Scale compares decorative model blocks only; it is not an instrument for measuring real materials.

The chapter script is an immediately invoked document-level script with no exported JavaScript factory or custom element runtime, no CustomEvent detail interface in the baseline. The source-side type declarations describe native inputs, DOM outputs and real fixture observations; do not create a false runtime API. A consumer must provide compatible native markup, load the script after required IDs exist, and avoid duplicating document IDs. One source iframe per instance is the existing reliable model.

```mermaid
flowchart LR
  A[Searchable gallery] --> B[Local chapter iframe]
  A --> C[Standalone document]
  B --> D[Native input and button handlers]
  C --> D
  D --> E[Local model or calculation]
  E --> F[Text, CSS and SVG feedback]
  E --> G[Authored local download]
  H[Original gallery art] --> B
```

The gallery's same-origin artwork is an existing source visual, not a prerequisite for every local model's logic and not part of candidate code archives. In the verified package tests, separately authorized source HTML/art may serve as fixtures but the loaded runtime must be the installed JS/CSS from the exact package path; a source-runtime fallback must fail the provenance test. Compare actual response bytes and authored model state. Verify artifact contents, license boundary, version and actual tests before making any availability claim. For a source-only fixture, run the chapter's real native actions without implying a package test was executed.

## Engineering handbook

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Standalone DOM lifecycle, model categories, gallery and file boundary |
| [Accessibility](docs/ACCESSIBILITY.md) | Native keyboard, focus, reduced motion, responsive and status review |
| [Installation](docs/INSTALLATION.md) | Authorized source setup and compatible host markup, no registry dependency |
| [Package editions](docs/PACKAGES.md) | Historical neutral-art v0.1.0 versus verified original-code-only v0.1.1 |
| [Testing](docs/TESTING.md) | Existing source test suite and separate candidate provenance gate |
| [Release](docs/RELEASE.md) | Preserve historical tags/archives, separate exact candidate evidence |
| [Security](SECURITY.md) and [Privacy](PRIVACY.md) | Private reporting, fictional input and local-file boundaries |
| [Support](SUPPORT.md) and [Contribution](CONTRIBUTING.md) | Reproducible issues, real controls, no manufactured changes |
| [Notice](NOTICE.md) and [Code of conduct](CODE_OF_CONDUCT.md) | Original-code scope and responsible participation |

Existing artwork and all 25 controls remain intact. Nothing in this handbook authorizes a public npm submission, registry login, source-art redistribution or a new release.


## Original-code archive preparation

All 25 independent original JS/CSS runtimes passed the exact source audit, without separate artwork, audio, medical content or protected franchise data in the new package payloads. Across three scope variants, 78 deterministic code-only archives (including umbrella) passed offline installations, 300 installed original JS/CSS byte comparisons and 528 export resolutions. The [distribution roster](tools/source-audit.json) and [package procedure](docs/PACKAGES.md) distinguish offline archive preparation from verified GitHub publication. Public npm staging remains deferred, and the original gallery and earlier v0.1.0 release are preserved.


## Verified original-code preview distribution

The [exact archive inventory](docs/STAGING-INVENTORY.md) records 26 verified public GitHub package versions and 26 new named previews (25 controls and umbrella), 78 attachment hash/size matches, and 52 public npm variants prepared but not submitted. Both CodeQL languages, 225 source/installed browser cases and all 26 live canonical Pages routes passed. All historical v0.1.0 public package versions and the earlier umbrella release remain unchanged.
