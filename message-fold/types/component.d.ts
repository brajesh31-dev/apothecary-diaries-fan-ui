/**
 * Source-side DOM and observed-state type declarations only.
 * No runtime exports or custom events, not an application package API.
 */
export interface ChapterSelectors {
  readonly "#message": HTMLTextAreaElement;
  readonly "#shift": HTMLInputElement;
  readonly "#mode": HTMLSelectElement;
  readonly "#use": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#output": HTMLParagraphElement;
  readonly "#shift-label": HTMLOutputElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export type MessageMode = 'encode'|'decode';
export interface ObservedToyMessage { readonly input: string; readonly shift: number; readonly mode: MessageMode; readonly output: string; }
export type ToyDownloadName = 'toy-cipher.txt';
