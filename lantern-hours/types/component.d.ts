/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#time": HTMLInputElement;
  readonly "#shift": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#ticks": SVGGElement;
  readonly "#hour": SVGLineElement;
  readonly "#minute-hand": SVGLineElement;
  readonly "#readout": HTMLDivElement;
  readonly "#offset": HTMLOutputElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface ObservedClockOffset { readonly time: string; readonly offsetMinutes: number; readonly readout: string; }
