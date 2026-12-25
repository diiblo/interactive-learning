import { useMemo, useState, type ReactNode } from 'react';
import { CheckCircle2, Code2, Lightbulb, Terminal } from 'lucide-react';
import { lintCsharp, reviewCsharp } from '../core/csharp';
import { lintBlazor } from '../core/razor';
import { lintTsql } from '../core/tsql-linter';
import type { EditorLanguage } from '../core/editor-intellisense';
import { computeExerciseXp } from '../core/gamification';
import { exerciseRole, type AnglaisMethodeChocExerciseNode, type BlazorExerciseNode, type BourseEtfExerciseNode, type CourseManifest, type CsharpExerciseNode, type ExerciseProgress, type Francais100jExerciseNode, type ImmobilierExerciseNode, type SoftwareArchitectExerciseNode, type SchopenhauerExerciseNode, type RepartieExerciseNode, type Rhetorique60jExerciseNode, type AyezLeDernierMotExerciseNode, type CriticalThinkingExerciseNode, type SsisExerciseNode } from '../core/types';
import { CodeEditor } from './CodeEditor';
import { MarkdownRenderer } from './MarkdownRenderer';

export type CsharpExerciseFilter = 'all' | ReturnType<typeof exerciseRole>;
const ROLE_LABELS: Record<CsharpExerciseFilter, string> = {
  all: 'Tous',
  core: 'Essentiels',
  practice: 'Entraînement',
  milestone: 'Jalons',
};

interface CsharpChallengeProps {
  manifest: CourseManifest;
  accessibleExerciseIds: ReadonlySet<string>;
  children?: ReactNode;
  exercise: CsharpExerciseNode | BlazorExerciseNode | SsisExerciseNode | ImmobilierExerciseNode | BourseEtfExerciseNode | SoftwareArchitectExerciseNode | SchopenhauerExerciseNode | RepartieExerciseNode | Rhetorique60jExerciseNode | AyezLeDernierMotExerciseNode | CriticalThinkingExerciseNode | Francais100jExerciseNode | AnglaisMethodeChocExerciseNode;
  saved?: ExerciseProgress;
  penalized: boolean;
  onUseHint?: (id: string) => void;
  onSelectExercise: (id: string) => void;
  roleFilter: CsharpExerciseFilter;
  onChangeRoleFilter?: (filter: CsharpExerciseFilter) => void;
  onContinue?: () => void;
  showSolution?: boolean;
  onToggleChecklist?: (filePath: string, itemId: string, totalInFile: number) => void;
  checkedChecklistIds?: string[];
  onCompleteExercise: (exercise: CsharpExerciseNode | BlazorExerciseNode | SsisExerciseNode | ImmobilierExerciseNode | BourseEtfExerciseNode | SoftwareArchitectExerciseNode | SchopenhauerExerciseNode | RepartieExerciseNode | Rhetorique60jExerciseNode | AyezLeDernierMotExerciseNode | CriticalThinkingExerciseNode | Francais100jExerciseNode | AnglaisMethodeChocExerciseNode, penalty: boolean, code: string) => void;
}

export function CsharpChallenge({
  manifest, exercise, accessibleExerciseIds, children, saved, penalized, onUseHint, onSelectExercise, onCompleteExercise,
  roleFilter, onChangeRoleFilter, onContinue, showSolution, onToggleChecklist, checkedChecklistIds,
}: CsharpChallengeProps) {
  const [code, setCode] = useState(saved?.lastCode ?? exercise.starterCode);
  const [hintLevel, setHintLevel] = useState(0);
  const [reviewed, setReviewed] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const isBlazor = exercise.language === 'blazor';
  const isSsis = exercise.language === 'ssis';
  const isImmobilier = exercise.language === 'immobilier';
  const isBourseEtf = exercise.language === 'bourse-etf';
  const isSoftwareArchitect = exercise.language === 'software-architect';
  const isSchopenhauer = exercise.language === 'schopenhauer';
  const isRhetorique60j = exercise.language === 'rhetorique-60j';
  const isRepartie = exercise.language === 'repartie';
  const isEloquence = exercise.language === 'ayez-le-dernier-mot';
  const isCriticalThinking = exercise.language === 'critical-thinking';
  const isFrancais100j = exercise.language === 'francais-100j';
  const isAnglaisChoc = exercise.language === 'anglais-methode-choc';
  const isAnalysisCourse = isImmobilier || isBourseEtf || isSoftwareArchitect || isSchopenhauer || isRepartie || isRhetorique60j || isEloquence || isCriticalThinking || isFrancais100j || isAnglaisChoc;
  const [language, setLanguage] = useState<EditorLanguage>(isSsis ? 'sql' : isBlazor ? 'razor' : isAnalysisCourse ? 'html' : 'csharp');
  const courseLabel = isAnglaisChoc ? 'Anglais Choc' : isFrancais100j ? 'Français 100j' : isCriticalThinking ? 'Pensée Critique' : isRhetorique60j ? 'Rhétorique 60j' : isEloquence ? 'Éloquence' : isRepartie ? 'Répartie' : isSchopenhauer ? 'Dialectique' : isSoftwareArchitect ? 'Software Architect' : isBourseEtf ? 'Bourse & ETF' : isImmobilier ? 'Immobilier' : isSsis ? 'SSIS' : isBlazor ? 'Blazor' : 'C#';
  const editorLabel = isAnglaisChoc ? 'Carnet de traductions & dialogues' : isFrancais100j ? 'Carnet de corrections & règles' : isCriticalThinking ? 'Carnet d’analyse critique & socratique' : isRhetorique60j ? 'Carnet de rhétorique & pratique' : isEloquence ? 'Carnet d’argumentation & répliques' : isRepartie ? 'Carnet de réparties & rebonds' : isSchopenhauer ? 'Carnet d’analyse & parades' : isSoftwareArchitect ? 'Carnet d’architecture & ADR' : isAnalysisCourse ? 'Carnet d’analyse & simulations' : isSsis ? 'Éditeur SSIS / SQL' : isBlazor ? 'Éditeur Blazor' : 'Éditeur C#';
  const findings = useMemo(() => (isAnalysisCourse ? []
    : isSsis ? lintTsql(code)
    : isBlazor && language === 'razor' ? lintBlazor(code)
    : language === 'csharp' ? lintCsharp(code) : []), [isAnalysisCourse, isSsis, isBlazor, language, code]);
  const lesson = manifest.modules.find(({ id }) => id === exercise.moduleId)?.sections
    .find(({ id }) => id === exercise.sectionId)?.subsections[0];
  const analysis = useMemo(() => reviewCsharp(code, exercise.solutionCodes, exercise.starterCode),
    [code, exercise.solutionCodes, exercise.starterCode]);
  const canReview = analysis.hasCode && (!analysis.matchesStarter || analysis.matchesReference);
  const penalty = penalized || hintLevel >= 2;
  const reward = computeExerciseXp(exercise.xp, penalty);
  const filteredExercises = manifest.exercises.filter((item) => roleFilter === 'all' || exerciseRole(item) === roleFilter);
  const matchesActive = filteredExercises.some((item) => item.id === exercise.id);
  const hasAccessibleMatch = filteredExercises.some((item) => accessibleExerciseIds.has(item.id));
  const revealHint = (level: number) => {
    if (level >= 2) onUseHint?.(exercise.id);
    setHintLevel(level);
  };

  const updateCode = (next: string) => {
    setCode(next);
    setReviewed(false);
    setConfirmed(false);
  };
  const compareCode = () => {
    if (canReview) setReviewed(true);
  };

  return (
    <div className="app-width page-stack">
      <section className="surface challenge-toolbar">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <label htmlFor="active-exercise" className="course-kicker"><Code2 size={16} aria-hidden="true" /> Défis {courseLabel}</label>
          <select id="active-exercise" value={matchesActive ? exercise.id : ''} disabled={!hasAccessibleMatch}
            onChange={(event) => onSelectExercise(event.target.value)}
            className="min-w-0 max-w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm sm:max-w-sm">
            {!matchesActive && <option value="" disabled>{hasAccessibleMatch ? 'Choisir un défi' : 'Aucun défi accessible'}</option>}
            {manifest.modules.filter((mod) => filteredExercises.some((item) => item.moduleId === mod.id)).map((mod) => (
              <optgroup key={mod.id} label={mod.shortTitle}>
                {filteredExercises.filter((item) => item.moduleId === mod.id).map((item) => (
                  <option key={item.id} value={item.id} disabled={!accessibleExerciseIds.has(item.id)}>{!accessibleExerciseIds.has(item.id) && '🔒 '}{item.title} · {item.stars}★</option>
                ))}
              </optgroup>
            ))}
          </select>
          <select aria-label="Rôle pédagogique" value={roleFilter}
            onChange={(event) => onChangeRoleFilter?.(event.target.value as CsharpExerciseFilter)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            {Object.entries(ROLE_LABELS).map(([role, label]) => <option key={role} value={role}>{(isBlazor || isSsis || isAnalysisCourse) && role === 'milestone' ? 'Projets' : label}</option>)}
          </select>
        </div>
        <span className="state-pill bg-blue-50 text-blue-800">{reward} XP disponibles</span>
        {saved?.completed && <span className="state-pill bg-emerald-50 text-emerald-800">
          <CheckCircle2 size={15} aria-hidden="true" /> Validé · {saved.xpEarned} XP acquis
        </span>}
      </section>

      <div className="challenge-layout">
        <div className="min-w-0 space-y-4">
          <section className="surface reading-card">
            <h1 className="mb-3 text-xl font-bold">{exercise.title}</h1>
            <MarkdownRenderer markdown={exercise.promptMd.replace(/^# .*(?:\r?\n|$)/, '')} filePath={exercise.sourcePath}
              checkedChecklistIds={checkedChecklistIds}
              onToggleChecklist={isBlazor && onToggleChecklist ? (id) =>
                onToggleChecklist(exercise.sourcePath, id, exercise.checklists.length) : undefined} />
            <MarkdownRenderer markdown={`[[${(isBlazor || isSsis || isAnalysisCourse) && lesson ? '/' + lesson.filePath : exercise.sourcePath}|Voir la leçon et le contexte]]`} />
          </section>

          <section className="surface p-4" aria-labelledby="csharp-hints">
            <h2 id="csharp-hints" className="flex items-center gap-2 text-sm font-bold">
              <Lightbulb size={17} aria-hidden="true" /> Indices progressifs
            </h2>
            <div className="mt-3 space-y-3">
              {exercise.hints.slice(0, hintLevel).map((hint, index) => (
                <MarkdownRenderer key={index} markdown={hint} filePath={exercise.sourcePath} />
              ))}
              {hintLevel < exercise.hints.length && <button type="button" className="catalog-action"
                onClick={() => revealHint(hintLevel + 1)}>
                Ouvrir l’indice {hintLevel + 1}{hintLevel === 1 ? ' (−20 % XP)' : ''}
              </button>}
            </div>
          </section>
        </div>

        <div className="min-w-0 space-y-4">
          <section className="sql-editor" aria-labelledby="csharp-editor-title">
            <div className="sql-editor-toolbar">
              <h2 id="csharp-editor-title"><Terminal size={17} aria-hidden="true" /> {editorLabel}</h2>
              {isBlazor && <select aria-label="Langage de l’éditeur" value={language}
                onChange={(event) => setLanguage(event.target.value as EditorLanguage)}
                className="rounded-lg bg-slate-700 px-2 py-1 text-xs">
                <option value="razor">Razor</option>
                <option value="csharp">C#</option>
                <option value="html">HTML</option>
              </select>}
              <button type="button" className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold"
                onClick={() => updateCode(exercise.starterCode)}>Réinitialiser l’éditeur</button>
            </div>
            <CodeEditor language={language} label={editorLabel} describedBy="csharp-editor-note"
              value={code} onChange={updateCode} findings={findings} onRun={compareCode} runLabel="Comparer" />
            <p className="sql-editor-shortcut" id="csharp-editor-note">{isAnalysisCourse ? 'Pose tes calculs et ta décision argumentée avant de comparer au corrigé.' : isSsis ? 'Note tes requêtes de contrôle SQL, expressions SSIS ou observations issues de ton laboratoire SSIS_Lab.' : isBlazor ? 'Saisis ton extrait ou tes observations. Exécute les recettes techniques dans ton laboratoire .NET.' : 'Analyse statique locale · La recette se vérifie avec le SDK .NET.'}</p>
          </section>

          {!isAnalysisCourse && <section className="surface p-4" aria-labelledby="csharp-lint">
            <h2 id="csharp-lint" className="mb-2 text-sm font-bold">Analyse statique {courseLabel}</h2>
            {findings.length ? <ul className="grid gap-1 text-sm text-amber-900">
              {findings.map(({ line, message }, index) => <li key={`${line}-${index}`}>Ligne {line} · {message}</li>)}
            </ul> : <p className="text-sm text-slate-600">{analysis.hasCode ? 'Aucun signal détecté.' : 'Saisis ton code pour lancer l’analyse.'}</p>}
          </section>}

          <section className="surface p-4" aria-labelledby="csharp-review">
            <h2 id="csharp-review" className="mb-2 text-sm font-bold">Comparer et valider</h2>
            {exercise.solutionMd ? (
              <details className="obsidian-callout" data-kind="success" open={isBlazor ? showSolution : undefined} onToggle={(event) => {
                if (event.currentTarget.open) revealHint(Math.max(2, hintLevel));
              }}>
                <summary>{exercise.solutionIsRecipe ? 'Corrigé guidé et recette' : 'Corrigé officiel'}</summary>
                <div className="obsidian-callout-body"><MarkdownRenderer markdown={exercise.solutionMd} filePath={isBlazor ? exercise.solutionPath : exercise.sourcePath} /></div>
              </details>
            ) : <p className="mb-3 text-sm text-slate-600">Appuie-toi sur la recette du cours pour vérifier ton travail.</p>}
            {!reviewed && analysis.matchesStarter && !analysis.matchesReference &&
              <p className="mb-2 text-sm text-slate-600">{isAnalysisCourse ? 'Rédige ton analyse avant la vérification.' : 'Complète le code de départ avant la vérification.'}</p>}
            {reviewed ? (
              <div className="space-y-3 text-sm">
                <p role="status">{analysis.matchesReference
                  ? 'Ton code correspond au corrigé après normalisation des espaces et commentaires.'
                  : 'Vérifie les résultats attendus avec la recette, puis confirme ta vérification.'}</p>
                {!analysis.matchesReference && (
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
                    <span>{isAnalysisCourse ? 'J’ai rédigé mon analyse chiffrée et comparé ma décision au corrigé officiel.' : isBlazor || isSsis ? 'J’ai réalisé les vérifications de l’atelier et consigné mon résultat observé.' : 'J’ai vérifié mon code avec la recette de l’exercice.'}</span>
                  </label>
                )}
                <button type="button" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                  disabled={(!analysis.matchesReference && !confirmed) || (saved?.xpEarned ?? 0) >= reward}
                  onClick={() => onCompleteExercise(exercise, penalty, code)}>
                  {(saved?.xpEarned ?? 0) >= reward ? 'Défi validé' : `Valider le défi (+${reward} XP)`}
                </button>
              </div>
            ) : (
              <button type="button" className="catalog-action disabled:opacity-50"
                onClick={compareCode} disabled={!canReview}>
                {exercise.solutionCodes.length ? 'Comparer mon code' : 'Vérifier mon travail'}
              </button>
            )}
          </section>
          {children}
          {saved?.completed && onContinue && (
            <button type="button" className="catalog-action" onClick={onContinue}>Continuer →</button>
          )}
        </div>
      </div>
    </div>
  );
}
