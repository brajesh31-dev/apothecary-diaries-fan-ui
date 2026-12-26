/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#a": HTMLInputElement;
  readonly "#b": HTMLInputElement;
  readonly "#ratio": HTMLInputElement;
  readonly "#swap": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#sw1": HTMLDivElement;
  readonly "#sw2": HTMLDivElement;
  readonly "#mix": HTMLDivElement;
  readonly "#hex": HTMLPreElement;
  readonly "#percent": HTMLOutputElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface SilkPaletteExport { readonly a: string; readonly b: string; readonly mix: string; readonly ratio: number; }
export type PaletteDownloadName = 'silk-palette.json';
