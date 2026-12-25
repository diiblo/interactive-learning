import { CompletionContext, type CompletionSource } from '@codemirror/autocomplete';
import { EditorState } from '@codemirror/state';
import { describe, expect, it } from 'vitest';
import {
  csharpCompletion,
  editorLanguages,
  javascriptCompletion,
  sqlSchemaCompletion,
  tsqlSnippetCompletion,
  type EditorLanguage,
} from './editor-intellisense';

function complete(source: CompletionSource, language: EditorLanguage, input: string, explicit = false) {
  const marker = input.indexOf('|');
  const doc = input.replace('|', '');
  const state = EditorState.create({ doc, extensions: editorLanguages[language] });
  return source(new CompletionContext(state, marker === -1 ? doc.length : marker, explicit));
}

describe('IntelliSense T-SQL', () => {
  it('propose les six tables Boutique et leurs colonnes, avec leurs types et clés', async () => {
    const source = sqlSchemaCompletion('boutique');
    const tables = await complete(source, 'sql', 'SELECT * FROM ', true);
    expect(tables?.options.map(({ label }) => label)).toEqual(expect.arrayContaining([
      'Categories', 'Produits', 'Clients', 'Employes', 'Commandes', 'LignesCommande',
    ]));
    const columns = await complete(source, 'sql', 'SELECT p.| FROM dbo.Produits AS p');
    expect(columns?.options).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'ProduitID', type: 'column', detail: 'INT · NOT NULL · PK' }),
      expect.objectContaining({ label: 'CategorieID', detail: 'INT · NOT NULL · FK → Categories' }),
      expect.objectContaining({ label: 'PrixUnitaire', detail: 'DECIMAL(10,2) · NOT NULL' }),
    ]));
    const unqualified = await complete(source, 'sql', 'SELECT Prix');
    expect(unqualified?.options.map(({ label }) => label)).toContain('PrixUnitaire');
    const lowercase = await complete(source, 'sql', 'SELECT dbo.produits.pr');
    expect(lowercase?.options).toContainEqual(expect.objectContaining({ label: 'PrixUnitaire' }));
  });

  it('actualise les suggestions avec le schéma chargé et propose les tables AdventureWorks dans les défis bonus', async () => {
    const live = sqlSchemaCompletion('boutique', [{
      name: 'Produits',
      columns: [{ columnName: 'CodeBarres', dataType: 'VARCHAR(32)', isNullable: true }],
    }]);
    const columns = await complete(live, 'sql', 'SELECT Produits.');
    expect(columns?.options).toEqual([{ label: 'CodeBarres', type: 'column', detail: 'VARCHAR(32) · NULL', info: 'Produits.CodeBarres' }]);

    const adventureWorks = sqlSchemaCompletion('adventureworks');
    const tables = await complete(adventureWorks, 'sql', 'SELECT * FROM Pro');
    expect(tables?.options.map(({ label }) => label)).toEqual(expect.arrayContaining([
      'Production.Product', 'Person.Person', 'Sales.SalesOrderHeader',
    ]));
    expect(tables?.options.map(({ label }) => label)).not.toContain('Produits');
    const product = await complete(adventureWorks, 'sql', 'SELECT Production.Product.');
    expect(product?.options).toContainEqual(expect.objectContaining({ label: 'ProductID', type: 'column' }));
  });

  it('propose les modèles T-SQL avec des champs éditables', async () => {
    const result = await complete(tsqlSnippetCompletion, 'sql', 'RO');
    for (const label of [
      'SELECT', 'INNER JOIN', 'LEFT JOIN', 'WITH', 'ROW_NUMBER() OVER',
      'CREATE OR ALTER PROCEDURE', 'BEGIN TRY ... CATCH', 'FOR JSON PATH', 'OPENJSON', 'FOR SYSTEM_TIME AS OF',
    ]) {
      expect(result?.options).toContainEqual(expect.objectContaining({ label, type: 'snippet', apply: expect.any(Function) }));
    }
    const join = await complete(tsqlSnippetCompletion, 'sql', 'FROM Produits INNER J');
    expect(join?.from).toBe('FROM Produits '.length);
    expect(join?.options.map(({ label }) => label)).toEqual(['INNER JOIN']);
    expect(await complete(tsqlSnippetCompletion, 'sql', '-- SELECT')).toBeNull();
  });
});

describe('IntelliSense JavaScript et C#', () => {
  it('propose les API JavaScript, les méthodes sur le bon receveur et les snippets', async () => {
    const global = await complete(javascriptCompletion, 'javascript', '', true);
    expect(global?.options).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'fetch', type: 'function' }),
      expect.objectContaining({ label: 'function', type: 'snippet', apply: expect.any(Function) }),
    ]));
    const console = await complete(javascriptCompletion, 'javascript', 'console.lo');
    expect(console?.from).toBe('console.'.length);
    expect(console?.options.map(({ label }) => label)).toEqual(['log', 'warn', 'error', 'table']);
    const array = await complete(javascriptCompletion, 'javascript', 'items.');
    expect(array?.options.map(({ label }) => label)).toEqual(expect.arrayContaining(['map', 'filter', 'reduce', 'find', 'some', 'every', 'sort']));
    expect(await complete(javascriptCompletion, 'javascript', '"console.lo', true)).toBeNull();
  });

  it('propose les types génériques, les chaînes, LINQ et les snippets C#', async () => {
    const global = await complete(csharpCompletion, 'csharp', 'Dic');
    expect(global?.options).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'Dictionary<TKey, TValue>', type: 'class' }),
      expect.objectContaining({ label: 'prop', type: 'snippet', apply: expect.any(Function) }),
      expect.objectContaining({ label: 'cw', type: 'snippet', apply: expect.any(Function) }),
      expect.objectContaining({ label: 'foreach', type: 'snippet', apply: expect.any(Function) }),
    ]));
    const console = await complete(csharpCompletion, 'csharp', 'Console.Wr');
    expect(console?.from).toBe('Console.'.length);
    expect(console?.options).toContainEqual(expect.objectContaining({ label: 'WriteLine', type: 'method' }));
    const strings = await complete(csharpCompletion, 'csharp', 'string.Is');
    expect(strings?.options).toContainEqual(expect.objectContaining({ label: 'IsNullOrWhiteSpace' }));
    const linq = await complete(csharpCompletion, 'csharp', 'items.Where(test).');
    expect(linq?.options.map(({ label }) => label)).toEqual(expect.arrayContaining([
      'Where', 'Select', 'OrderBy', 'GroupBy', 'FirstOrDefault', 'ToList',
    ]));
    expect(await complete(csharpCompletion, 'csharp', '// Console.Wr', true)).toBeNull();
  });
});
