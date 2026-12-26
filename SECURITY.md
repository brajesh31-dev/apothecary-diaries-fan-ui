# Security policy

## Supported versions and scope

The maintained source is the default `main` branch, and the current local package version is 0.1.x. Check GitHub Releases for actual published code-only versions. The 25 standalone controls are local browser software with native HTML, CSS and JavaScript and no production npm dependencies. The source includes original unofficial fan-inspired illustrations; those files are deliberately not part of public registry distribution. The browser test runtime is a development-only dependency, and automated checks are evidence, not a guarantee that no vulnerabilities exist.

## Reporting a security concern

Use the [private vulnerability reporting form](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/security/advisories/new) if enabled. Otherwise contact the verified repository maintainer through the GitHub owner profile, without public exploit instructions or confidential material. Never include real student, patient, customer or other personal records. Include the affected revision and chapter, browser version, precise steps using invented records, the observed result, expected result, and a short impact assessment. If an external dependency is implicated, report its exact locked version and the relevant advisory link. Do not invent a severity score or promise a response timeline; the maintainer will assess the report when available.

## Threat model and trust boundaries

Inputs, select values, text and generated exports are local demonstration content. Treat them as untrusted: use text insertion rather than executable HTML, constrain numeric or categorical values, preserve native event validation, and avoid dynamic script creation. The toy cipher is an educational alphabet shift, not a security mechanism. Export buttons produce local JSON, text, CSS or SVG downloads; they should not fetch or send external content. The gallery loads same-origin component documents and its own images. An embedding host or browser extension may have separate access permissions; isolated demo state is not a vault. Do not place credentials, sensitive correspondence or real-world case files into examples.

## Verification and remediation

Reproduce reported behavior on the affected chapter and supported browser widths. Run original browser checks, source/link contracts where available, clean local archive installation and an advisory audit for the test runtime before release. If a package version or deployment is already published, do not overwrite existing registry artifacts; publish a separately tested revision. Keep private vulnerability reporting, CodeQL, alerts, required checks and legitimate security proposals intact. The maintainer's main-only history does not authorize bypassing protections. Historical v0.1.0 neutral-art/HTML archives remain immutable. Verified v0.1.1 original-code-only scope excludes all HTML, original and replacement artwork, gallery assets and example files; audit exact path and content eligibility before future authorized preparation. Public npm staging and submission remain deferred; the GitHub-only v0.1.1 publication is verified. Never send credentials to unrelated domains.

See [contributing](CONTRIBUTING.md), [source design](DESIGN.md), and the [component catalog](catalog.json).

## Additional data and artifact safeguards

The decorative evidence scale, route, calendar and ink/weight models do not represent clinical, diagnostic, forensic or harmful-substance guidance. Never use actual patient, confidential evidence or poison/substance data in a security test. Message Fold is a toy alphabet transformation and must not be represented as protection for sensitive text.

Candidate verification must compare exact installed JS/CSS resource bytes to approved original source and avoid source fallback. Keep authorization, archive integrity, hosted results and package visibility separate. Historical publication and audit evidence does not prove future artifact security. See [privacy](PRIVACY.md), [packages](docs/PACKAGES.md) and [testing](docs/TESTING.md).
