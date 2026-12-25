import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Table2,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { CourseManifest, ExerciseNode, SqlExerciseNode, UserProgressState } from '../core/types';
import { isBonusSqlExercise, isProjectExercise, isVaultExercise, sqlBonusLabel } from '../core/types';
import { lintTsql } from '../core/tsql-linter';
import { canAccessExercise, computeExerciseXp } from '../core/gamification';
import { CodeEditor } from './CodeEditor';
import { MarkdownRenderer } from './MarkdownRenderer';
import { CsharpChallenge, type CsharpExerciseFilter } from './CsharpChallenge';
import { JavascriptChallenge, type JavascriptExerciseFilter } from './JavascriptChallenge';

interface SchemaTable {
  name: string;
  rowCount: number;
  columns: {
    columnName: string;
    dataType: string;
    isNullable: boolean;
    isPrimaryKey: boolean;
    foreignKeyTable: string | null;
  }[];
  sampleRows: Record<string, unknown>[];
}

interface ExecResult {
  ok: boolean;
  mode?: 'run' | 'validate';
  passed?: boolean;
  reason?: string;
  error?: string;
  adventureWorksUnavailable?: boolean;
  actual?: {
    columns: string[];
    rows: Record<string, unknown>[];
    rowCount: number;
    recordsets?: { columns: string[]; rows: Record<string, unknown>[]; rowCount: number }[];
    rowsAffected: number;
    messages: string[];
    durationMs: number;
  };
  expected?: {
    columns: string[];
    rows: Record<string, unknown>[];
    rowCount: number;
  };
  diff?: {
    missingRows: Record<string, unknown>[];
    extraRows: Record<string, unknown>[];
    orderMismatch: boolean;
  };
  sqlError?: {
    number: number | null;
    lineNumber: number | null;
    message: string;
    hint: string | null;
  };
}

interface ChallengeWorkspaceViewProps {
  manifest: CourseManifest;
  progress: UserProgressState;
  exerciseId: string;
  sqlConnected: boolean;
  sqlTablesReady?: boolean;
  adventureWorksReady?: boolean;
  sqlExerciseFilter?: SqlExerciseFilter;
  csharpExerciseFilter?: CsharpExerciseFilter;
  onChangeCsharpExerciseFilter?: (filter: CsharpExerciseFilter) => void;
  javascriptExerciseFilter?: JavascriptExerciseFilter;
  onChangeJavascriptExerciseFilter?: (filter: JavascriptExerciseFilter) => void;
  onContinueCsharp?: (exercise: ExerciseNode) => void;
  onChangeSqlExerciseFilter?: (filter: SqlExerciseFilter) => void;
  onSqlReset?: () => void;
  sqlPort?: number;
  onSelectExercise: (id: string) => void;
  onCompleteExercise: (ex: ExerciseNode, usedHintPenalty: boolean, lastSql: string) => void;
  onJumpSectionRef: (ref: string) => void;
  onSaveLearningNote?: (exercise: ExerciseNode, note: string) => void;
  onUseHint?: (id: string) => void;
  showExerciseSolution?: boolean;
  onShowExerciseSolution?: (show: boolean) => void;
  onToggleChecklist?: (filePath: string, itemId: string, totalInFile: number) => void;
}

const CLASS_LABELS: Record<string, string> = {
  A: 'Conceptuel',
  B: 'SELECT (SQL Server)',
  C: 'DDL / DML (SQL Server)',
  D: 'T-SQL Avancé (SQL Server)',
};

export type SqlExerciseFilter = 'all' | 'boutique' | 'vault' | 'fil-rouge';

const SQL_FILTER_LABELS: Record<SqlExerciseFilter, string> = {
  all: 'Tous',
  boutique: 'Défis essentiels',
  vault: 'Exercices Vault LBD',
  'fil-rouge': 'Projet fil rouge',
};

function matchesExerciseFilter(exercise: ExerciseNode, filter: SqlExerciseFilter) {
  switch (filter) {
    case 'all': return true;
    case 'boutique': return !isBonusSqlExercise(exercise);
    case 'vault': return isVaultExercise(exercise);
    case 'fil-rouge': return isProjectExercise(exercise);
  }
}

function SqlDataTable({ columns, rows, label }: {
  columns: string[];
  rows: Record<string, unknown>[];
  label: string;
}) {
  const numericColumns = columns.map((column) => {
    const values = rows.map((row) => row[column]).filter((value) => value != null);
    return values.length > 0 && values.every((value) => typeof value === 'number');
  });

  return (
    <div className="sql-table-scroll" tabIndex={0} role="region" aria-label={label}>
      <table className="sql-data-table" aria-label={label}>
        <thead>
          <tr>
            <th scope="col" className="sql-row-index"><span aria-hidden="true">#</span><span className="sr-only">Ligne</span></th>
            {columns.map((column, index) => (
              <th key={index} scope="col" className={numericColumns[index] ? 'sql-number' : undefined}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length + 1}>Aucune ligne retournée.</td></tr>}
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <th scope="row" className="sql-row-index">{rowIndex + 1}</th>
              {columns.map((column, index) => (
                <td key={index} className={numericColumns[index] ? 'sql-number' : undefined}>
                  {row[column] == null ? <span className="sql-null">NULL</span> : String(row[column])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SchemaSamplePreview({ table }: { table: SchemaTable }) {
  const rows = table.sampleRows?.slice(0, 5) ?? [];

  return (
    <details className="schema-preview">
      <summary>Aperçu des données <span>{rows.length} {rows.length === 1 ? 'ligne' : 'lignes'}</span></summary>
      {rows.length > 0 ? (
        <SqlDataTable
          label={`Aperçu de ${table.name}`}
          columns={table.columns.map((column) => column.columnName)}
          rows={rows}
        />
      ) : (
        <p className="px-3 pb-3 text-xs text-slate-600">Aucune ligne à afficher.</p>
      )}
    </details>
  );
}

function ReflectiveDebrief({ exercise, savedNote, onSave }: {
  exercise: ExerciseNode;
  savedNote?: string;
  onSave: (exercise: ExerciseNode, note: string) => void;
}) {
  const [note, setNote] = useState(savedNote ?? '');
  useEffect(() => setNote(savedNote ?? ''), [savedNote]);
  const explanation = 'explanationMd' in exercise ? exercise.explanationMd.split('\n\n')[0] : '';
  return (
    <section className="surface p-4 space-y-3" aria-labelledby="reflective-debrief">
      <h2 id="reflective-debrief" className="text-sm font-bold">Débriefing réflexif</h2>
      <p className="text-sm text-slate-700">{exercise.language === 'csharp' || exercise.language === 'blazor' || exercise.language === 'ssis' || exercise.language === 'immobilier' || exercise.language === 'bourse-etf' || exercise.language === 'software-architect' || exercise.language === 'schopenhauer' || exercise.language === 'repartie' || exercise.language === 'rhetorique-60j' || exercise.language === 'ayez-le-dernier-mot' || exercise.language === 'critical-thinking' || exercise.language === 'francais-100j' || exercise.language === 'anglais-methode-choc'
        ? 'Qu’as-tu observé pendant la vérification ? Qu’est-ce qui t’a posé problème et pourquoi ? Que testeras-tu en premier la prochaine fois ?'
        : 'Quel point clé vous a aidé à réussir ce défi ? Quel piège saurez-vous éviter la prochaine fois ?'}</p>
      {explanation && explanation.length <= 240 && !explanation.includes('```') &&
        <MarkdownRenderer markdown={explanation} filePath={exercise.sourcePath} />}
      <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
        event.preventDefault();
        if (note.trim()) onSave(exercise, note.trim());
      }}>
        <label className="min-w-0 flex-1 text-xs font-semibold text-slate-700">
          Ce que je retiens pour la suite… <span className="font-normal">(facultatif)</span>
          <input type="text" value={note} onChange={(event) => setNote(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" />
        </label>
        <button type="submit" className="catalog-action disabled:opacity-50" disabled={!note.trim() || note.trim() === savedNote}>
          Enregistrer dans mon Carnet
        </button>
      </form>
    </section>
  );
}

export function ChallengeWorkspaceView(props: ChallengeWorkspaceViewProps) {
  const { manifest, progress, exerciseId, onSelectExercise, onCompleteExercise, sqlExerciseFilter = 'all' } = props;
  const accessibleExercises = manifest.exercises.filter((item) => canAccessExercise(item, manifest, progress));
  const accessibleExerciseIds = new Set(accessibleExercises.map((item) => item.id));
  const exercise = accessibleExercises.find((item) => item.id === exerciseId) ?? accessibleExercises[0];
  if (!exercise) return null;
  const selectExercise = (id: string) => {
    if (accessibleExerciseIds.has(id)) onSelectExercise(id);
  };
  const savedNote = progress.learningNotes[exercise.id]?.note;
  const debrief = progress.exerciseProgress[exercise.id]?.completed && props.onSaveLearningNote && (
    <ReflectiveDebrief exercise={exercise}
      savedNote={savedNote} onSave={props.onSaveLearningNote} />
  );

  if (exercise.language === 'csharp' || exercise.language === 'blazor' || exercise.language === 'ssis' || exercise.language === 'immobilier' || exercise.language === 'bourse-etf' || exercise.language === 'software-architect' || exercise.language === 'schopenhauer' || exercise.language === 'repartie' || exercise.language === 'rhetorique-60j' || exercise.language === 'ayez-le-dernier-mot' || exercise.language === 'critical-thinking' || exercise.language === 'francais-100j' || exercise.language === 'anglais-methode-choc') {
    return <CsharpChallenge key={exercise.id} manifest={manifest} exercise={exercise}
      saved={progress.exerciseProgress[exercise.id]} onSelectExercise={selectExercise}
      showSolution={exercise.id === exerciseId && props.showExerciseSolution}
      checkedChecklistIds={progress.checkedChecklistIds} onToggleChecklist={props.onToggleChecklist}
      roleFilter={props.csharpExerciseFilter ?? 'all'} onChangeRoleFilter={props.onChangeCsharpExerciseFilter}
      onContinue={props.onContinueCsharp && (() => props.onContinueCsharp?.(exercise))}
      accessibleExerciseIds={accessibleExerciseIds} onCompleteExercise={onCompleteExercise}
      penalized={Boolean(progress.hintedExerciseIds?.includes(exercise.id))} onUseHint={props.onUseHint}>
      {debrief}
    </CsharpChallenge>;
  }
  if (exercise.language === 'javascript') {
    return <JavascriptChallenge key={exercise.id}
      manifest={manifest} exercise={exercise} progress={progress} showSolution={exercise.id === exerciseId && Boolean(props.showExerciseSolution)}
      roleFilter={props.javascriptExerciseFilter ?? 'all'} onChangeRoleFilter={props.onChangeJavascriptExerciseFilter}
      accessibleExerciseIds={accessibleExerciseIds} onSelectExercise={selectExercise} onCompleteExercise={onCompleteExercise}
      onShowSolution={props.onShowExerciseSolution} onToggleChecklist={props.onToggleChecklist}>
      {debrief}
    </JavascriptChallenge>;
  }
  const exercises = manifest.exercises.filter((item): item is SqlExerciseNode => item.language === undefined || item.language === 'sql');
  const activeFilter = matchesExerciseFilter(exercise, sqlExerciseFilter) ? sqlExerciseFilter : 'all';
  return <SqlChallengeWorkspace key={exercise.id} {...props} exercise={exercise}
    exercises={exercises.filter((item) => matchesExerciseFilter(item, activeFilter))}
    filter={activeFilter} allExercises={exercises} accessibleExerciseIds={accessibleExerciseIds}
    onSelectExercise={selectExercise}
    onChangeFilter={(nextFilter) => {
      props.onChangeSqlExerciseFilter?.(nextFilter);
      if (!matchesExerciseFilter(exercise, nextFilter)) {
        const nextExercise = accessibleExercises.find((item) => matchesExerciseFilter(item, nextFilter));
        if (nextExercise) selectExercise(nextExercise.id);
      }
    }}>
    {debrief}
  </SqlChallengeWorkspace>;
}

function SqlChallengeWorkspace({
  manifest,
  progress,
  exercise,
  exercises,
  sqlConnected,
  sqlTablesReady = sqlConnected,
  adventureWorksReady = false,
  onSqlReset,
  sqlPort,
  onSelectExercise,
  onCompleteExercise,
  onJumpSectionRef,
  onUseHint,
  filter,
  allExercises,
  onChangeFilter,
  accessibleExerciseIds,
  children,
}: Omit<ChallengeWorkspaceViewProps, 'exerciseId'> & {
  exercise: SqlExerciseNode;
  exercises: SqlExerciseNode[];
  filter: SqlExerciseFilter;
  allExercises: SqlExerciseNode[];
  onChangeFilter: (filter: SqlExerciseFilter) => void;
  accessibleExerciseIds: ReadonlySet<string>;
  children?: ReactNode;
}) {
  const saved = progress.exerciseProgress[exercise.id];

  const [sqlText, setSqlText] = useState(saved?.lastSql ?? exercise.starterSql);
  const [conceptualAnswer, setConceptualAnswer] = useState(saved?.lastSql ?? '');
  const [showConceptualSolution, setShowConceptualSolution] = useState(false);

  const [unlockedHintLevel, setUnlockedHintLevel] = useState(0); // 0, 1, 2, 3
  const bonus = isBonusSqlExercise(exercise);
  const project = isProjectExercise(exercise);
  const projectExercises = exercises.filter(isProjectExercise);
  const manual = !bonus && (exercise.exerciseClass === 'A' || exercise.manualReview);
  const executionReady = bonus ? Boolean(exercise.readOnly && adventureWorksReady) : sqlTablesReady;
  const penalty = unlockedHintLevel >= 2 || Boolean(progress.hintedExerciseIds?.includes(exercise.id));
  const reward = computeExerciseXp(exercise.xp, penalty);
  const revealHint = (level: number) => {
    if (level >= 2) onUseHint?.(exercise.id);
    setUnlockedHintLevel(level);
  };
  const [running, setRunning] = useState(false);
  const [resettingDb, setResettingDb] = useState(false);
  const [result, setResult] = useState<ExecResult | null>(null);
  const [feedbackTab, setFeedbackTab] = useState<'results' | 'messages' | 'solution'>('results');
  const showFeedbackTab = (tab: typeof feedbackTab) => {
    if (tab === 'solution') revealHint(Math.max(unlockedHintLevel, 2));
    setFeedbackTab(tab);
  };

  const [schemaTables, setSchemaTables] = useState<SchemaTable[]>();
  const [schemaError, setSchemaError] = useState(false);
  const [expandedTable, setExpandedTable] = useState<string | null>('Employes');

  const requestScope = useRef<AbortController | null>(null);
  useEffect(() => {
    const scope = new AbortController();
    requestScope.current = scope;
    return () => scope.abort();
  }, []);

  const loadSchema = async () => {
    const signal = requestScope.current?.signal;
    try {
      for (let attempt = 0; attempt < 3 && !signal?.aborted; attempt++) {
        const response = await fetch('/api/sql/schema', { signal });
        if (response.status === 409) {
          await new Promise((resolve) => setTimeout(resolve, 300));
          continue;
        }
        const data = await response.json();
        if (signal?.aborted) return;
        if (response.ok && data.ok && Array.isArray(data.tables)) {
          setSchemaTables(data.tables);
          setSchemaError(false);
          return;
        }
        break;
      }
    } catch {
      // The visible schema message also covers transport and decoding errors.
    }
    if (!signal?.aborted) setSchemaError(true);
  };

  useEffect(() => {
    if (sqlTablesReady && !manual && !bonus) loadSchema();
  }, [sqlTablesReady, manual, bonus]);

  const lintFindings = useMemo(
    () => manual && !exercise.manualReview ? [] : lintTsql(manual ? conceptualAnswer : sqlText, exercise.id, true),
    [sqlText, conceptualAnswer, exercise.id, exercise.manualReview, manual]
  );

  const executeSql = async (mode: 'run' | 'validate', sql = sqlText) => {
    const signal = requestScope.current?.signal;
    setRunning(true);
    setFeedbackTab('results');
    try {
      const resp = await fetch('/api/sql/execute', {
        method: 'POST',
        signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sql,
          mode,
          exerciseId: exercise.id,
        }),
      });
      const data = (await resp.json()) as ExecResult;
      if (signal?.aborted) return;
      setResult(data);
      if (data.ok && mode === 'validate' && data.passed) {
        onCompleteExercise(exercise, penalty, sql);
      }
      if (!bonus && (exercise.exerciseClass === 'C' || exercise.exerciseClass === 'D')) {
        loadSchema();
      }
    } catch (err) {
      if (signal?.aborted) return;
      setResult({
        ok: false,
        error: `Erreur de communication avec le pont SQL Server : ${(err as Error).message}`,
      });
    } finally {
      if (!signal?.aborted) setRunning(false);
    }
  };

  const resetDb = async () => {
    const signal = requestScope.current?.signal;
    setResettingDb(true);
    try {
      const resp = await fetch('/api/sql/reset', { method: 'POST', signal, headers: { 'Content-Type': 'application/json' }, body: '{}' });
      const data = await resp.json();
      if (signal?.aborted) return;
      if (!resp.ok || !data.ok) {
        setResult({ ok: false, error: data.error || 'Réinitialisation de la base impossible.' });
        setFeedbackTab('messages');
        return;
      }
      onSqlReset?.();
      if (sqlTablesReady) void loadSchema();
      setResult({
        ok: true,
        actual: {
          columns: [],
          rows: [],
          rowCount: 0,
          rowsAffected: 0,
          messages: [data.message || 'Base SQL d’entraînement réinitialisée.'],
          durationMs: 0,
        },
      });
      setFeedbackTab('messages');
    } catch {
      if (signal?.aborted) return;
      setResult({ ok: false, error: 'Le pont SQL Server ne répond pas.' });
      setFeedbackTab('messages');
    } finally {
      if (!signal?.aborted) setResettingDb(false);
    }
  };

  const renderExerciseOption = (item: SqlExerciseNode) => {
    const done = progress.exerciseProgress[item.id]?.completed;
    const label = isProjectExercise(item) ? `${item.moduleId} · ${sqlBonusLabel(item)}`
      : isVaultExercise(item) ? sqlBonusLabel(item) : `Défi ${item.id}`;
    return (
      <option key={item.id} value={item.id} disabled={!accessibleExerciseIds.has(item.id)}>
        {!accessibleExerciseIds.has(item.id) && '🔒 '}{done ? '✓ ' : ''}{label} ({'★'.repeat(item.stars)}) — {item.title} [+{item.xp} XP]
      </option>
    );
  };

  return (
    <div className="app-width page-stack">
      {/* Top Challenge Selector & Engine Status Bar */}
      <div className="surface challenge-toolbar">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <label htmlFor="active-exercise" className="course-kicker"><Code2 size={16} aria-hidden="true" /> Défis SQL</label>
          {manifest.courseId === 'formation-ms-sql-server-tsql' && (
            <select aria-label="Filtrer les défis SQL" value={filter}
              onChange={(event) => onChangeFilter(event.target.value as SqlExerciseFilter)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700">
              {(Object.keys(SQL_FILTER_LABELS) as SqlExerciseFilter[]).map((option) => (
                <option key={option} value={option}>
                  {SQL_FILTER_LABELS[option]}{option !== 'all' && ` (${allExercises.filter((item) => matchesExerciseFilter(item, option)).length})`}
                </option>
              ))}
            </select>
          )}
          <select
            id="active-exercise"
            value={exercise.id}
            onChange={(e) => onSelectExercise(e.target.value)}
            className="min-w-0 max-w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 sm:max-w-sm"
          >
            {manifest.modules.map((mod) => {
              const items = exercises.filter((item) => item.moduleId === mod.id && !isProjectExercise(item));
              return items.length > 0 && (
                <optgroup key={mod.id} label={`${mod.id} — ${mod.shortTitle}`}>
                  {items.map(renderExerciseOption)}
                </optgroup>
              );
            })}
            {projectExercises.length > 0 && (
              <optgroup label="Projet fil rouge">{projectExercises.map(renderExerciseOption)}</optgroup>
            )}
          </select>

          <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
            project ? 'border-violet-200 bg-violet-50 text-violet-800' : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}>
            {bonus ? `${sqlBonusLabel(exercise)} · ${exercise.targetDatabase}` :
              exercise.manualReview ? 'T-SQL avancé · Vérification manuelle' : CLASS_LABELS[exercise.exerciseClass]}
          </span>

          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 tabular-nums">
            +{reward} XP{bonus ? ' bonus' : ''}
          </span>

          {saved?.completed && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Validé
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              sqlConnected
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : bonus ? 'border-blue-200 bg-blue-50 text-blue-700' : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>
              {sqlConnected
                ? `SQL Server (port ${sqlPort ?? 1433})`
                : 'SQL Server indisponible'}
            </span>
          </span>

          {!manual && !bonus && (
            <button
              type="button"
              disabled={running || resettingDb || !sqlConnected}
              onClick={resetDb}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RotateCcw className={`h-3.5 w-3.5 ${resettingDb ? 'animate-spin' : ''}`} />
              <span>Réinitialiser la base</span>
            </button>
          )}
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="challenge-layout">
        {/* Left Column: Prompt + Progressive Hints + Live SQL Schema Explorer */}
        <div className="min-w-0 space-y-4">
          {/* Prompt Card */}
          <div className="surface challenge-card">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {project ? exercise.moduleId : `Défi ${exercise.id}`} · {'★'.repeat(exercise.stars)}
              </span>
              <button
                type="button"
                onClick={() => onJumpSectionRef(exercise.sectionId)}
                className="rounded bg-violet-50 px-2 py-0.5 font-mono text-xs font-semibold text-violet-700 hover:bg-violet-100"
              >
                Cours §{exercise.sectionId}
              </button>
            </div>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">{exercise.title}</h1>
            <div className="mt-3">
              <MarkdownRenderer
                markdown={exercise.promptMd} filePath={exercise.sourcePath}
                onJumpSectionRef={onJumpSectionRef}
              />
            </div>

            {/* Progressive 3-Level Hints */}
            <div className="mt-4 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <Lightbulb className="h-4 w-4 text-amber-600" />
                  Indices progressifs ({unlockedHintLevel}/3)
                </span>
                {unlockedHintLevel < 3 && (
                  <button
                    type="button"
                    onClick={() => revealHint(Math.min(3, unlockedHintLevel + 1))}
                    className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                  >
                    {unlockedHintLevel === 0
                      ? 'Indice 1/3 (0 % pénalité)'
                      : unlockedHintLevel === 1
                        ? 'Indice 2/3 (-20 % XP)'
                        : 'Indice 3/3 (Quasi-solution)'}
                  </button>
                )}
              </div>

              {unlockedHintLevel > 0 && (
                <div className="mt-3 space-y-2">
                  {exercise.hints.slice(0, unlockedHintLevel).map((h, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950"
                    >
                      <div className="mb-1 font-bold text-amber-800">
                        Niveau {idx + 1}/3 —{' '}
                        {idx === 0 ? 'Directionnel' : idx === 1 ? 'Structurel' : project ? 'Mise en œuvre' : 'Squelette à trous'}
                      </div>
                      {project ? <MarkdownRenderer markdown={h} /> : idx === 2 && exercise.exerciseClass !== 'A' ? (
                        <pre className="overflow-x-auto rounded bg-slate-900 p-2 font-mono text-[11px] text-amber-200">
                          <code>{h}</code>
                        </pre>
                      ) : (
                        <p>{h}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Live SQL Schema Explorer (6 tables from user's SQL Server container) */}
          {!manual && !bonus && (
            <section className="surface challenge-card" aria-labelledby="schema-heading">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 id="schema-heading" className="inline-flex items-center gap-2 font-bold tracking-tight">
                  <Table2 className="h-4 w-4 text-blue-700" aria-hidden="true" /> Explorateur de schéma
                </h2>
                {Boolean(schemaTables?.length) && <span className="state-pill bg-slate-100 text-slate-600">{schemaTables?.length} tables</span>}
              </div>

              {schemaError && sqlTablesReady && <button type="button" className="catalog-action mb-2"
                onClick={() => void loadSchema()}>Actualiser le schéma</button>}
              {!schemaTables?.length ? (
                <p className="text-xs text-slate-500">
                  {sqlTablesReady ? (schemaError ? 'Schéma SQL indisponible.' :
                    schemaTables ? 'Aucune table du parcours Boutique.' : 'Chargement du schéma SQL…') :
                    sqlConnected ? 'Initialisez les tables avec Réinitialiser la base.' : 'Démarrez SQL Server pour explorer le schéma.'}
                </p>
              ) : (
                <div className="space-y-1.5">
                  {schemaTables.map((tbl) => {
                    const open = expandedTable === tbl.name;
                    return (
                      <div key={tbl.name} className="rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setExpandedTable(open ? null : tbl.name)}
                          aria-expanded={open}
                          className="schema-table-button"
                        >
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            {open ? (
                              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                            )}
                            {tbl.name}
                          </span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600 tabular-nums">
                            {tbl.rowCount} lignes
                          </span>
                        </button>

                        {open && (
                          <div className="border-t border-slate-100 bg-slate-50/70 px-3 py-2">
                            <div className="schema-columns">
                              {tbl.columns.map((c) => (
                                <div key={c.columnName} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                                  <span className="text-slate-800">
                                    {c.columnName}
                                    {c.isPrimaryKey && (
                                      <span className="ml-1.5 rounded bg-blue-100 px-1 text-[10px] font-bold text-blue-800">
                                        PK
                                      </span>
                                    )}
                                    {c.foreignKeyTable && (
                                      <span className="ml-1.5 rounded bg-violet-100 px-1 text-[10px] font-semibold text-violet-800">
                                        FK→{c.foreignKeyTable}
                                      </span>
                                    )}
                                  </span>
                                  <span className="text-slate-500">
                                    {c.dataType} {c.isNullable ? 'NULL' : 'NOT NULL'}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <SchemaSamplePreview table={tbl} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right Column: Conceptual Card OR Dark T-SQL IDE + Live Feedback */}
        <div className="min-w-0 space-y-4">
          {manual ? (
            <div className="surface challenge-card">
              <h2 className="text-sm font-bold text-slate-900">
                {exercise.manualReview ? 'Préparez vos commandes et comparez la séquence au corrigé' :
                  'Défi conceptuel — Formulez votre réponse avant de vérifier'}
              </h2>
              {exercise.manualReview ? (
                <div className="sql-editor mt-3">
                  <CodeEditor language="sql" label="Votre script de sauvegarde ou de restauration"
                    value={conceptualAnswer} onChange={setConceptualAnswer} findings={lintFindings} />
                </div>
              ) : (
                <textarea aria-label="Votre réponse au défi conceptuel"
                  value={conceptualAnswer} onChange={(e) => setConceptualAnswer(e.target.value)}
                  rows={6} placeholder="Notez ici votre analyse…"
                  className="mt-3 w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none" />
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowConceptualSolution(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Comparer avec le corrigé officiel</span>
                </button>
                {showConceptualSolution && (
                  <button
                    type="button"
                    disabled={!conceptualAnswer.trim() || Boolean(saved?.completed)}
                    onClick={() => onCompleteExercise(exercise, penalty, conceptualAnswer)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{saved?.completed ? 'Défi validé' : `Valider ma compréhension (+${reward} XP)`}</span>
                  </button>
                )}
              </div>

              {showConceptualSolution && (
                <div className="mt-5 space-y-4 border-t border-slate-200 pt-4">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <div className="mb-1 text-xs font-bold uppercase text-emerald-800">
                      Corrigé officiel
                    </div>
                    <MarkdownRenderer
                      markdown={exercise.solutionMd} filePath={exercise.sourcePath}
                      onJumpSectionRef={onJumpSectionRef}
                    />
                  </div>
                  {exercise.explanationMd && (
                    <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-950">
                      <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase text-violet-700">
                        <Sparkles className="h-3.5 w-3.5" />
                        Explication pédagogique
                      </div>
                      <MarkdownRenderer
                        markdown={exercise.explanationMd} filePath={exercise.sourcePath}
                        onJumpSectionRef={onJumpSectionRef}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              {bonus && (
                <aside role="status" className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
                  <strong>{executionReady && !result?.adventureWorksUnavailable
                    ? 'AdventureWorks2025 · Lecture seule' : 'Validation guidée'}</strong>
                  <p className="mt-1">{exercise.targetDatabase !== 'AdventureWorks2025'
                    ? `Cet atelier utilise le laboratoire ${exercise.targetDatabase}. Préparez votre réponse, puis comparez-la au corrigé pour valider l’exercice.`
                    : !adventureWorksReady || result?.adventureWorksUnavailable
                      ? 'AdventureWorks2025 est indisponible sur le pont SQL. Utilisez l’éditeur, les indices et le corrigé pour valider l’exercice.'
                      : exercise.readOnly
                        ? 'Les requêtes SELECT s’exécutent sur AdventureWorks2025. La validation guidée reste disponible dans le corrigé.'
                        : 'Rédigez votre réponse, puis comparez-la au corrigé pour valider cet exercice de compréhension.'}</p>
                </aside>
              )}
              <section className="sql-editor" aria-labelledby="sql-editor-title">
                <div className="sql-editor-toolbar">
                  <h2 id="sql-editor-title"><Terminal size={17} aria-hidden="true" /> Éditeur T-SQL</h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSqlText(exercise.starterSql)}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700"
                    >
                      Effacer
                    </button>
                    <button
                      type="button"
                      disabled={running || resettingDb || !executionReady}
                      onClick={() => executeSql('run')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-600 disabled:opacity-50"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>{running ? 'Exécution...' : 'Exécuter'}</span>
                    </button>
                    {!bonus || executionReady ? <button
                      type="button"
                      disabled={running || resettingDb || !executionReady}
                      onClick={() => executeSql('validate')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-300 px-3.5 py-1.5 text-xs font-semibold text-emerald-950 hover:bg-emerald-200 disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Valider (+{reward} XP)</span>
                    </button> : null}
                    {bonus && <button type="button" onClick={() => showFeedbackTab('solution')}
                      className="rounded-lg bg-emerald-300 px-3 py-1.5 text-xs font-semibold text-emerald-950">
                      Comparer avec le corrigé
                    </button>}
                  </div>
                </div>

                <CodeEditor language="sql" label="Éditeur T-SQL"
                  describedBy={!bonus && !exercise.readOnly ? 'sql-reset-note' : undefined}
                  value={sqlText} onChange={setSqlText} findings={lintFindings}
                  sqlCatalog={bonus ? 'adventureworks' : 'boutique'} schemaTables={schemaTables}
                  onRun={!bonus || executionReady ? (sql) => {
                    if (executionReady && !running && !resettingDb) void executeSql('run', sql);
                  } : undefined} />
                {!bonus && !exercise.readOnly && <p className="sql-editor-shortcut" id="sql-reset-note">
                  La validation repart des données initiales de la base d’entraînement.
                </p>}

                {/* Static T-SQL feedback */}
                <div className="border-t border-slate-800 bg-slate-950/70 px-4 py-2 text-xs">
                  {lintFindings.length === 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Analyse statique T-SQL : aucun signal
                    </span>
                  ) : (
                    <div className="space-y-1">
                      {lintFindings.map((f, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-2 ${
                            f.severity === 'error'
                              ? 'text-rose-400'
                              : f.severity === 'warning'
                                ? 'text-amber-300'
                                : 'text-sky-300'
                          }`}
                        >
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            <strong>{f.code}</strong> ({f.sectionRef}) : {f.message}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* Immediate Feedback & Result Panel */}
              <div className="surface challenge-card">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        ['results', 'Résultats'],
                        ['messages', 'Messages SQL'],
                        ['solution', 'Corrigé'],
                      ] as const
                    ).map(([t, label]) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => showFeedbackTab(t)}
                        aria-pressed={feedbackTab === t}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          feedbackTab === t
                            ? 'bg-blue-700 text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {result?.actual && (
                    <span className="text-xs text-slate-500 tabular-nums">
                      {result.actual.rowCount} ligne(s) · {result.actual.durationMs} ms
                    </span>
                  )}
                </div>

                {/* Validation Verdict Banner */}
                {result?.mode === 'validate' && !result.adventureWorksUnavailable && (
                  <div
                    className={`mt-3 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                      result.passed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                    <div>
                      <div className="font-bold">
                        {result.passed ? 'Défi validé sur SQL Server !' : 'Écart détecté'}
                      </div>
                      <div className="text-xs">{result.reason}</div>
                    </div>
                  </div>
                )}

                {/* SQL Server Error Banner */}
                {(result?.sqlError || result?.error) && (
                  <div className="mt-3 rounded-xl border border-rose-300 bg-rose-50 p-4 text-xs text-rose-950">
                    <div className="font-bold text-rose-800">
                      {result.sqlError
                        ? `Erreur SQL Server #${result.sqlError.number ?? '?'} (ligne ${result.sqlError.lineNumber ?? '?'})`
                        : 'Erreur'}
                    </div>
                    <p className="mt-1 font-mono text-[11px]">
                      {result.sqlError?.message || result.error}
                    </p>
                    {result.sqlError?.hint && (
                      <p className="mt-2 rounded-lg bg-white/80 p-2 font-medium text-rose-900">
                        💡 {result.sqlError.hint}
                      </p>
                    )}
                  </div>
                )}

                {/* Tab Content */}
                <div className="mt-4" aria-busy={running}>
                  {feedbackTab === 'results' && (
                    <>
                      {bonus && (!executionReady || result?.adventureWorksUnavailable) ? (
                        <p className="text-sm text-slate-600">Saisissez votre réponse, puis ouvrez le corrigé pour la comparer aux critères de l’énoncé.</p>
                      ) : !result ? (
                        <div className="sql-empty">
                          <Table2 size={20} aria-hidden="true" />
                          <p>{running ? 'Exécution de la requête…' : 'Exécutez une requête pour afficher les résultats.'}</p>
                        </div>
                      ) : result.actual?.columns.length ? (
                        <div className="space-y-3">
                          {(result.actual.recordsets ?? [result.actual]).map((recordset, index, lists) => (
                            <section key={index}>
                              {lists.length > 1 && <h3 className="mb-1 text-sm font-semibold">Résultat {index + 1}</h3>}
                              {recordset.rowCount > recordset.rows.length && <p className="text-xs text-slate-600">
                                {recordset.rows.length} lignes affichées sur {recordset.rowCount}.
                              </p>}
                              <SqlDataTable label={`Résultat ${index + 1}`} columns={recordset.columns} rows={recordset.rows} />
                            </section>
                          ))}
                        </div>
                      ) : result.ok ? (
                        <p className="text-xs text-slate-600">
                          Instruction exécutée avec succès ({result.actual?.rowsAffected ?? 0} ligne(s) affectée(s), 0 ligne retournée).
                        </p>
                      ) : null}
                      {result?.expected && <details className="mt-4">
                        <summary className="mb-2 text-sm font-semibold">Comparer au résultat attendu</summary>
                        <SqlDataTable label="Résultat attendu" columns={result.expected.columns} rows={result.expected.rows} />
                      </details>}
                    </>
                  )}

                  {feedbackTab === 'messages' && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-700">
                      {result?.actual?.messages && result.actual.messages.length > 0 ? (
                        result.actual.messages.map((m, i) => <div key={i}>{m}</div>)
                      ) : (
                        <span className="text-slate-600">Aucun message PRINT ou serveur.</span>
                      )}
                    </div>
                  )}

                  {feedbackTab === 'solution' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-slate-700">
                          Corrigé officiel
                        </span>
                        {exercise.solutionSql && (
                          <button
                            type="button"
                            onClick={() => setSqlText(exercise.solutionSql)}
                            className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            Copier dans l’éditeur
                          </button>
                        )}
                      </div>
                      <MarkdownRenderer
                        markdown={exercise.solutionMd} filePath={exercise.sourcePath}
                        onJumpSectionRef={onJumpSectionRef}
                      />
                      {exercise.explanationMd && (
                        <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-950">
                          <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase text-violet-700">
                            <Sparkles className="h-3.5 w-3.5" />
                            Explication pédagogique
                          </div>
                          <MarkdownRenderer
                            markdown={exercise.explanationMd} filePath={exercise.sourcePath}
                            onJumpSectionRef={onJumpSectionRef}
                          />
                        </div>
                      )}
                      {bonus && (
                        <button type="button"
                          disabled={Boolean(saved?.completed) || !sqlText.split('\n').some((line) => line.trim() && !line.trimStart().startsWith('--'))}
                          onClick={() => onCompleteExercise(exercise, penalty, sqlText)}
                          className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50">
                          {saved?.completed ? 'Défi validé' : `Valider après comparaison (+${reward} XP bonus)`}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
