# The Apothecary Diaries — unofficial fan UI

25 independent functional palace-mystery UI components, inspired by the series and its historical court mystery atmosphere. The anime was #3 in Anime Trending’s Fall 2026 week 11 chart (December 20, 2026): https://www.animetrending.com/charts/top-anime/2026-12-20. This is an unofficial fan project, not endorsed or affiliated with any anime rights holders. Original fan-inspired art was generated for this project; no official frames, logos, manga scans, or external asset requests. MIT applies to original software, not anime IP or third-party artwork. No medical, substance, poison or real-world harmful advice. All model records are invented.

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
Use any static server (e.g. `python -m http.server 8000`); open localhost:8000. Each directory has standalone HTML, CSS, JS, WebP, README, code license, and npm manifest. To inspect the local package, use `npm pack .` or pack one component. No npm registry publication.

Browser tests use Playwright Chromium at 930, 390, and 320 pixels; npm archive tests install offline into independent temporary directories. GitHub Pages deploys the tested files only.
