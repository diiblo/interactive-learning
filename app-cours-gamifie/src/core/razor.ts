import { StreamLanguage } from '@codemirror/language';
import { csharp } from '@codemirror/legacy-modes/mode/clike';
import { html } from '@codemirror/legacy-modes/mode/xml';
import { lintCsharp } from './csharp';

const copyParserState = (state: unknown) => ({ ...state as object });

// shortcut: highlights Razor transitions and @code blocks, use a Razor parser for nested mixed syntax.
export const razorLanguage = StreamLanguage.define({
  startState: (unit) => ({ html: html.startState?.(unit), csharp: csharp.startState?.(unit), depth: 0, code: false }),
  copyState: (state) => ({
    ...state, html: copyParserState(state.html), csharp: copyParserState(state.csharp),
  }),
  token(stream, state) {
    if (state.code) {
      const style = csharp.token(stream, state.csharp);
      if (stream.current() === '{') state.depth++;
      if (stream.current() === '}' && state.depth && --state.depth === 0) state.code = false;
      return style;
    }
    if (stream.match(/@code\b/)) {
      state.csharp = csharp.startState?.(4);
      state.code = true;
      return 'keyword';
    }
    if (stream.match(/@[\p{L}_][\p{L}\p{N}_:.\-]*/u)) return 'keyword';
    return html.token(stream, state.html);
  },
});

export function lintBlazor(code: string) {
  // shortcut: checks single-line native input bindings, use a Razor parser for multiline diagnostics.
  const findings = code.split('\n').flatMap((line, index) => {
    const conflictingBinding = /<input\b/i.test(line) &&
      /\s@bind\s*=/.test(line) && /\s@onchange\s*=/.test(line) && !/@bind:event\s*=/.test(line);
    return conflictingBinding ? [{ id: 'BL-01', line: index + 1,
      message: '@bind utilise déjà onchange. Utilise @bind:after pour réagir après la liaison.' }] : [];
  });
  return [...lintCsharp(code), ...findings].sort((a, b) => a.line - b.line);
}
