/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#allocations": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#shelf": HTMLDivElement;
  readonly "#balance": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type GiftGroup = 'Silk'|'Paper'|'Jade';
export interface GiftAllocation { readonly silk: number; readonly paper: number; readonly jade: number; readonly used: number; readonly free: number; }
