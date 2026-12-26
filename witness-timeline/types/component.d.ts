/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#event": HTMLInputElement;
  readonly "#minute": HTMLInputElement;
  readonly "#insert": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#events": HTMLOListElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface ObservedTimelineEvent { readonly description: string; readonly minute: number; readonly time: string; }
