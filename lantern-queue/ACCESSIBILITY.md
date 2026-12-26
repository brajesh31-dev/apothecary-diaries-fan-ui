# Lantern Queue: keyboard and accessible state

Native labelled text/select and Add/Serve/Undo buttons; order in list with padded ID, label and priority text. Count/next separate, status role=status messages. Ticket rows static not focusable. Disabled Serve/Undo supported guard; no focus restore needed for persistent controls. Avoid real visitor names.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
