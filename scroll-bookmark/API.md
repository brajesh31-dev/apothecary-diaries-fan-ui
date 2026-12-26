# Scroll Bookmark: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| #total,#page | Native number and range, effective total rounded1–1000, input. |
| #save,#restore | Click session snapshot/restore. |
| #export | Existing JSON current model, not saved state. |
| #progress,#read,#ribbon | Fraction and inline width/left. |
| #label,#remaining,#page-label,#summary,#status | Page text, remaining/pct and messages. |

## State and model invariants

Native total effective round(Number value||1), clamp1–1000; page range max updated to total, current page min(total,range value) (native min0). Default total120 page30 =>25.0% READ, Page 30/120,90 pages remain. Width read block/position ribbon/progress fraction page/total. Lower total clamps page; effective total may differ from input because field not rewritten. Save stores {total,page} returned from draw and enables restore, not persistent file. Restore sets total/max/page from saved values; editing current draw doesn't change saved snapshot. Export reads current drawn model not saved bookmark. Reload saved null. No actual reading record, book text, credential or remote storage.

## Export boundary

Existing fictional-scroll-mark.json: {total,page} current draw, local application/json with newline. No actual export/storage performed.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](scroll-bookmark.js).
