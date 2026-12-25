const KEYWORDS = new Set((
  'abstract as async await base break case catch checked class const continue default delegate do else enum event ' +
  'explicit extern false finally fixed for foreach from get global goto if implicit in init interface internal is ' +
  'join let lock namespace new null operator out override params partial private protected public readonly record ref ' +
  'required return sealed select set sizeof stackalloc static struct switch this throw true try typeof unchecked unsafe ' +
  'using value var virtual volatile when where while with yield'
).split(' '));
const TYPES = new Set((
  'bool byte char decimal double dynamic float int long nint nuint object sbyte short string uint ulong ushort void ' +
  'Action Array Console DateOnly DateTime DateTimeOffset Dictionary Exception File FileStream Func HashSet HttpClient ' +
  'IDisposable IEnumerable IList IOException List Math Nullable Queue Stream StreamReader StreamWriter Task TimeSpan'
).split(' '));

// shortcut: interpolated strings are highlighted as one token, including interpolation expressions.
const TOKEN_PATTERN = /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(?<string>\$*(?<delimiter>"{3,})[\s\S]*?(?:\k<delimiter>|$)|(?:\$@|@\$|@)"(?:""|[^"])*(?:"|$)|\$?"(?:\\[^\n]|[^"\\\n])*(?:"|(?=\n|$))|'(?:\\[^\n]|[^'\\\n])*(?:'|(?=\n|$)))|(?<number>\b(?:0x[\da-fA-F_]+|0b[01_]+)[uUlL]*\b|\b\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d[\d_]*)?[fFdDmMuUlL]*\b)|(?<word>@?[\p{L}_][\p{L}\p{N}_]*)/gu;

type TokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'type' | null;
export interface CsharpToken { text: string; kind: TokenKind; offset: number }

export function tokenizeCsharp(code: string): CsharpToken[] {
  const result: CsharpToken[] = [];
  let cursor = 0;
  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const value = match[0];
    const kind = match.groups?.comment ? 'comment'
      : match.groups?.string ? 'string'
      : match.groups?.number ? 'number'
      : KEYWORDS.has(value) ? 'keyword'
      : TYPES.has(value) ? 'type' : null;
    if (match.index > cursor) result.push({ text: code.slice(cursor, match.index), kind: null, offset: cursor });
    result.push({ text: value, kind, offset: match.index });
    cursor = match.index + value.length;
  }
  if (cursor < code.length) result.push({ text: code.slice(cursor), kind: null, offset: cursor });
  return result;
}

const LINT_RULES = [
  { id: 'CS-01', pattern: /\b(?:class|struct|interface|enum|record(?:\s+(?:class|struct))?)\s+([\p{Ll}_][\p{L}\p{N}_]*)/gu,
    message: 'Utilise PascalCase pour le nom du type.' },
  { id: 'CS-02', pattern: /\b(?:public|protected)\s+(?:(?:static|virtual|override|sealed|abstract|async)\s+)*[\w<>?\[\],]+\s+([\p{Ll}_][\p{L}\p{N}_]*)\s*\(/gu,
    message: 'Utilise PascalCase pour le nom de la méthode publique ou protégée.' },
  { id: 'CS-03', pattern: /\bvar\s+\w+\s*=\s*(?:null\b|default\s*;|new\s*\()/g,
    message: 'Indique le type explicitement lorsque l’initialisation ne permet pas de déduire le type.' },
  { id: 'CS-04', pattern: /\b(?:string|object)\s+\w+\s*=\s*null\b/g,
    message: 'Utilise un type nullable si null est une valeur attendue.' },
  { id: 'CS-05', pattern: /\basync\s+void\s+\w+\s*\((?![^)]*\b\w*EventArgs\b)[^)]*\)/g,
    message: 'Préfère async Task pour permettre à l’appelant d’attendre la fin. Réserve async void aux événements.' },
  { id: 'CS-06', pattern: /^\s*(?!\s*(?:using\b|await\s+using\b))(?:var|FileStream|StreamReader|StreamWriter|SqlConnection|SqlCommand)\s+\w+\s*=\s*(?:new\s+(?:FileStream|StreamReader|StreamWriter|SqlConnection|SqlCommand)\s*\(|File\.(?:Open|OpenRead|OpenWrite|Create)\s*\()/gm,
    message: 'Pense à using pour libérer la ressource IDisposable, ou vérifie sa libération explicite.' },
];

export function lintCsharp(code: string) {
  const source = tokenizeCsharp(code).map(({ text, kind }) =>
    kind === 'comment' || kind === 'string' ? text.replace(/[^\n]/g, ' ') : text).join('');
  return LINT_RULES.flatMap(({ id, pattern, message }) =>
    Array.from(source.matchAll(pattern), (match) => ({
      id, message, line: source.slice(0, match.index + match[0].search(/\S/)).split('\n').length,
    }))).sort((a, b) => a.line - b.line);
}

export function reviewCsharp(code: string, solutionCodes: string[], starterCode = '') {
  const normalize = (source: string) => tokenizeCsharp(source)
    .flatMap(({ text, kind }) => kind === 'comment' ? [] : kind === 'string' ? [text]
      : text.match(/[\p{L}\p{N}_]+|>>>=|>>>|>>=|<<=|\?\?=|>>|<<|\?\?|\?\.|\+\+|--|=>|&&|\|\||[=!<>+\-*/%&|^]=|[^\s]/gu) ?? []);
  const attempt = normalize(code);
  const matches = (reference: string) => {
    const tokens = normalize(reference);
    return tokens.length === attempt.length && tokens.every((token, index) => token === attempt[index]);
  };
  return {
    hasCode: attempt.some((token) => /[\p{L}\p{N}]/u.test(token)),
    matchesStarter: Boolean(starterCode) && matches(starterCode),
    matchesReference: attempt.length > 0 &&
      solutionCodes.length > 0 && matches(solutionCodes.join('\n')),
  };
}
