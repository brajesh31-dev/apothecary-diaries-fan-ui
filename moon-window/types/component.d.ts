/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#phase": HTMLInputElement;
  readonly "[data-pos]": HTMLButtonElement;
  readonly "#moonview": SVGSVGElement;
  readonly "#light": SVGPathElement;
  readonly "#lit": HTMLParagraphElement;
  readonly "#phase-label": HTMLOutputElement;
  readonly "#summary": HTMLSpanElement;
}

export interface ObservedMoonModel { readonly normalizedPercent: number; readonly illuminatedText: string; readonly phaseLabel: string; }
