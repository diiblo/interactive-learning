import {
  completeFromList,
  ifNotIn,
  snippetCompletion,
  type Completion,
  type CompletionSource,
} from '@codemirror/autocomplete';
import { javascript, localCompletionSource } from '@codemirror/lang-javascript';
import { MSSQL, keywordCompletionSource, schemaCompletionSource, sql, type SQLNamespace } from '@codemirror/lang-sql';
import { StreamLanguage } from '@codemirror/language';
import { csharp } from '@codemirror/legacy-modes/mode/clike';

import { html } from '@codemirror/legacy-modes/mode/xml';
import { razorLanguage } from './razor';

export type EditorLanguage = 'sql' | 'javascript' | 'csharp' | 'razor' | 'html';
export type SqlCatalog = 'boutique' | 'adventureworks';

interface SqlColumn {
  columnName: string;
  dataType: string;
  isNullable?: boolean;
  isPrimaryKey?: boolean;
  foreignKeyTable?: string | null;
}

export interface SqlSchemaTable {
  name: string;
  columns: readonly SqlColumn[];
}

export const editorLanguages = {
  sql: sql({ dialect: MSSQL }),
  javascript: javascript(),
  csharp: StreamLanguage.define(csharp),
  razor: razorLanguage,
  html: StreamLanguage.define(html),
};

function column(columnName: string, dataType: string, metadata?: Omit<SqlColumn, 'columnName' | 'dataType'>): SqlColumn {
  return { columnName, dataType, isNullable: false, ...metadata };
}

function primaryKey(columnName: string): SqlColumn {
  return column(columnName, 'INT', { isPrimaryKey: true });
}

function foreignKey(columnName: string, foreignKeyTable: string, isNullable = false): SqlColumn {
  return column(columnName, 'INT', { foreignKeyTable, isNullable });
}

// Le script boutique-creation.sql fournit le schéma initial, avant la réponse du pont SQL.
const boutiqueTables: readonly SqlSchemaTable[] = [
  { name: 'Categories', columns: [primaryKey('CategorieID'), column('NomCategorie', 'NVARCHAR(50)')] },
  { name: 'Produits', columns: [
    primaryKey('ProduitID'), column('NomProduit', 'NVARCHAR(100)'), foreignKey('CategorieID', 'Categories'),
    column('PrixUnitaire', 'DECIMAL(10,2)'), column('Stock', 'INT'),
  ] },
  { name: 'Clients', columns: [
    primaryKey('ClientID'), column('Nom', 'NVARCHAR(50)'), column('Prenom', 'NVARCHAR(50)'),
    column('Email', 'NVARCHAR(255)'), column('Ville', 'NVARCHAR(100)', { isNullable: true }),
    column('DateInscription', 'DATE'),
  ] },
  { name: 'Employes', columns: [
    primaryKey('EmployeID'), column('Nom', 'NVARCHAR(50)'), column('Prenom', 'NVARCHAR(50)'),
    column('Fonction', 'NVARCHAR(60)', { isNullable: true }), column('Service', 'NVARCHAR(50)', { isNullable: true }),
    foreignKey('ManagerID', 'Employes', true), column('DateEmbauche', 'DATE'),
    column('Salaire', 'DECIMAL(10,2)', { isNullable: true }),
  ] },
  { name: 'Commandes', columns: [
    primaryKey('CommandeID'), foreignKey('ClientID', 'Clients'), foreignKey('EmployeID', 'Employes', true),
    column('DateCommande', 'DATETIME2'), column('Statut', 'NVARCHAR(20)'),
  ] },
  { name: 'LignesCommande', columns: [
    primaryKey('LigneCommandeID'), foreignKey('CommandeID', 'Commandes'), foreignKey('ProduitID', 'Produits'),
    column('Quantite', 'INT'), column('PrixUnitaire', 'DECIMAL(10,2)'),
  ] },
];

const adventureWorksTables: readonly SqlSchemaTable[] = [
  { name: 'Production.Product', columns: [
    primaryKey('ProductID'), column('Name', 'dbo.Name'), column('ProductNumber', 'NVARCHAR(25)'),
    column('ListPrice', 'MONEY'), column('StandardCost', 'MONEY'), column('Color', 'NVARCHAR(15)', { isNullable: true }),
    foreignKey('ProductSubcategoryID', 'Production.ProductSubcategory', true),
  ] },
  { name: 'Production.ProductCategory', columns: [primaryKey('ProductCategoryID'), column('Name', 'dbo.Name')] },
  { name: 'Production.ProductSubcategory', columns: [
    primaryKey('ProductSubcategoryID'), foreignKey('ProductCategoryID', 'Production.ProductCategory'),
    column('Name', 'dbo.Name'),
  ] },
  { name: 'Person.Person', columns: [
    { ...primaryKey('BusinessEntityID'), foreignKeyTable: 'Person.BusinessEntity' },
    column('PersonType', 'NCHAR(2)'), column('FirstName', 'dbo.Name'), column('LastName', 'dbo.Name'),
    column('MiddleName', 'dbo.Name', { isNullable: true }),
  ] },
  { name: 'Person.Address', columns: [
    primaryKey('AddressID'), column('AddressLine1', 'NVARCHAR(60)'), column('City', 'NVARCHAR(30)'),
    column('PostalCode', 'NVARCHAR(15)'), foreignKey('StateProvinceID', 'Person.StateProvince'),
  ] },
  { name: 'HumanResources.Employee', columns: [
    { ...primaryKey('BusinessEntityID'), foreignKeyTable: 'Person.Person' },
    column('JobTitle', 'NVARCHAR(50)'), column('HireDate', 'DATE'), column('OrganizationNode', 'HIERARCHYID', { isNullable: true }),
  ] },
  { name: 'Sales.Customer', columns: [
    primaryKey('CustomerID'), foreignKey('PersonID', 'Person.Person', true),
    foreignKey('StoreID', 'Sales.Store', true), foreignKey('TerritoryID', 'Sales.SalesTerritory', true),
  ] },
  { name: 'Sales.SalesOrderHeader', columns: [
    primaryKey('SalesOrderID'), foreignKey('CustomerID', 'Sales.Customer'),
    foreignKey('SalesPersonID', 'Sales.SalesPerson', true), column('OrderDate', 'DATETIME'),
    column('Status', 'TINYINT'), column('SubTotal', 'MONEY'), column('TotalDue', 'MONEY'),
  ] },
  { name: 'Sales.SalesOrderDetail', columns: [
    { ...primaryKey('SalesOrderID'), foreignKeyTable: 'Sales.SalesOrderHeader' },
    primaryKey('SalesOrderDetailID'), foreignKey('ProductID', 'Production.Product'),
    column('OrderQty', 'SMALLINT'), column('UnitPrice', 'MONEY'), column('LineTotal', 'NUMERIC(38,6)'),
  ] },
];

const sqlCommentsAndStrings = ['String', 'LineComment', 'BlockComment'];
const memberPrefix = /\.[\w$]*$/;

export function sqlSchemaCompletion(catalog: SqlCatalog, liveTables?: readonly SqlSchemaTable[]): CompletionSource {
  const tables = catalog === 'adventureworks' ? adventureWorksTables
    : liveTables ?? boutiqueTables;
  const schema: Record<string, SQLNamespace> = {};
  const rootOptions: Completion[] = [];
  const membersByQualifier = new Map<string, Completion[]>();

  for (const { name, columns } of tables) {
    const tableName = name.split('.').at(-1) ?? name;
    const table = { label: tableName, type: 'table', detail: name.includes('.') ? name : 'dbo', boost: 2 };
    const children = columns.map((field): Completion => ({
      label: field.columnName,
      type: 'column',
      detail: [
        field.dataType,
        field.isNullable === undefined ? null : field.isNullable ? 'NULL' : 'NOT NULL',
        field.isPrimaryKey ? 'PK' : null,
        field.foreignKeyTable ? 'FK → ' + field.foreignKeyTable : null,
      ].filter(Boolean).join(' · '),
      info: name + '.' + field.columnName,
    }));
    const qualifiedName = name.includes('.') ? name : 'dbo.' + name;
    schema[qualifiedName] = { self: table, children };
    const [namespace, relation] = qualifiedName.toLowerCase().split('.');
    membersByQualifier.set(namespace, [...(membersByQualifier.get(namespace) ?? []), table]);
    membersByQualifier.set(namespace + '.' + relation, children);
    if (namespace === 'dbo') membersByQualifier.set(relation, children);
    else rootOptions.push({ ...table, label: name, detail: 'AdventureWorks2025' });
    rootOptions.push(...children.map((option) => ({ ...option, detail: option.detail + ' · ' + name })));
  }

  const completeSchema = schemaCompletionSource({ dialect: MSSQL, schema, defaultSchema: 'dbo' });
  return ifNotIn(sqlCommentsAndStrings, (context) => {
    const result = completeSchema(context);
    const qualified = context.matchBefore(/(?:\w+\.)+\w*$/);
    if (qualified) {
      if (result) return result;
      const lastDot = qualified.text.lastIndexOf('.');
      const options = membersByQualifier.get(qualified.text.slice(0, lastDot).toLowerCase());
      return options ? { from: qualified.from + lastDot + 1, options, validFor: /^\w*$/ } : null;
    }
    if (!result || 'then' in result || /^(?:\[|")/.test(context.state.sliceDoc(result.from, context.pos))) return result;
    const before = context.state.sliceDoc(Math.max(0, result.from - 60), result.from);
    const afterTableKeyword = /\b(?:FROM|JOIN|INTO|UPDATE|TABLE|MERGE)\s+$/i.test(before);
    return {
      ...result,
      options: [...result.options, ...rootOptions.filter(({ type }) => !afterTableKeyword || type === 'table')],
    };
  });
}

function template(label: string, detail: string, body: string, type = 'snippet'): Completion {
  return snippetCompletion(body, { label, detail, type, boost: 3 });
}

const sqlSnippets = [
  template('SELECT', 'Requête SELECT', 'SELECT #{colonnes}\nFROM #{table};'),
  template('INNER JOIN', 'Jointure interne', 'INNER JOIN #{table} AS #{alias} ON #{condition}'),
  template('LEFT JOIN', 'Jointure externe gauche', 'LEFT JOIN #{table} AS #{alias} ON #{condition}'),
  template('WITH', 'CTE récursive · UNION ALL', 'WITH #{cte} AS (\n\t#{SELECT de départ}\n\tUNION ALL\n\t#{SELECT récursif}\n)\nSELECT #{colonnes} FROM #{cte};'),
  template('ROW_NUMBER() OVER', 'Fonction de fenêtrage', 'ROW_NUMBER() OVER (PARTITION BY #{groupe} ORDER BY #{ordre})'),
  template('CREATE OR ALTER PROCEDURE', 'Procédure stockée', 'CREATE OR ALTER PROCEDURE dbo.#{nom}\nAS\nBEGIN\n\tSET NOCOUNT ON;\n\t#{instructions}\nEND;'),
  template('BEGIN TRY ... CATCH', 'Gestion des erreurs', 'BEGIN TRY\n\t#{instructions}\nEND TRY\nBEGIN CATCH\n\tTHROW;\nEND CATCH;'),
  template('FOR JSON PATH', 'Résultat au format JSON', 'FOR JSON PATH'),
  template('OPENJSON', 'Lecture de JSON', 'OPENJSON(#{expression})\nWITH (#{colonne} #{type})'),
  template('FOR SYSTEM_TIME AS OF', 'Lecture d’une table temporelle', 'FOR SYSTEM_TIME AS OF #{instant}'),
];
const completeSqlSnippet = completeFromList(sqlSnippets);

export const tsqlSnippetCompletion = ifNotIn([...sqlCommentsAndStrings, 'QuotedIdentifier'], (context) => {
  if (context.matchBefore(memberPrefix)) return null;
  const clause = context.matchBefore(/\b(?:INNER|LEFT|CREATE(?:\s+OR(?:\s+ALTER)?)?|BEGIN(?:\s+TRY)?|FOR(?:\s+JSON|\s+SYSTEM_TIME(?:\s+AS)?)?)\s+\w*$/i);
  if (clause) {
    const prefix = clause.text.toUpperCase().replace(/\s+/g, ' ');
    const options = sqlSnippets.filter(({ label }) => label.startsWith(prefix));
    if (options.length) return { from: clause.from, options };
  }
  return completeSqlSnippet(context);
});

function api(type: string, entries: Record<string, string>): Completion[] {
  return Object.entries(entries).map(([label, detail]) => ({ label, detail, type }));
}

function memberCompletion(
  globals: readonly Completion[],
  receivers: ReadonlyMap<string, readonly Completion[]>,
  commonMembers: readonly Completion[],
): CompletionSource {
  const identifier = /[\p{L}\p{N}_$]+$/u;
  const validFor = /^[\p{L}\p{N}_$]*$/u;

  return (context) => {
    const word = context.matchBefore(identifier);
    const from = word?.from ?? context.pos;
    const receiver = context.matchBefore(/[\p{L}\p{N}_$]+[?]?\.[\p{L}\p{N}_$]*$/u)?.text.match(/^[\p{L}\p{N}_$]+/u)?.[0];
    const afterDot = context.state.sliceDoc(Math.max(0, from - 1), from) === '.';

    if (afterDot) {
      return { from, validFor, options: (receiver && receivers.get(receiver)) || commonMembers };
    }
    return word || context.explicit ? { from, validFor, options: globals } : null;
  };
}

const jsArrayMethods = api('method', {
  map: '(callback) → Array', filter: '(predicate) → Array', reduce: '(callback, initialValue) → valeur',
  find: '(predicate) → élément', some: '(predicate) → boolean', every: '(predicate) → boolean',
  sort: '(compareFn) → Array', flatMap: '(callback) → Array', includes: '(value) → boolean',
  toSorted: '(compareFn) → Array · ES2023', toReversed: '() → Array · ES2023', findLast: '(predicate) → élément · ES2023',
  toSpliced: '(start, deleteCount, …items) → Array · ES2023', with: '(index, value) → Array · ES2023',
});
const jsEventMethods = api('method', { addEventListener: '(type, handler, options) → void' });

export const javascriptCompletion = ifNotIn(
  ['String', 'TemplateString', 'LineComment', 'BlockComment', 'RegExp'],
  memberCompletion([
    ...api('variable', { console: 'Console de diagnostic', document: 'DOM · Document' }),
    ...api('class', {
      Array: 'Tableau', Object: 'Objet', Promise: 'Résultat asynchrone', Map: 'Collection clé-valeur',
      Set: 'Collection de valeurs uniques', JSON: 'Sérialisation JSON',
    }),
    ...api('function', { fetch: '(url, options) → Promise<Response>', addEventListener: '(type, handler, options) → void' }),
    ...api('keyword', { const: 'Constante', let: 'Variable locale', await: 'Attendre une Promise', return: 'Valeur de retour' }),
    template('async', 'Fonction asynchrone', 'async function #{nom}(#{paramètres}) {\n\tconst #{résultat} = await #{promesse};\n\treturn #{résultat};\n}'),
    template('function', 'Déclaration de fonction', 'function #{nom}(#{paramètres}) {\n\t#{corps}\n}'),
    template('for', 'Boucle for…of', 'for (const #{élément} of #{collection}) {\n\t#{corps}\n}'),
  ], new Map([
    ['console', api('method', { log: '(…data) → void', warn: '(…data) → void', error: '(…data) → void', table: '(data, columns) → void' })],
    ['Object', api('method', { keys: '(object) → string[]', values: '(object) → Array', entries: '(object) → [clé, valeur][]', fromEntries: '(entries) → Object' })],
    ['Promise', api('method', { all: '(promises) → Promise<Array>', allSettled: '(promises) → Promise<Array>', resolve: '(value) → Promise' })],
    ['JSON', api('method', { parse: '(text, reviver) → valeur', stringify: '(value, replacer, space) → string' })],
    ['document', [...api('method', { querySelector: '(selector) → Element | null', querySelectorAll: '(selector) → NodeList' }), ...jsEventMethods]],
    ['Array', api('method', { from: '(iterable, mapFn) → Array', isArray: '(value) → boolean', of: '(…items) → Array' })],
  ]), [...jsArrayMethods, ...jsEventMethods]),
);

export const csharpCompletion = ifNotIn(['string', 'comment'], memberCompletion([
  ...api('class', { Console: 'System.Console', StringBuilder: 'System.Text.StringBuilder', Exception: 'System.Exception' }),
  ...api('keyword', { record: 'Type avec égalité par valeur', await: 'Attendre une Task', var: 'Inférence de type', string: 'System.String' }),
  template('List<T>', 'System.Collections.Generic', 'List<#{T}>', 'class'),
  template('Dictionary<TKey, TValue>', 'System.Collections.Generic', 'Dictionary<#{TKey}, #{TValue}>', 'class'),
  template('IEnumerable<T>', 'System.Collections.Generic', 'IEnumerable<#{T}>', 'interface'),
  template('Task<T>', 'System.Threading.Tasks', 'Task<#{T}>', 'class'),
  template('async', 'Méthode asynchrone', 'async Task<#{T}> #{Nom}(#{paramètres})\n{\n\treturn await #{tâche};\n}'),
  template('using', 'Importer un espace de noms', 'using #{System.Linq};'),
  template('try', 'Gestion des exceptions · try/catch', 'try\n{\n\t#{instructions}\n}\ncatch (#{Exception} #{ex})\n{\n\t#{traitement}\n}'),
  template('prop', 'Propriété automatique', 'public #{type} #{Nom} { get; set; }'),
  template('cw', 'Console.WriteLine', 'Console.WriteLine(#{valeur});'),
  template('foreach', 'Parcourir une collection', 'foreach (var #{élément} in #{collection})\n{\n\t#{instructions}\n}'),
], new Map([
  ['Console', api('method', { WriteLine: '(valeur) → void', Write: '(valeur) → void', ReadLine: '() → string?' })],
  ['string', api('method', { IsNullOrWhiteSpace: '(string?) → bool', IsNullOrEmpty: '(string?) → bool', Join: '(séparateur, valeurs) → string' })],
  ['Task', api('method', { WhenAll: '(tâches) → Task', WhenAny: '(tâches) → Task', Run: '(action) → Task' })],
]), api('method', {
  Where: '(prédicat) → IEnumerable<T>', Select: '(projection) → IEnumerable<TResult>',
  OrderBy: '(clé) → IOrderedEnumerable<T>', GroupBy: '(clé) → groupes',
  FirstOrDefault: '([prédicat]) → T?', ToList: '() → List<T>', Any: '([prédicat]) → bool', Count: '([prédicat]) → int',
  Add: '(élément) → void', Append: '(valeur) → StringBuilder', ToString: '() → string',
})));

export function editorCompletionSources(language: EditorLanguage, catalog: SqlCatalog, schemaTables?: readonly SqlSchemaTable[]) {
  switch (language) {
    case 'sql':
      return [sqlSchemaCompletion(catalog, schemaTables), tsqlSnippetCompletion, keywordCompletionSource(MSSQL, true)];
    case 'javascript':
      return [javascriptCompletion, localCompletionSource];
    case 'razor':
      return [ifNotIn(['String', 'Comment'], completeFromList(
        ['@page', '@code', '@inject', '@using', '@onclick', '@bind', 'EditForm', 'NavLink']
          .map((label) => ({ label, type: 'keyword' })),
      )), csharpCompletion];
    case 'csharp':
      return [csharpCompletion];
    case 'html':
      return [];
  }
}
