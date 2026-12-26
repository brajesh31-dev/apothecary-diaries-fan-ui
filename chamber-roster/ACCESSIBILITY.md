# Chamber Roster: keyboard and accessible state

Native text and room controls, accessible buttons Release [label]; visible per-room counts and aggregate. Rebuilt room cards on operations, no explicit focus recovery after release. Undo disabled if room full, and current status messages may be misleading in duplicate-reassigned case; inspect count. #status role=status; source labels safe textContent. No actual roster authorization.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
