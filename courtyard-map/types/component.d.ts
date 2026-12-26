/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#from": HTMLSelectElement;
  readonly "#to": HTMLSelectElement;
  readonly "#closed": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#map": SVGSVGElement;
  readonly "#edges": SVGGElement;
  readonly "#nodes": SVGGElement;
  readonly "#route": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
}

export type ModelNode = 'Gate'|'Garden'|'Archive'|'Hall'|'Study';
export interface ObservedRoute { readonly from: ModelNode; readonly to: ModelNode; readonly pathText: string; readonly gardenClosed: boolean; }
