# Verified code-only release process

## Current verified version

The public v0.1.0 [GitHub release](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/releases/tag/v0.1.0) was published from commit `7e62c876772b178c29a3ac4ce8aded635150cda6` after the real Pages, source and neutral browser checks and read-only security audit passed. The explicit release attachments are 26 neutral code-only tarballs, a SHA256SUMS list and packages.json. GitHub's automatically generated source archives contain original illustrated source and should not be treated as code-only packages.

The [successful registry publishing workflow](https://github.com/brajesh31-dev/apothecary-diaries-fan-ui/actions/runs/51746242368) independently verified each version's registry integrity. The public component and umbrella package visibility was confirmed. With a GitHub Packages session, install the umbrella using:

```sh
npm install @brajesh31-dev/apothecary-diaries-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Every actual package name and version is recorded in [catalog](../catalog.json). The main-branch chapter documentation may have subsequent edits; published archive integrity is immutable.

## Workflow boundaries

The source is public and illustrated, while all original artwork-bearing npm manifests are private. Stage in a new empty output directory: `node tools/stage-code-packages.cjs dist/code-only`. The staging tool rejects missing paths and symlinks, uses the root manifest allowlist, replaces original WebP with neutral SVG, excludes original live social preview fields, creates independent packages, installs each offline and records SHA256 and SHA512. It must not write or upload registry content itself. The explicit workflow uses the separately authorized publisher after real original and staged browser verification and locked dependency audit. Package manifests specify only the approved GitHub registry; do not publish to public npm or substitute another registry.

For future release work, keep one genuinely changed path per commit, preserve protections and original-art exclusions, run actual CI, confirm public registry visibility only after publication, and do not overwrite an existing release or package version. A local archive alone is not proof. Never publish or reveal access tokens, actual private records, or billing credentials.
