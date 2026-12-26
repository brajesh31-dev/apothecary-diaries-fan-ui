/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#tiles": HTMLDivElement;
  readonly "#color": HTMLSelectElement;
  readonly "#mirror": HTMLInputElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type TileColorCode = 0|1|2|3;
export interface ObservedMosaic { readonly colors: readonly TileColorCode[]; readonly painted: number; readonly mirrorEnabled: boolean; }
