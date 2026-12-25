import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MarkdownRenderer, WikiNavigation } from './MarkdownRenderer';

describe('MarkdownRenderer', () => {
  it('rend italiques, gras et leur combinaison sans modifier le code, les liens ou les multiplications', () => {
    const html = renderToStaticMarkup(<MarkdownRenderer markdown={'*ad rem*, **gras**, ***les deux***, `*code*`, [*lien*](https://example.com) et 2 * 3'} />);

    expect(html).toContain('<em><span>ad rem</span></em>');
    expect(html).toContain('<strong class="font-semibold text-slate-900"><span>gras</span></strong>');
    expect(html).toContain('<strong class="font-semibold text-slate-900"><em><span>les deux</span></em></strong>');
    expect(html).toContain('>*code*</code>');
    expect(html).toContain('href="https://example.com"');
    expect(html).toContain('>*lien*</a>');
    expect(html).toContain('2 * 3');
  });
  it('colors SQL tokens without coloring keywords inside strings, comments or identifiers', () => {
    const sql = "select [TOP], N'O''Connor -- SELECT', 12.5e-2, @select\n/* SELECT 3 */ FROM Employes -- 4";
    const html = renderToStaticMarkup(<MarkdownRenderer markdown={`\`\`\`sql\n${sql}\n\`\`\``} />);

    expect(html.match(/sql-token-keyword/g)).toHaveLength(2);
    expect(html).toContain('<span class="sql-token-number">12.5e-2</span>');
    expect(html).toContain('<span class="sql-token-string">N&#x27;O&#x27;&#x27;Connor -- SELECT&#x27;</span>');
    expect(html).toContain('<span class="sql-token-comment">/* SELECT 3 */</span>');
    expect(html).toContain('<span class="sql-token-comment">-- 4</span>');
  });

  it.each(['+---+\n| A |\n+---+', '┌──┐\n│ A│\n└──┘'])('preserves the layout of text diagrams', (diagram) => {
    const html = renderToStaticMarkup(<MarkdownRenderer markdown={`\`\`\`\n${diagram}\n\`\`\``} />);

    expect(html).toContain('class="ascii-diagram"');
    expect(html).toContain(`<code>${diagram}</code>`);
  });
  it('rend les callouts imbriqués, les corrigés repliés et les autres variantes Obsidian', () => {
    const markdown = [
      '> [!question]+ Atelier',
      '> **Consigne**',
      '>',
      '> > [!tip]- Indice',
      '> > Chercher dans la console.',
      '>',
      '> > [!success]- Corrigé expliqué',
      '> > ```csharp',
      '> > int total = 12; // Calcul',
      '> > string texte = "Prix";',
      '> > ```',
      '> [!warning] Attention',
      '> Vérifier la saisie.',
      '',
      '> [!info] Rappel',
      '> - [ ] Vérifier le résultat',
      '',
      '- [ ] Valider la note',
    ].join('\n');
    const html = renderToStaticMarkup(<MarkdownRenderer markdown={markdown}
      filePath="atelier.md" checkedChecklistIds={['atelier.md#chk-1']} />);
    expect(html).toContain('data-kind="question" open=""');
    expect(html).toContain('data-kind="tip"><summary>');
    expect(html).toContain('data-kind="success"><summary>');
    expect(html).toContain('data-kind="warning"');
    expect(html).toContain('data-kind="info"');
    expect(html).toContain('class="cs-token-type">int</span>');
    expect(html).toContain('class="cs-token-number">12</span>');
    expect(html).toContain('class="cs-token-comment">// Calcul</span>');
    expect(html).toContain('class="cs-token-string">&quot;Prix&quot;</span>');
    expect(html.match(/checked=""/g)).toHaveLength(1);
    expect(html).toMatch(/checked=""\/><span><span>Valider la note/);
  });

  it('affiche les wikilinks résolus, les alias dans un tableau et une pastille si la note manque', () => {
    const markdown = '**[[Chapitre 01|Débuter]]** · [[Note absente]]\n\n| Parcours | Accès |\n|---|---|\n| C# | [[Chapitre 01|Ouvrir]] |';
    const html = renderToStaticMarkup(
      <WikiNavigation.Provider value={{
        resolve: (name) => name === 'Chapitre 01' ? { kind: 'lesson', moduleId: 'M1', sectionId: '1.1', subsectionId: '1.1.1' } : undefined,
        open: () => undefined,
      }}>
        <MarkdownRenderer markdown={markdown} />
      </WikiNavigation.Provider>,
    );
    expect(html.match(/class="wiki-link"/g)).toHaveLength(2);
    expect(html).toContain('>Débuter</a>');
    expect(html).toContain('>Ouvrir</a>');
    expect(html).toContain('class="wiki-unresolved" title="Lien introuvable · Note absente"');
    expect(html.match(/<td /g)).toHaveLength(2);
  });
});

it('colore JavaScript, TypeScript et HTML en conservant la sécurité du rendu', () => {
  const markdown = [
    '```js', 'const message = `total: ${42}`; // calcul', '```',
    '```javascript', 'console.warn("Attention");', '```',
    '```ts', 'interface Entry { value: number }', '```',
    '```html', '<!-- Exemple -->', '<script>const text = "<b>";</script>', '<input value="123">', '```',
  ].join('\n');
  const html = renderToStaticMarkup(<MarkdownRenderer markdown={markdown} />);
  expect(html).toContain('js-token-keyword">const');
  expect(html).toContain('js-token-keyword">interface');
  expect(html).toContain('js-token-template">`total: ${42}`');
  expect(html).toContain('js-token-comment">// calcul');
  expect(html).toContain('js-token-comment">&lt;!-- Exemple --&gt;');
  expect(html).toContain('js-token-string">&quot;&lt;b&gt;&quot;');
  expect(html).not.toContain('<script>');
});
