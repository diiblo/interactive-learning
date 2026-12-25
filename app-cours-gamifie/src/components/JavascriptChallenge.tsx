import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, Code2, Play, Terminal } from 'lucide-react';
import { lintJs } from '../core/js-linter';
import { runJavascript, type JavascriptResult } from '../core/js-sandbox';
import { exerciseRole, type CourseManifest, type JavascriptExerciseNode, type UserProgressState } from '../core/types';
import { CodeEditor } from './CodeEditor';
import { MarkdownRenderer } from './MarkdownRenderer';

export type JavascriptExerciseFilter = 'all' | ReturnType<typeof exerciseRole>;
const ROLE_LABELS: Record<JavascriptExerciseFilter, string> = {
  all: 'Tous',
  core: 'Essentiels',
  practice: 'Entraînement',
  milestone: 'Projets',
};

interface Props {
  manifest: CourseManifest;
  accessibleExerciseIds: ReadonlySet<string>;
  children?: ReactNode;
  exercise: JavascriptExerciseNode;
  progress: UserProgressState;
  roleFilter: JavascriptExerciseFilter;
  onChangeRoleFilter?: (filter: JavascriptExerciseFilter) => void;
  showSolution: boolean;
  onShowSolution?: (show: boolean) => void;
  onSelectExercise: (id: string) => void;
  onCompleteExercise: (exercise: JavascriptExerciseNode, penalty: boolean, code: string) => void;
  onToggleChecklist?: (filePath: string, itemId: string, totalInFile: number) => void;
}

const LOCAL_APIS = /\b(?:document|window|localStorage|sessionStorage|prompt|fetch|XMLHttpRequest|Buffer|setImmediate|process|require|module\s*\.\s*exports)\b|\b(?:import|export)\s|from\s+['"]node:/;

export function JavascriptChallenge({
  manifest, exercise, accessibleExerciseIds, children, progress, roleFilter, onChangeRoleFilter,
  showSolution, onShowSolution, onSelectExercise, onCompleteExercise, onToggleChecklist,
}: Props) {
  const saved = progress.exerciseProgress[exercise.id];
  const [code, setCode] = useState(saved?.lastCode ?? exercise.starterCode);
  const [confirmed, setConfirmed] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<JavascriptResult | null>(null);
  const runScope = useRef<AbortController | null>(null);
  const solutionRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => () => runScope.current?.abort(), []);
  useEffect(() => {
    if (showSolution) solutionRef.current?.querySelector('summary')?.focus();
  }, [showSolution]);

  const findings = useMemo(() => lintJs(code), [code]);
  const needsLocal = exercise.project || exercise.solutionCodes.some((reference) => LOCAL_APIS.test(reference)) ||
    Boolean(exercise.filesAnnexId && manifest.annexes.find((annex) => annex.id === exercise.filesAnnexId)
      ?.files?.some(({ filePath }) => filePath.includes(`${exercise.id}-`) && filePath.endsWith('.html')));
  const canValidate = confirmed && (needsLocal || result?.status === 'ok' || result?.status === 'unavailable');
  const filteredExercises = manifest.exercises.filter((item) => roleFilter === 'all' || exerciseRole(item) === roleFilter);
  const matchesActive = filteredExercises.some((item) => item.id === exercise.id);
  const hasAccessibleMatch = filteredExercises.some((item) => accessibleExerciseIds.has(item.id));

  const updateCode = (value: string) => {
    runScope.current?.abort();
    setCode(value);
    setRunning(false);
    setResult(null);
    setConfirmed(false);
  };

  const run = async (source: string) => {
    if (running || !source.trim()) return;
    const controller = new AbortController();
    runScope.current?.abort();
    runScope.current = controller;
    setRunning(true);
    setResult(null);
    setConfirmed(false);
    const next = await runJavascript(source, controller.signal);
    if (controller.signal.aborted) return;
    setResult(next);
    setRunning(false);
  };

  return (
    <div className="app-width page-stack">
      <section className="surface challenge-toolbar">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <label htmlFor="active-exercise" className="course-kicker"><Code2 size={16} aria-hidden="true" /> Défis JavaScript</label>
          <select id="active-exercise" value={matchesActive ? exercise.id : ''} disabled={!hasAccessibleMatch}
            onChange={(event) => onSelectExercise(event.target.value)}
            className="min-w-0 max-w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm sm:max-w-sm">
            {!matchesActive && <option value="" disabled>{hasAccessibleMatch ? 'Choisir un défi' : 'Aucun défi accessible'}</option>}
            {manifest.modules.filter((mod) => filteredExercises.some((item) => item.moduleId === mod.id)).map((mod) => (
              <optgroup key={mod.id} label={mod.shortTitle}>
                {filteredExercises.filter((item) => item.moduleId === mod.id).map((item) => {
                  const locked = !accessibleExerciseIds.has(item.id);
                  return <option key={item.id} value={item.id} disabled={locked}>
                    {locked && (item.requiredModuleId ? `🔒 Requis : ${item.requiredModuleId} · ` : '🔒 ')}
                    {progress.exerciseProgress[item.id]?.completed ? '✓ ' : ''}{item.id} · {item.title}
                  </option>;
                })}
              </optgroup>
            ))}
          </select>
          <select aria-label="Rôle pédagogique" value={roleFilter}
            onChange={(event) => onChangeRoleFilter?.(event.target.value as JavascriptExerciseFilter)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            {Object.entries(ROLE_LABELS).map(([role, label]) => <option key={role} value={role}>{label}</option>)}
          </select>
        </div>
        {saved?.completed ? <span className="state-pill bg-emerald-50 text-emerald-800">
          <CheckCircle2 size={15} aria-hidden="true" /> Validé · {saved.xpEarned} XP acquis
        </span> : <span className="state-pill bg-blue-50 text-blue-800">{exercise.xp} XP {exerciseRole(exercise) === 'practice' ? 'bonus' : 'disponibles'}</span>}
      </section>

      <div className="challenge-layout">
        <section className="surface reading-card min-w-0">
          <MarkdownRenderer markdown={exercise.promptMd} filePath={exercise.sourcePath}
            checkedChecklistIds={progress.checkedChecklistIds}
            onToggleChecklist={onToggleChecklist && ((id) => onToggleChecklist(exercise.sourcePath, id, exercise.checklists.length))} />
          {exercise.filesAnnexId && <MarkdownRenderer
            markdown={`[[/${exercise.filesAnnexId}|Télécharger les fichiers du parcours]]`}
            filePath={exercise.sourcePath} />}
        </section>

        <div className="min-w-0 space-y-4">
          {!exercise.project && <>
            <section className="sql-editor" aria-labelledby="javascript-editor-title">
              <div className="sql-editor-toolbar">
                <h2 id="javascript-editor-title"><Terminal size={17} aria-hidden="true" /> Éditeur JavaScript</h2>
                <button type="button" className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold"
                  onClick={() => updateCode(exercise.starterCode)}>Réinitialiser l’éditeur</button>
              </div>
              <CodeEditor language="javascript" label="Éditeur JavaScript" describedBy="javascript-editor-note"
                value={code} onChange={updateCode} findings={findings} onRun={run} />
              <p className="sql-editor-shortcut" id="javascript-editor-note">Web Worker isolé · 2 000 ms · Sans DOM ni accès réseau</p>
            </section>

            <section className="surface p-4" aria-labelledby="javascript-console">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="javascript-console" className="text-sm font-bold">Console JavaScript</h2>
                <button type="button" className="catalog-action" onClick={() => void run(code)} disabled={running || !code.trim()}>
                  <Play size={15} aria-hidden="true" /> {running ? 'Exécution…' : 'Exécuter le JavaScript'}
                </button>
              </div>
              <div className="mt-3 space-y-2 text-sm" role="status">
                <p>{running ? 'Exécution en cours.' : !result ? 'La sortie du script s’affichera ici.'
                  : result.status === 'ok' ? 'Exécution terminée.' : result.error}</p>
                {Boolean(result?.logs.length) && <ul className="max-h-64 overflow-auto rounded-lg bg-slate-900 p-3 font-mono text-slate-100">
                  {result?.logs.map(({ level, text }, index) => (
                    <li key={index} className="whitespace-pre-wrap break-words">[{level}] {text}</li>
                  ))}
                </ul>}
              </div>
            </section>

            <section className="surface p-4" aria-labelledby="javascript-lint">
              <h2 id="javascript-lint" className="mb-2 text-sm font-bold">Analyse statique JavaScript</h2>
              {findings.length ? <ul className="grid gap-1 text-sm text-amber-900">
                {findings.map(({ id, line, message }, index) => <li key={`${id}-${line}-${index}`}>Ligne {line} · {message}</li>)}
              </ul> : <p className="text-sm text-slate-600">Aucun signal détecté.</p>}
            </section>
          </>}

          <section className="surface p-4 space-y-3" aria-labelledby="javascript-review">
            <h2 id="javascript-review" className="text-sm font-bold">Vérification et validation</h2>
            {needsLocal && <p className="text-sm text-slate-700">
              Exécutez la recette dans l’environnement indiqué dans l’énoncé et vérifiez les résultats attendus.
            </p>}
            {exercise.solutionMd && <details ref={solutionRef} className="obsidian-callout" data-kind="success"
              open={showSolution || undefined} onToggle={({ currentTarget }) => onShowSolution?.(currentTarget.open)}>
              <summary>Corrigé officiel</summary>
              <div className="obsidian-callout-body">
                <MarkdownRenderer markdown={exercise.solutionMd} filePath={exercise.solutionPath}
                  checkedChecklistIds={progress.checkedChecklistIds}
                  onToggleChecklist={onToggleChecklist && exercise.solutionPath
                    ? (id) => onToggleChecklist(exercise.solutionPath!, id, exercise.solutionChecklists.length)
                    : undefined} />
              </div>
            </details>}
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
              <span>J’ai vérifié les critères de réussite du {exercise.project ? 'projet' : 'TP'}.</span>
            </label>
            <button type="button" className="catalog-action disabled:opacity-50" disabled={!canValidate || saved?.completed}
              onClick={() => onCompleteExercise(exercise, false, code)}>
              <CheckCircle2 size={16} aria-hidden="true" /> {saved?.completed ? 'Défi validé' : `Valider (+${exercise.xp} XP)`}
            </button>
          </section>
          {children}
        </div>
      </div>
    </div>
  );
}
