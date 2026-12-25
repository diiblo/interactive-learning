import { syntaxTree } from '@codemirror/language';
import { EditorState } from '@codemirror/state';
import { expect, it } from 'vitest';
import { lintBlazor, razorLanguage } from './razor';

it('colore les transitions Razor, les balises et le C# au sein du même document', () => {
  const doc = '@page "/demo"\n<p>@count</p>\n@code {\n  int count = 0;\n}\n<button>Suite</button>';
  const state = EditorState.create({ doc, extensions: [razorLanguage] });
  const tree = syntaxTree(state);
  expect(tree.resolveInner(doc.indexOf('page'), 1).name).toBe('keyword');
  expect(tree.resolveInner(doc.indexOf('int'), 1).name).toMatch(/type|keyword/i);
  expect(tree.resolveInner(doc.indexOf('button'), 1).name).toMatch(/tag/i);
});

it('signale le conflit onchange de Razor et les gestionnaires async void', () => {
  expect(lintBlazor('<input @bind="nom" @onchange="Sauver" />\n@code { async void Sauver() {} }'))
    .toMatchObject([{ id: 'BL-01', line: 1 }, { id: 'CS-05', line: 2 }]);
  expect(lintBlazor('<input @bind="nom" @bind:event="oninput" @onchange="Sauver" />')).toEqual([]);
});
