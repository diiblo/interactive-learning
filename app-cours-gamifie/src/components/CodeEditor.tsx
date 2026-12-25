import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { autocompletion, closeBrackets, closeBracketsKeymap, closeCompletion, startCompletion } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab, isolateHistory, toggleComment } from '@codemirror/commands';
import { bracketMatching, indentOnInput, indentUnit } from '@codemirror/language';
import { lintGutter, lintKeymap, setDiagnostics, type Diagnostic } from '@codemirror/lint';
import { Annotation, Compartment, EditorState, Prec } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { drawSelection, EditorView, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from '@codemirror/view';
import { editorCompletionSources, editorLanguages, type EditorLanguage, type SqlCatalog, type SqlSchemaTable } from '../core/editor-intellisense';

interface EditorFinding {
  message: string;
  line?: number;
  severity?: Diagnostic['severity'];
  code?: string;
  id?: string;
  sectionRef?: string;
}

interface CodeEditorProps {
  language: EditorLanguage;
  value: string;
  onChange: (value: string) => void;
  onRun?: (value: string) => void;
  runLabel?: string;
  label: string;
  describedBy?: string;
  findings?: readonly EditorFinding[];
  sqlCatalog?: SqlCatalog;
  schemaTables?: readonly SqlSchemaTable[];
}

const labels = { sql: 'T-SQL', javascript: 'JavaScript', csharp: 'C#', razor: 'Razor', html: 'HTML' };
const externalEdit = Annotation.define<boolean>();

export function CodeEditor({
  language, value, onChange, onRun, runLabel = 'Exécuter', label, describedBy,
  findings, sqlCatalog = 'boutique', schemaTables,
}: CodeEditorProps) {
  const host = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [configuration] = useState(() => new Compartment());
  const inputs = useRef({ value, onChange, onRun });
  const keyboardHelpId = useId();
  const [ready, setReady] = useState(false);
  const [position, setPosition] = useState('1:1');

  const completionSources = useMemo(
    () => editorCompletionSources(language, sqlCatalog, schemaTables),
    [language, sqlCatalog, schemaTables],
  );

  useEffect(() => {
    inputs.current = { value, onChange, onRun };
  }, [value, onChange, onRun]);

  useEffect(() => {
    if (!host.current) return;
    const run = (editor: EditorView) => {
      if (!inputs.current.onRun) return false;
      inputs.current.onRun(editor.state.doc.toString());
      return true;
    };
    const view = new EditorView({
      parent: host.current,
      doc: inputs.current.value,
      extensions: [
        configuration.of([]),
        editorLanguages[language],
        oneDark,
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        drawSelection(),
        bracketMatching(),
        closeBrackets(),
        indentOnInput(),
        EditorState.allowMultipleSelections.of(true),
        EditorState.tabSize.of(4),
        indentUnit.of('    '),
        history(),
        lintGutter(),
        Prec.high(keymap.of([
          { key: 'Mod-Enter', run, preventDefault: true },
          { mac: 'Ctrl-Enter', run, preventDefault: true },
          { key: 'Ctrl-/', run: toggleComment },
        ])),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...lintKeymap, indentWithTab]),
        EditorView.updateListener.of((update) => {
          if (update.selectionSet || update.docChanged) {
            const { state } = update;
            const head = state.selection.main.head;
            const line = state.doc.lineAt(head);
            setPosition(line.number + ':' + (head - line.from + 1));
          }
          if (update.docChanged && !update.transactions.some((transaction) => transaction.annotation(externalEdit))) {
            inputs.current.onChange(update.state.doc.toString());
          }
        }),
      ],
    });
    viewRef.current = view;
    setPosition('1:1');
    setReady(true);
    return () => {
      viewRef.current = null;
      view.destroy();
    };
  }, [configuration, language]);

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: configuration.reconfigure([
        autocompletion({ override: completionSources }),
        EditorView.contentAttributes.of({
          'aria-label': label,
          'aria-describedby': describedBy ? describedBy + ' ' + keyboardHelpId : keyboardHelpId,
          autocapitalize: 'off',
          autocomplete: 'off',
          spellcheck: 'false',
        }),
      ]),
    });
  }, [completionSources, configuration, describedBy, keyboardHelpId, label]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const next = view.state.toText(value);
    if (!view.state.doc.eq(next)) {
      closeCompletion(view);
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: next },
        selection: { anchor: 0 },
        scrollIntoView: true,
        annotations: [externalEdit.of(true), isolateHistory.of('full')],
      });
    }
    const { state } = view;
    const diagnostics = (findings ?? []).map((finding): Diagnostic => {
      const line = state.doc.line(Math.min(Math.max(finding.line ?? 1, 1), state.doc.lines));
      const start = line.text.search(/\S/);
      return {
        from: line.from + Math.max(start, 0),
        to: line.to,
        severity: finding.severity ?? 'warning',
        source: finding.code ?? finding.id,
        message: finding.sectionRef ? finding.message + ' (' + finding.sectionRef + ')' : finding.message,
      };
    });
    view.dispatch(setDiagnostics(state, diagnostics));
  }, [value, findings, language]);

  return (
    <div className="code-editor">
      <div className="code-editor-viewport">
        {!ready && <pre className="code-editor-preview" aria-label={label} aria-describedby={describedBy}><code>{value}</code></pre>}
        <div ref={host} className="code-editor-host" />
      </div>
      <div className="code-editor-status">
        <span className="sr-only" id={keyboardHelpId}>Appuyez sur Échap puis Tab pour quitter l’éditeur.</span>
        <span className="code-editor-language">{labels[language]}</span>
        {completionSources.length > 0 && <button type="button" disabled={!ready} onClick={() => {
          const view = viewRef.current;
          if (!view) return;
          view.focus();
          startCompletion(view);
        }}>
          <kbd>Ctrl</kbd>+<kbd>Espace</kbd> : IntelliSense
        </button>}
        {onRun && <span className="code-editor-run-shortcut"><kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>Entrée</kbd> : {runLabel}</span>}
        <span className="code-editor-position" aria-label={'Position du curseur ' + position}>Lig./Col. {position}</span>
      </div>
    </div>
  );
}
