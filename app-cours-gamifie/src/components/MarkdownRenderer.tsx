import { createContext, useContext, useState } from 'react';
import { Check, Copy, Terminal, Workflow } from 'lucide-react';
import { tokenizeCsharp } from '../core/csharp';
import { tokenizeJs } from '../core/js-linter';
import type { WikiTarget } from '../core/wikilinks';

interface MarkdownRendererProps {
  markdown: string;
  filePath?: string;
  checkedChecklistIds?: string[];
  onToggleChecklist?: (itemId: string) => void;
  onJumpSectionRef?: (ref: string) => void;
}

export const WikiNavigation = createContext<{
  resolve: (target: string, sourcePath: string) => WikiTarget | undefined;
  open: (target: WikiTarget) => void;
} | null>(null);

export function CsharpHighlight({ code }: { code: string }) {
  return <>{tokenizeCsharp(code).map(({ text, kind, offset }) =>
    kind ? <span key={offset} className={`cs-token-${kind}`}>{text}</span> : text)}</>;
}

const CALLOUT_LABELS: Record<string, string> = {
  question: 'Exercice', tip: 'Indice', success: 'Corrigé', warning: 'Attention',
  info: 'Information', abstract: 'Résumé', note: 'Note', important: 'Important',
};

const BOX_DRAWING_RE = /[\u2500-\u257F]|^\s*\+(?:[-=]+\+)+\s*$/m;
const SQL_KEYWORDS = new Set(
  ('ADD ALL ALTER AND ANY AS ASC BEGIN BETWEEN BY CASE CAST CATCH CHECK COLLATE COLUMN COMMIT CONSTRAINT CREATE CROSS ' +
   'CURRENT_TIMESTAMP DECLARE DEFAULT DELETE DESC DISTINCT DROP ELSE END EXCEPT EXEC EXECUTE EXISTS FETCH FOREIGN FOR FROM ' +
   'FULL FUNCTION GO GROUP HAVING IF IN INDEX INNER INSERT INTERSECT INTO IS JOIN KEY LEFT LIKE MERGE NEXT NOT NULL OFFSET ' +
   'ON OR ORDER OUTER OUTPUT OVER PARTITION PRIMARY PROCEDURE RANGE REFERENCES RETURN RIGHT ROLLBACK ROWS SELECT SET TABLE ' +
   'THEN THROW TOP TRAN TRANSACTION TRIGGER TRUNCATE TRY UNION UNIQUE UPDATE USE VALUES VIEW WHEN WHERE WHILE WITH ' +
   'APPLY COUNT SUM AVG MIN MAX ROW_NUMBER DENSE_RANK RANK COALESCE CONVERT ISNULL').split(' '),
);

export function SqlHighlight({ code }: { code: string }) {
  const pattern = /(?<comment>--[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$))|(?<string>[Nn]?'(?:''|[^'])*(?:'|$))|\[(?:\]\]|[^\]])*\]|"(?:""|[^"])*"|[@#]+\w+|(?<number>0[xX][\da-fA-F]+\b|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?(?!\w))|(?<word>[\p{L}_][\p{L}\p{N}_$]*)/gu;
  const tokens: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of code.matchAll(pattern)) {
    const [value] = match;
    const groups = match.groups;
    const kind = groups?.comment ? 'comment'
      : groups?.string ? 'string'
      : groups?.number ? 'number'
      : groups?.word && SQL_KEYWORDS.has(value.toUpperCase()) ? 'keyword'
      : null;

    tokens.push(code.slice(cursor, match.index));
    tokens.push(kind ? <span key={match.index} className={`sql-token-${kind}`}>{value}</span> : value);
    cursor = match.index + value.length;
  }

  return <>{tokens}{code.slice(cursor)}</>;
}

export function JavascriptHighlight({ code }: { code: string }) {
  return <>{tokenizeJs(code).map(({ text, kind, offset }) =>
    kind ? <span key={offset} className={`js-token-${kind}`}>{text}</span> : text)}</>;
}

function HtmlHighlight({ code }: { code: string }) {
  const parts = code.split(/(<!--[\s\S]*?(?:-->|$)|<script\b[^>]*>[\s\S]*?<\/script\s*>|<\/?[a-z!](?:[^>"']|"[^"]*"|'[^']*')*>)/gi);
  return <>{parts.map((part, index) => {
    if (part.startsWith('<!--')) return <span key={index} className="js-token-comment">{part}</span>;
    const script = part.match(/^(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)$/i);
    if (script) return <span key={index}><HtmlHighlight code={script[1]} />
      <JavascriptHighlight code={script[2]} /><HtmlHighlight code={script[3]} /></span>;
    const tag = part.match(/^(<\/?[\w!-]+)([\s\S]*?)(\/?>)$/);
    if (!tag) return part;
    const attributes = tag[2].split(/("[^"]*"|'[^']*'|\b\d+(?:\.\d+)?\b)/g);
    return <span key={index} className="js-token-keyword">{tag[1]}{attributes.map((value, i) => i % 2
      ? <span key={i} className={/^["']/.test(value) ? 'js-token-string' : 'js-token-number'}>{value}</span>
      : value)}{tag[3]}</span>;
  })}</>;
}

function CodeCard({ code, lang }: { code: string; lang: string }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const language = lang.toLowerCase();
  const isSql = ['sql', 'tsql', 't-sql'].includes(language);
  const isCsharp = ['csharp', 'cs'].includes(language);
  const isJs = ['js', 'javascript', 'ts', 'typescript', 'mjs', 'cjs'].includes(language);
  const isHtml = language === 'html';
  const isAscii = language === 'ascii' || language === 'diagram' || (!isSql && !isCsharp && !isJs && !isHtml && BOX_DRAWING_RE.test(code));
  const Icon = isAscii ? Workflow : Terminal;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    setTimeout(() => setCopyState('idle'), 1500);
  };

  return (
    <figure className="code-card" data-diagram={isAscii}>
      <figcaption className="code-card-header">
        <span className="code-card-label"><Icon size={15} aria-hidden="true" /> {isAscii ? 'Diagramme' : isCsharp ? 'C#' : lang ? lang.toUpperCase() : 'Code'}</span>
        <button type="button" onClick={copy} className="code-copy">
          {copyState === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span aria-live="polite">{copyState === 'copied' ? 'Copié' : copyState === 'error' ? 'Copie impossible' : 'Copier'}</span>
        </button>
      </figcaption>
      <pre className={isAscii ? 'ascii-diagram' : undefined} tabIndex={0} aria-label={isAscii ? 'Diagramme en texte' : 'Bloc de code'}>
        <code>{isSql ? <SqlHighlight code={code} /> : isCsharp ? <CsharpHighlight code={code} />
          : isJs ? <JavascriptHighlight code={code} /> : isHtml ? <HtmlHighlight code={code} /> : code}</code>
      </pre>
    </figure>
  );
}

export function inlineMarkdown(
  text: string,
  onJumpSectionRef?: MarkdownRendererProps['onJumpSectionRef'],
  wiki: (target: string, label: string) => React.ReactNode = (_, label) => label,
): React.ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\[\[[^\]\n]+\]\]|\[[^\]\n]+\]\([^)\n]+\)|§\d+(?:\.\d+)*|\*\*\*[^*]+\*\*\*|\*\*(?:[^*]|\*(?!\*))*\*\*|\*(?![\s*])(?:[^*]*?\S)?\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-blue-800"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('***') && tok.endsWith('***')) {
      return <strong key={i} className="font-semibold text-slate-900"><em>{inlineMarkdown(tok.slice(3, -3), onJumpSectionRef, wiki)}</em></strong>;
    }
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {inlineMarkdown(tok.slice(2, -2), onJumpSectionRef, wiki)}
        </strong>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*')) {
      return <em key={i}>{inlineMarkdown(tok.slice(1, -1), onJumpSectionRef, wiki)}</em>;
    }
    if (tok.startsWith('[[') && tok.endsWith(']]')) {
      const [target, label = target] = tok.slice(2, -2).replace(/\\\|/g, '|').split('|');
      return <span key={i}>{wiki(target, label)}</span>;
    }
    const link = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^https?:\/\//i.test(link[2])) {
      return <a key={i} href={link[2]} className="wiki-link" target="_blank" rel="noreferrer">{link[1]}</a>;
    }
    if (link) return <span key={i}>{wiki(link[2], link[1])}</span>;
    if (/^§\d+(?:\.\d+)*$/.test(tok) && onJumpSectionRef) {
      return (
        <a
          key={i}
          href="#main-content"
          onClick={(event) => {
            event.preventDefault();
            onJumpSectionRef(tok.slice(1));
          }}
          className="mx-0.5 inline-flex items-center rounded bg-violet-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-violet-700 hover:bg-violet-100"
        >
          {tok}
        </a>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export function MarkdownRenderer({
  markdown,
  filePath = '',
  checkedChecklistIds = [],
  onToggleChecklist,
  onJumpSectionRef,
}: MarkdownRendererProps) {
  const navigation = useContext(WikiNavigation);
  const renderInline = (value: string) => inlineMarkdown(value, onJumpSectionRef, (target, label) => {
    const destination = navigation?.resolve(target, filePath);
    if (!navigation || !destination) {
      return <span className="wiki-unresolved" title={`Lien introuvable · ${target}`}>{label}</span>;
    }
    if (destination.kind === 'download') {
      return <a className="wiki-link" download={destination.fileName}
        href={`data:text/plain;charset=utf-8,${encodeURIComponent(destination.text)}`}>{label}</a>;
    }
    return <a href="#main-content" className="wiki-link" onClick={(event) => {
      event.preventDefault();
      navigation.open(destination);
    }}>{label}</a>;
  });
  let checklistCounter = 0;
  const nextChecklistId = () => `${filePath}#chk-${checklistCounter++}`;
  return <div className="markdown-body">{renderBlocks(markdown, {
    renderInline, nextChecklistId, checkedChecklistIds, onToggleChecklist,
  })}</div>;
}

function renderBlocks(markdown: string, options: {
  renderInline: (value: string) => React.ReactNode;
  nextChecklistId: () => string;
  checkedChecklistIds: string[];
  onToggleChecklist: MarkdownRendererProps['onToggleChecklist'];
}): React.ReactNode[] {
  const { renderInline, nextChecklistId, checkedChecklistIds, onToggleChecklist } = options;
  const lines = markdown.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(<CodeCard key={`code-${i}`} code={buf.join('\n')} lang={lang} />);
      continue;
    }

    // Horizontal rule
    if (/^---+\s*$/.test(line.trim())) {
      elements.push(<hr key={`hr-${i}`} className="my-5 border-slate-200" />);
      i++;
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const content = renderInline(hMatch[2]);
      if (level === 1) {
        elements.push(
          <h1 key={`h-${i}`}>
            {content}
          </h1>
        );
      } else if (level === 2) {
        elements.push(
          <h2 key={`h-${i}`}>
            {content}
          </h2>
        );
      } else if (level === 3) {
        elements.push(
          <h3 key={`h-${i}`}>
            {content}
          </h3>
        );
      } else {
        elements.push(
          <h4 key={`h-${i}`}>
            {content}
          </h4>
        );
      }
      i++;
      continue;
    }

    // Wikilink aliases and inline code may contain pipes inside a table cell.
    if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const parseRow = (row: string) => {
        const cells = [''];
        const value = row.trim().replace(/^\|/, '').replace(/\|$/, '');
        for (const [token] of value.matchAll(/\[\[[^\]]+\]\]|`[^`]+`|\\\||\||[^|\\`\[]+|./g)) {
          if (token === '|') cells.push('');
          else cells[cells.length - 1] += token.replace(/\\\|/g, '|');
        }
        return cells.map((cell) => cell.trim());
      };

      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      elements.push(
        <div key={`tbl-${i}`} className="markdown-table" tabIndex={0} role="region" aria-label="Tableau du cours">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 font-semibold text-slate-700">
              <tr>
                {headers.map((h, hi) => (
                  <th key={hi} scope="col" className="px-3 py-2">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {rows.map((row, ri) => (
                <tr key={ri} className="hover:bg-slate-50/70">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 text-slate-700">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote / Callout
    if (line.trim().startsWith('>')) {
      const qLines: string[] = [];
      let quotedFence = false;
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        const inner = lines[i].replace(/^\s*>[ \t]?/, '');
        if (qLines.length && !quotedFence && inner.startsWith('[!')) break;
        qLines.push(inner);
        if (/^\s*```/.test(inner)) quotedFence = !quotedFence;
        i++;
      }
      const callout = qLines[0].match(/^\[!(\w+)\]([+-])?\s*(.*)$/);
      if (callout) {
        const [, name, fold, title] = callout;
        const kind = name.toLowerCase();
        const label = renderInline(title || CALLOUT_LABELS[kind] || name);
        const body = <div className="obsidian-callout-body">{renderBlocks(qLines.slice(1).join('\n'), options)}</div>;
        elements.push(fold ? (
          <details key={`callout-${i}`} className="obsidian-callout" data-kind={kind} open={fold === '+' || undefined}>
            <summary>{label}</summary>
            {body}
          </details>
        ) : (
          <aside key={`callout-${i}`} className="obsidian-callout" data-kind={kind}>
            <div className="obsidian-callout-title">{label}</div>
            {body}
          </aside>
        ));
        continue;
      }
      const joined = qLines.join(' ').trim();
      const isWarning = /⚠️|attention|danger|piège/i.test(joined);
      const isGood = /✅|bonne pratique|astuce|💡/i.test(joined);
      const cls = isWarning
        ? 'border-amber-400 bg-amber-50/80 text-amber-950'
        : isGood
          ? 'border-emerald-400 bg-emerald-50/80 text-emerald-950'
          : 'border-blue-400 bg-blue-50/70 text-slate-800';
      elements.push(
        <blockquote key={`bq-${i}`} className={`my-4 rounded-r-xl border-l-4 p-4 leading-relaxed ${cls}`}>
          {renderInline(joined)}
        </blockquote>
      );
      continue;
    }

    // Interactive checklist item
    const chkMatch = line.match(/^\s*-\s*\[([ xX])\]\s+(.+)$/);
    if (chkMatch) {
      const itemId = nextChecklistId();
      const checked = checkedChecklistIds.includes(itemId);
      elements.push(
        <label
          key={`chk-${i}`}
          className={`markdown-checklist ${checked ? 'is-checked' : ''}`}
        >
          <input
            type="checkbox"
            checked={checked}
            disabled={!onToggleChecklist}
            onChange={() => onToggleChecklist?.(itemId)}
          />
          <span>{renderInline(chkMatch[2])}</span>
        </label>
      );
      i++;
      continue;
    }

    // Bullet / numbered lists
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const listItems: string[] = [];
      const isOrdered = /^\s*\d+\./.test(line);
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i]) && !/^\s*-\s*\[[ xX]\]/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''));
        i++;
      }
      const Tag = isOrdered ? 'ol' : 'ul';
      elements.push(
        <Tag
          key={`list-${i}`}
          className={`markdown-list ${
            isOrdered ? 'list-decimal' : 'list-disc'
          }`}
        >
          {listItems.map((it, idx) => (
            <li key={idx}>{renderInline(it)}</li>
          ))}
        </Tag>
      );
      continue;
    }

    // Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph
    const start = i;
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^---+\s*$/.test(lines[i].trim()) &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i])
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (i === start) pLines.push(lines[i++].trim());
    elements.push(
      <p key={`p-${i}`}>
        {renderInline(pLines.join(' '))}
      </p>
    );
  }

  return elements;
}
