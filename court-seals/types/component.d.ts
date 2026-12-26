/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#initials": HTMLInputElement;
  readonly "#motif": HTMLSelectElement;
  readonly "#ink": HTMLInputElement;
  readonly "#export": HTMLButtonElement;
  readonly "#seal": SVGSVGElement;
  readonly "#emblem": SVGGElement;
  readonly "#letters": SVGTextElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type SealMotif = 'leaf'|'circle'|'diamond';
export interface ObservedSeal { readonly initials: string; readonly motif: SealMotif; readonly ink: string; }
export type SealDownloadName = 'court-decorative-seal.svg';
