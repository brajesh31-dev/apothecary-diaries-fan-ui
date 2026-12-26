/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#token": HTMLSelectElement;
  readonly "#tray": HTMLDivElement;
  readonly "#random": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#contents": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type TrayToken = 'jade'|'gold'|'paper'|'';
export interface ObservedTray { readonly slots: readonly TrayToken[]; readonly filled: number; }
