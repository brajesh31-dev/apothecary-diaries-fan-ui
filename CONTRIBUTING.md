# Contributing to the Palace Mystery collection

Contributions should fix a real bug, improve a real interaction, document actual behavior, or enhance a genuine independently usable chapter. The source is an unofficial educational fan project; preserve the software-only MIT license, rightsholder exclusions, and fictional nature of every example.

## Start with a reproducible task

Read the chapter source, [catalog](catalog.json), gallery and existing browser assertions. Describe the real issue using fictional inputs and the expected result. Include responsive layout, keyboard access, and reduced-motion considerations where relevant. Do not submit cosmetic duplicates, manufactured issue counts, or generated documentation that contradicts the implementation. Never enter real confidential records, credentials, personal health data or official case material.

## Build and review

Clone the repository or use a contributor fork. Preserve the upstream single `main` branch. A commit should change exactly one genuine path; several related commits are welcome, but avoid splitting meaningless edits merely to increase counts. Test the actual affected component in a browser and run the relevant existing suite. For portability, keep each chapter's entry file, actual CSS/JS pair, relative image path, manifest, local guide, and test scenario coherent. A shared DOM is not yet supported by these standalone closures; do not claim a custom-element API or co-located multiple instances without implementing and testing it.

## Quality checks

- Verify the visible interaction and exact state transitions rather than relying on a screenshot alone.
- At 930, 390 and 320 CSS pixels verify image loading, no document overflow, keyboard activation and meaningful status/labels. Where reduced motion applies, the state must be usable without decorative animation.
- Confirm local exported files match the current model, and that an invalid or boundary input is rejected as intended.
- Keep all original source tests and test intentionally rejected cases, not just ideal paths. Run the complete suite for shared code and publication changes.
- Preserve independent local packing/install checks. Original illustrated source manifests remain private; never publish their fan art. Only separately verified neutral code-only archives can be considered for GitHub Packages. No public npm publication is approved.

## Review and merge

Describe the precise source paths, reproduction, browser versions, actual checks and any remaining limitations. Include before/after screenshots only when visual behavior matters and no private data is shown. Independent review and required status checks still apply; do not approve your own work to bypass safeguards. For vulnerabilities, use the [security policy](SECURITY.md) rather than public issue reports. A generated example or test result is not proof of a deployment, release or registry publication; link the actual successful run or verified artifact.

Read [design guidance](DESIGN.md) and the [component catalog](catalog.json) before creating a new chapter.
