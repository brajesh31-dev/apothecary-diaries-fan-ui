/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#shelf": HTMLSelectElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#scrolls": HTMLDivElement;
  readonly "#detail": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type ScrollShelf = 'East'|'West';
export type ScrollSort = 'title'|'pages';
export interface ObservedScroll { readonly title: string; readonly shelf: ScrollShelf; readonly pages: number; }
