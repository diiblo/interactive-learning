type TokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'template';
interface Token {
  text: string;
  offset: number;
  kind?: TokenKind;
}

const keywords = new Set((
  'abstract any as async await bigint boolean break case catch class const constructor continue debugger declare default delete do else enum export extends false finally for from function get if implements import in instanceof interface keyof let never new null number object of private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unknown var void while yield'
).split(' '));

export function tokenizeJs(code: string): Token[] {
  const pattern = /(?<comment>\/\/[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$))|(?<template>`(?:\\[\s\S]|[^`\\])*(?:`|$))|(?<string>"(?:\\[\s\S]|[^"\\\r\n])*"?|'(?:\\[\s\S]|[^'\\\r\n])*'?)|(?<number>0(?:x[\da-f_]+|b[01_]+|o[0-7_]+)n?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:e[+-]?[\d_]+)?n?)|(?<word>[$_\p{L}][$\w\p{L}\p{M}]*)|===|!==|==|!=|\?\.|\+=|=>|\s+|./gisu;
  const regexLiteral = /\/(?:\\[^\r\n]|\[(?:\\[^\r\n]|[^\]\\\r\n])*\]|[^/[\\\r\n])+\/[dgimsuvy]*/y;
  const result: Token[] = [];
  let previous = '';
  for (let match = pattern.exec(code); match; match = pattern.exec(code)) {
    const groups = match.groups!;
    let text = match[0];
    let kind: TokenKind | undefined;
    if (groups.comment) kind = 'comment';
    else if (groups.template) kind = 'template';
    else if (groups.string) kind = 'string';
    else if (groups.number) kind = 'number';
    else if (keywords.has(text)) kind = 'keyword';
    else if (text === '/' && (!previous || /^[=([!{;:,?]$/.test(previous) || ['return', '=>', 'throw'].includes(previous))) {
      regexLiteral.lastIndex = match.index;
      const literal = regexLiteral.exec(code);
      if (literal) {
        text = literal[0];
        kind = 'string';
        pattern.lastIndex = regexLiteral.lastIndex;
      }
    }
    result.push({ text, offset: match.index, kind });
    if (kind !== 'comment' && text.trim()) previous = text;
  }
  return result;
}

const messages = {
  var: 'Préférer const ou let pour limiter la portée.',
  equality: 'Utiliser === ou !== pour éviter la conversion implicite.',
  eval: 'Éviter eval() et traiter la saisie comme des données.',
  innerHTML: 'Préférer textContent ou createElement pour afficher des données non fiables.',
  promise: 'Gérer le rejet avec catch(), un gestionnaire de rejet ou await dans un try/catch.',
};

type Rule = keyof typeof messages;

function findCallEnd(tokens: string[], start: number) {
  let depth = 1;
  let hasExtraArgument = false;
  let end = start + 1;
  for (; end < tokens.length; end++) {
    const token = tokens[end];
    if (token === ',' && depth === 1 && tokens[end + 1] !== ')') hasExtraArgument = true;
    if (['(', '{', '['].includes(token)) depth++;
    if ([')', '}', ']'].includes(token) && --depth === 0) break;
  }
  return { end, hasExtraArgument };
}

function receiverStart(tokens: string[], end: number) {
  let index = end;
  while (index > 0) {
    if (tokens[index] === ')') {
      let depth = 1;
      while (--index > 0 && depth > 0) {
        if (tokens[index] === ')') depth++;
        if (tokens[index] === '(') depth--;
        if (!depth) break;
      }
      if (/^[\p{L}_$]/u.test(tokens[index - 1] ?? '') &&
        !['await', 'return'].includes(tokens[index - 1])) index--;
    }
    if (['.', '?.'].includes(tokens[index - 1])) index -= 2;
    else if (tokens[index] !== ')') break;
  }
  return index;
}

export function lintJs(code: string): { id: Rule; line: number; message: string }[] {
  const tokens = tokenizeJs(code).filter((token) => token.kind !== 'comment' && token.text.trim());
  const words = tokens.map(({ text, kind }) => kind === 'string' || kind === 'template' ? '_literal_' : text);
  const findings: { id: Rule; line: number; message: string }[] = [];
  let line = 1;
  let newline = code.indexOf('\n');
  let checkedChainEnd = 0;
  const add = (id: Rule) => findings.push({ id, line, message: messages[id] });

  for (const [index, token] of tokens.entries()) {
    while (newline !== -1 && newline < token.offset) {
      line++;
      newline = code.indexOf('\n', newline + 1);
    }
    const value = words[index];
    const previous = words[index - 1];
    const next = words[index + 1];
    if (value === 'var' && !['.', '?.'].includes(previous) && next !== ':') add('var');
    if (value === '==' || value === '!=') add('equality');
    if (value === 'eval' && (next === '(' || (next === '?.' && words[index + 2] === '('))) add('eval');
    const propertyAssignment = value === 'innerHTML' && ['.', '?.'].includes(previous) ? index + 1
      : previous === '[' && next === ']' && /^["']innerHTML["']$/.test(token.text) ? index + 2 : -1;
    if (['=', '+='].includes(words[propertyAssignment]) && !/^(?:''|"")$/.test(tokens[propertyAssignment + 1]?.text ?? '')) {
      add('innerHTML');
    }

    const member = previous === '.' || previous === '?.';
    const startsChain = next === '(' && (value === 'fetch' || value === 'then' && member ||
      value === 'Promise' && previous === 'new' ||
      words[index - 2] === 'Promise' && previous === '.' && /^(resolve|reject|all|race|any|allSettled)$/.test(value));
    if (index < checkedChainEnd || !startsChain) continue;

    const start = member ? receiverStart(words, index - 2) : index - Number(previous === 'new');
    const delegated = ['await', 'return', '=>', '='].includes(words[start - 1]);
    let call = findCallEnd(words, index + 1);
    let handled = value === 'then' && call.hasExtraArgument;
    while (['.', '?.'].includes(words[call.end + 1]) && words[call.end + 3] === '(') {
      const method = words[call.end + 2];
      call = findCallEnd(words, call.end + 3);
      if (method === 'catch' || method === 'then' && call.hasExtraArgument) handled = true;
    }
    checkedChainEnd = call.end + 1;
    if (!handled && !delegated) add('promise');
  }
  return findings;
}
