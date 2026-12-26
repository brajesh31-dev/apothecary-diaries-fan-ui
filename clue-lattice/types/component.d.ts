/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#matrix": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type CellState = 0|1|2;
export type PuzzleStateName = 'unknown'|'excluded'|'confirmed';
export interface ObservedLattice { readonly cells: readonly CellState[]; readonly confirmed: number; }
