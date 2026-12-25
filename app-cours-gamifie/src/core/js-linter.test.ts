import { describe, expect, it } from 'vitest';
import { lintJs, tokenizeJs } from './js-linter';

describe('Analyse statique JavaScript', () => {
  it('signale les cinq familles de problèmes avec la ligne exacte', () => {
    const source = [
      'var text = "texte";',
      'if (text == "valeur") {',
      '  eval(text);',
      '  element.innerHTML = text;',
      '  fetch("/tasks").then(render);',
      '}',
    ].join('\n');
    expect(lintJs(source).map(({ id, line }) => [id, line])).toEqual([
      ['var', 1], ['equality', 2], ['eval', 3], ['innerHTML', 4], ['promise', 5],
    ]);
  });

  it('distingue les commentaires, les littéraux et les opérateurs stricts du code exécutable', () => {
    const source = [
      '// var x = eval(source);',
      '/* element.innerHTML = raw; */',
      'const text = "var x == eval()";',
      'const template = `name == ${text}`;',
      'const regex = /var.*==.*eval\\(/;',
      'const valid = amount === 12 && input !== text;',
      "element.innerHTML = '';",
      'element.textContent = text;',
    ].join('\n');
    expect(lintJs(source)).toEqual([]);
    const tokens = tokenizeJs(source);
    expect(tokens.map(({ text }) => text).join('')).toBe(source);
    expect(tokens.filter(({ kind }) => kind === 'template').map(({ text }) => text)).toEqual(['`name == ${text}`']);
  });

  it('reconnaît les chaînes gérées, retournées ou attendues et les propriétés entre crochets', () => {
    const source = [
      'fetch(makeUrl()).then(render).catch(report);',
      'fetch(url).then(render, report);',
      'const load = () => fetch(url);',
      'async function read() { return fetch(url).then(render); }',
      'async function readAgain() { await client.load().then(render); }',
      'Promise.reject(problem).finally(cleanup);',
      'element["innerHTML"] = raw;',
    ].join('\n');
    expect(lintJs(source).map(({ id, line }) => [id, line])).toEqual([['promise', 6], ['innerHTML', 7]]);
  });
});
