/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#source": HTMLSelectElement;
  readonly "#only": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#clues": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#pinned": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}

export type ClueSource = 'Garden' | 'Hall' | 'Archive';
export interface ObservedClue { readonly label: string; readonly source: ClueSource; readonly pinned: boolean; }
