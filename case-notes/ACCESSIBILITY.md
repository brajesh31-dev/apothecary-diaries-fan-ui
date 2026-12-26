# Case Notes: keyboard and accessible state

Native labeled title, body, search and Save/Undo/Export. Each card visible h3/p and Edit [id]/Delete [id] buttons. Edit doesn't move focus explicitly; redraw may lose focus. #status messages for save/blank; deletion/undo/filter don't clear earlier message. Read visible/total and button label. No personal records.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
