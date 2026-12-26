# Accessibility review

The source uses native buttons, labels, form inputs, visible state outputs and descriptive image text. Three-width source tests and reduced-motion styles are useful evidence, not an accessibility certification. A local model that passes an arithmetic or geometry assertion may still have focus, contrast, reading-order or screen-reader issues.

## Native control checks

- Use Tab and Shift+Tab through the root gallery filters, search, chapter preview action, iframe and standalone link. Check selected-state announcements and clear visual focus.
- Operate native selects, buttons, date fields and sliders by keyboard in standalone chapters. Make sure label text identifies the intended fictional action.
- For generated cards, queue rows, tiles and list operations, inspect focus after redraw. If a selected/removed item disappears, test the next logical focus point rather than assuming focus restoration works.
- Check disabled states reflect capacity, valid input or available undo. Convey current state in text/attributes as well as color or motion.
- At 320, 390 and 930 CSS pixels inspect overflow, label truncation, visual result and artwork loading. Also manually review zoom, enlarged text, contrast and touch targets beyond automated coverage.

## Representative local models

| Chapter | Review focus |
|---|---|
| Evidence Desk / Scroll Index | Native search input, result count, pin or selection independent of filters. |
| Clue Lattice / Garden Tiles | Explicit accessible descriptions for cell states and linked mirrored changes; keyboard and undo. |
| Gift Ledger / Chamber Roster | Capacity-boundary feedback, disabled controls, reversible changes. |
| Court Seals / Festival Banner | Text labels and result details complement decorative SVG. |
| Ink Comparison | Measured contrast number, not a guarantee all rendered states meet WCAG. |
| Lantern Queue / Case Notes | Focus after generated list rerender, local file output, readable status. |
| Moon Window / Evidence Scale | Numeric model outputs complement illustration/geometry; no real-world scientific or substance advice. |

If an input appears visually animated, verify the model output remains comprehensible with reduced motion. Do not use image pixels as the sole indication of an actionable state.

## Host-owned markup

The deferred JS/CSS-only candidate contains no HTML or gallery artwork. A future integrating host must preserve native field relationships, meaningful accessible names, visible/error state feedback and unique IDs, and supply appropriately licensed decoration. Existing source accessibility observations do not automatically transfer to the host. Verify installed-runtime provenance and host semantics separately. No claim of a completed new browser audit is made here.

Report concrete accessibility issues using the existing issue form with chapter, exact revision, browser/assistive technology, input method, viewport and fictional reproduction. Do not paste private evidence, real records or medical information. See [contributing](../CONTRIBUTING.md) and [testing](TESTING.md).
