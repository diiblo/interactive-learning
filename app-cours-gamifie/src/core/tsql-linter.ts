export interface LintFinding {
  code: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  sectionRef: string;
  line?: number;
}

type SqlToken = string | SqlToken[];

interface SqlScope {
  tokens: SqlToken[];
  where: SqlToken[];
  from: number;
}

const CLAUSE_END = /^(?:GROUP|HAVING|ORDER|OPTION|UNION|EXCEPT|INTERSECT|OFFSET|FOR)$/;
const STATEMENT_START = /^(?:SELECT|UPDATE|DELETE|INSERT|CREATE|ALTER|DROP|SET|RETURN|COMMIT|ROLLBACK)$/;

function parseScopes(sql: string): SqlScope[] {
  const tokens = /^\s*GO[ \t]*(?:--[^\r\n]*)?$|--[^\r\n]*|\/\*[\s\S]*?\*\/|N?'(?:''|[^'])*'|\[(?:\]\]|[^\]])*\]|"(?:""|[^"])*"|[@#\w]+|<>|!=|[^\s]/gim;
  const root = { tokens: [] as SqlToken[], offsets: [] as number[] };
  const stack = [root];
  const groups = [root];
  for (const match of sql.matchAll(tokens)) {
    const [raw] = match;
    if (raw.startsWith('--') || raw.startsWith('/*')) continue;
    const current = stack[stack.length - 1];
    if (raw === ')') {
      if (stack.length > 1) stack.pop();
      continue;
    }
    current.offsets.push(match.index);
    if (raw === '(') {
      const group = { tokens: [] as SqlToken[], offsets: [] as number[] };
      current.tokens.push(group.tokens);
      stack.push(group);
      groups.push(group);
    } else if (/^\s*GO(?:[ \t]*--.*)?\s*$/i.test(raw)) {
      current.tokens.push(';');
    } else {
      current.tokens.push(/^N?'/i.test(raw) ? "'…'" : raw.toUpperCase());
    }
  }

  const scopes: SqlScope[] = [];
  for (const { tokens, offsets } of groups) {
    let start = 0;
    for (let index = 0; index <= tokens.length; index++) {
      const token = tokens[index];
      const isMutationSet = token === 'SET' && tokens[start] === 'UPDATE';
      const isCreateOrAlter = token === 'ALTER' && tokens[index - 2] === 'CREATE' && tokens[index - 1] === 'OR';
      const isStatementStart = typeof token === 'string' && STATEMENT_START.test(token) && !isMutationSet && !isCreateOrAlter;
      if (index === tokens.length || token === ';' || (index > start && isStatementStart)) {
        const statement = tokens.slice(start, index);
        const where = statement.indexOf('WHERE');
        const end = statement.findIndex((part, position) => position > where && typeof part === 'string' && CLAUSE_END.test(part));
        if (statement.length) scopes.push({
          tokens: statement,
          where: where === -1 ? [] : statement.slice(where + 1, end === -1 ? undefined : end),
          from: offsets[start],
        });
        start = token === ';' ? index + 1 : index;
      }
    }
  }
  return scopes;
}

function adjacentTokens(tokens: SqlToken[], first: RegExp, second: RegExp): boolean {
  return tokens.some((token, index) => {
    const next = tokens[index + 1];
    return typeof token === 'string' && first.test(token) && typeof next === 'string' && second.test(next);
  });
}

function hasFunction(tokens: SqlToken[], name: RegExp): boolean {
  const groups = [tokens];
  for (const group of groups) {
    if (group.some((token, index) => {
      if (!Array.isArray(token)) return name.test(token) && Array.isArray(group[index + 1]);
      groups.push(token);
      return false;
    })) return true;
  }
  return false;
}

function objectName(tokens: SqlToken[], keyword: RegExp): SqlToken | undefined {
  const index = tokens.findIndex((token) => typeof token === 'string' && keyword.test(token));
  if (index < 0) return undefined;
  return tokens[index + (tokens[index + 2] === '.' ? 3 : 1)];
}

function hasWildcardProjection(tokens: SqlToken[]): boolean {
  const from = tokens.indexOf('FROM');
  const select = tokens.indexOf('SELECT');
  return select >= 0 && from > select && tokens[from - 1] === '*' &&
    tokens.slice(select + 1, from - 1).every((part) => part === 'TOP' || Array.isArray(part));
}

export function lintTsql(sql: string, exerciseId?: string, includeLine = false): LintFinding[] {
  const findings: LintFinding[] = [];
  const scopes = parseScopes(sql);
  const findScope = (predicate: (tokens: SqlToken[], where: SqlToken[]) => boolean) =>
    scopes.find(({ tokens, where }) => predicate(tokens, where));
  const report = (scope: SqlScope | undefined, finding: LintFinding) => {
    if (!scope) return;
    findings.push(includeLine ? { ...finding, line: sql.slice(0, scope.from).split(/\r\n?|\n/).length } : finding);
  };

  // TSQL-01: = NULL / != NULL / <> NULL
  report(findScope((tokens) => adjacentTokens(tokens, /^(?:=|!=|<>)$/, /^NULL$/)), {
    code: 'TSQL-01',
    severity: exerciseId === '3.4' ? 'error' : 'warning',
    message: 'Comparer à NULL avec = ou != renvoie toujours UNKNOWN. Utilisez IS NULL ou IS NOT NULL.',
    sectionRef: '§3.2.5',
  });

  // TSQL-02: UPDATE or DELETE without WHERE (outside explicit ROLLBACK exercise 6.2)
  if (!(exerciseId === '6.2' && findScope((tokens) => tokens.includes('ROLLBACK')))) {
    report(findScope((tokens) => !tokens.includes('WHERE') &&
      ((tokens[0] === 'UPDATE' && tokens.includes('SET')) || tokens[0] === 'DELETE')), {
      code: 'TSQL-02',
      severity: 'error',
      message: 'Danger : UPDATE ou DELETE sans clause WHERE affecte toutes les lignes de la table !',
      sectionRef: '§2.5.2',
    });
  }

  // TSQL-03: SELECT * (ignore COUNT(*), EXISTS, and exercises 7.3/8.3/8.5 where SELECT * is in official prompt)
  if (!['7.3', '8.3', '8.5'].includes(exerciseId || '')) {
    report(findScope(hasWildcardProjection), {
      code: 'TSQL-03',
      severity: 'info',
      message: 'Évitez SELECT * en production : listez explicitement les colonnes utiles pour préserver les index couvrants.',
      sectionRef: '§7.6.3',
    });
  }

  // TSQL-04: Non-SARGable function in WHERE
  report(findScope((_tokens, where) => hasFunction(where, /^(?:YEAR|MONTH|DAY|UPPER|LOWER|LEFT|SUBSTRING)$/)), {
    code: 'TSQL-04',
    severity: exerciseId === '7.3' ? 'error' : 'warning',
    message: 'Prédicat non-SARGable : appliquer une fonction sur une colonne dans WHERE empêche l’Index Seek.',
    sectionRef: '§7.6.1',
  });

  // TSQL-05: sp_ prefix on user stored procedures
  report(findScope((tokens) => {
    const name = objectName(tokens, /^PROC(?:EDURE)?$/);
    return tokens[0] === 'CREATE' && typeof name === 'string' && /^SP_/.test(name);
  }), {
    code: 'TSQL-05',
    severity: 'warning',
    message: 'Le préfixe sp_ est réservé aux procédures système dans master. Utilisez le préfixe usp_.',
    sectionRef: 'Annexe F',
  });

  // TSQL-06: Unescaped reserved word as table name
  report(findScope((tokens) => {
    const name = objectName(tokens, /^TABLE$/);
    return tokens[0] === 'CREATE' && typeof name === 'string' && /^(?:ORDER|USER|GROUP|KEY)$/.test(name);
  }), {
    code: 'TSQL-06',
    severity: 'error',
    message: 'Mot réservé SQL Server utilisé comme identifiant : encadrez-le par [...] ou renommez-le.',
    sectionRef: 'Annexe F',
  });

  // TSQL-07: INSERT INTO Table VALUES (...) without explicit column list
  report(findScope((tokens) => tokens[0] === 'INSERT' && tokens.includes('VALUES') && !Array.isArray(tokens[tokens.indexOf('VALUES') - 1])), {
    code: 'TSQL-07',
    severity: 'warning',
    message: 'Nommez toujours explicitement la liste des colonnes dans INSERT INTO Table (col1, col2) VALUES (...).',
    sectionRef: '§2.4.1',
  });

  return findings;
}
