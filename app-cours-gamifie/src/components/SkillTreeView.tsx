import { useEffect, useRef, useState } from 'react';
import {
  Award,
  ArrowDown,
  Braces,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  ShieldCheck,
  Table2,
  Trophy,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  Lock,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react';
import type {
  BadgeDef,
  CourseManifest,
  ModuleNode,
  NodeState,
  ProgressionMode,
  RoleFilter,
  UserProgressState,
} from '../core/types';
import { exerciseRole } from '../core/types';
import {
  canAccessExercise,
  canAccessModule,
  canAccessSection,
  computeGlobalProgress,
  isQuizUnlocked,
  getModuleCompletionStats,
  getModuleState,
  getRequiredExercises,
} from '../core/gamification';

interface SkillTreeViewProps {
  manifest: CourseManifest;
  progress: UserProgressState;
  badges: BadgeDef[];
  onChangeMode: (mode: ProgressionMode) => void;
  onChangeRole: (role: RoleFilter) => void;
  onOpenLesson: (moduleId: string, sectionId: string, subsectionId?: string) => void;
  onOpenQuiz: (moduleId: string) => void;
  onOpenChallenge: (exerciseId: string) => void;
}

const STATE_STYLES = {
  mastered: { badge: 'bg-emerald-50 text-emerald-700', label: 'Maîtrisé', icon: CheckCircle2 },
  in_progress: { badge: 'bg-amber-50 text-amber-700', label: 'En cours', icon: Zap },
  unlocked: { badge: 'bg-blue-50 text-blue-700', label: 'Disponible', icon: Unlock },
  locked: { badge: 'bg-slate-100 text-slate-600', label: 'Verrouillé', icon: Lock },
} satisfies Record<NodeState, { badge: string; label: string; icon: typeof Lock }>;

const TIERS = [
  { id: 1, title: 'Débutant', icon: Layers3 },
  { id: 2, title: 'Intermédiaire', icon: GitBranch },
  { id: 3, title: 'Avancé', icon: Braces },
] as const;

const MODULE_ICONS = [Database, Table2, Code2, GitBranch, Braces, ShieldCheck, Gauge];

const M8_PRIORITY_STYLES: Record<string, string> = {
  HAUTE: 'bg-blue-50 text-blue-700 border-blue-200',
  MOYENNE: 'bg-amber-50 text-amber-700 border-amber-200',
  CONCEPTUELLE: 'bg-violet-50 text-violet-700 border-violet-200',
  SPÉCIALISÉE: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function SkillTreeView({
  manifest,
  progress,
  badges,
  onChangeMode,
  onChangeRole,
  onOpenLesson,
  onOpenQuiz,
  onOpenChallenge,
}: SkillTreeViewProps) {
  const [selectedModuleId, setSelectedModuleId] = useState(manifest.modules[0].id);
  const inspectorRef = useRef<HTMLElement>(null);
  const mobileDetail = useRef(false);
  const globalStats = computeGlobalProgress(manifest, progress);
  const isCsharp = manifest.courseId === 'csharp';
  const isJavascript = manifest.courseId === 'javascript';
  const isBlazor = manifest.courseId === 'blazor';
  const isSsis = manifest.courseId === 'ssis';
  const isImmobilier = manifest.courseId === 'immobilier';
  const isBourseEtf = manifest.courseId === 'bourse-etf';
  const isSoftwareArchitect = manifest.courseId === 'software-architect';
  const isSchopenhauer = manifest.courseId === 'schopenhauer';
  const isRhetorique60j = manifest.courseId === 'rhetorique-60j';
  const isRepartie = manifest.courseId === 'repartie';
  const isEloquence = manifest.courseId === 'ayez-le-dernier-mot';
  const isCriticalThinking = manifest.courseId === 'critical-thinking';
  const isFrancais100j = manifest.courseId === 'francais-100j';
  const isAnglaisChoc = manifest.courseId === 'anglais-methode-choc';
  const usesSql = manifest.courseId === 'formation-ms-sql-server-tsql';
  const language = isAnglaisChoc ? 'Anglais Choc' : isFrancais100j ? 'Français 100j' : isCriticalThinking ? 'Pensée Critique' : isRhetorique60j ? 'Rhétorique 60j' : isEloquence ? 'Éloquence' : isRepartie ? 'Répartie' : isSchopenhauer ? 'Dialectique' : isSoftwareArchitect ? 'Software Architect' : isBourseEtf ? 'Bourse & ETF' : isImmobilier ? 'Immobilier' : isSsis ? 'SSIS' : isBlazor ? 'Blazor' : isJavascript ? 'JavaScript' : isCsharp ? 'C#' : 'T-SQL';
  const CourseIcon = usesSql || isSsis ? Database : (isImmobilier || isBourseEtf || isSoftwareArchitect || isSchopenhauer || isRepartie || isRhetorique60j || isEloquence || isCriticalThinking || isFrancais100j || isAnglaisChoc) ? BookOpen : Code2;

  const linearModules = manifest.modules.filter((m) => m.num <= 7);
  const m8Module = manifest.modules.find((m) => m.num === 8);
  const unlockedBadges = badges.filter((badge) => badge.unlocked);
  const selectedModule: ModuleNode =
    manifest.modules.find((m) => m.id === selectedModuleId) || manifest.modules[0];
  const selectedState = getModuleState(selectedModule, manifest, progress);
  const selectedLocked = !canAccessModule(selectedModule, manifest, progress);
  const firstAccessibleSection = selectedModule.sections.find((sec) => canAccessSection(sec, manifest, progress));
  const quizReady = isQuizUnlocked(selectedModule, manifest, progress);
  const coreBySection = (ids: string[]) => manifest.exercises.filter((ex) => ids.includes(ex.id) && exerciseRole(ex) === 'core');
  const selectedStats = getModuleCompletionStats(selectedModule, manifest, progress);
  const requiredExercises = getRequiredExercises(selectedModule, manifest);

  const filteredSections = selectedModule.sections.filter((sec) => {
    if (!usesSql || progress.roleFilter === 'all') return true;
    return sec.roles.includes(progress.roleFilter);
  });

  useEffect(() => {
    if (mobileDetail.current) {
      inspectorRef.current?.focus();
      mobileDetail.current = false;
    }
  }, [selectedModuleId]);

  const selectModule = (id: string) => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      if (id === selectedModuleId) inspectorRef.current?.focus();
      else mobileDetail.current = true;
    }
    setSelectedModuleId(id);
  };

  return (
    <div className="app-width page-stack">
      <section className="course-hero" aria-labelledby="course-title">
        <div className="course-hero-copy">
          <div className="course-kicker"><CourseIcon size={16} aria-hidden="true" /> {usesSql ? 'MS SQL Server & T-SQL' : manifest.title}</div>
          <h1 id="course-title">Votre parcours {language}</h1>
          <p>{isCsharp
            ? `${manifest.targetVersion} · Des premiers programmes console au gestionnaire de tickets Helpdesk.`
            : isBlazor ? 'Des premières interfaces Razor à la livraison d’une application métier.'
            : isSsis ? 'Des premiers packages ETL à l’orchestration SSISDB et au Data Warehouse.'
            : isImmobilier ? '10 stratégies gagnantes (Nathalie Coulaud) : sécurité, famille, revenus locatifs, fiscalité et achat plaisir par l’étude de cas.'
            : isBourseEtf ? 'Investir en bourse avec les ETF en 10 minutes par mois (Gabriel Massias) : allocation, DCA, PEA/CTO et discipline anti-krach.'
            : isAnglaisChoc ? 'Apprendre l’anglais par la méthode « choc » (Éric Cartier) : prononciation figurée, 30 leçons progressives, dialogues, verbes irréguliers et mises en situation bilingues.'
            : isFrancais100j ? '100 jours pour ne plus faire de fautes (Bénédicte Gaillard) : accords, conjugaison, participes passés, homophones, typographie et relecture éditoriale zéro faute.'
            : isCriticalThinking ? 'Pensée Critique & Méthode Socratique (Thinknetic) : biais cognitifs, scepticisme scientifique, détection des manipulations et art du questionnement.'
            : isRhetorique60j ? 'Jake Hemmings : communication, influence et parcours pratique en 60 jours.'
            : isEloquence ? 'Ayez le dernier mot ! : stratégie, argumentation, éloquence et simulations de débats.'
            : isRepartie ? 'Yves Gautier : contextes, répliques, précautions et simulations de répartie.'
            : isSchopenhauer ? 'Arthur Schopenhauer : stratagèmes, duels et parades argumentées.'
            : isSoftwareArchitect ? 'Software Architect (Michael Bell) : Capability Model, carrière, boîte à outils MSAC et préparation d’entretiens par l’étude de cas.'
            : isJavascript ? 'Des premiers scripts au DOM, aux API et aux applications Node.js.'
            : 'Du modèle relationnel à l’optimisation de requêtes. Étudiez, pratiquez sur SQL Server et débloquez les modules à votre rythme.'}</p>
          <div className="course-meta">
            <span><Layers3 size={16} aria-hidden="true" /> {manifest.modules.length} modules</span>
            <span><BookOpen size={16} aria-hidden="true" /> {manifest.counts.subsections} leçons</span>
            <span><Code2 size={16} aria-hidden="true" /> {globalStats.totalExercises} défis {usesSql ? 'essentiels' : language}</span>
            {globalStats.totalVaultExercises > 0 && <span>{globalStats.totalVaultExercises} exercices bonus Vault LBD</span>}
          </div>
        </div>

        <div className="hero-progress">
          <div className="hero-progress-title"><Gauge size={17} aria-hidden="true" /> Votre progression</div>
          <div className="hero-metric">
            <div><label htmlFor="core-progress">Parcours cœur</label><strong>{globalStats.corePct} %</strong></div>
            <progress className="progress-meter" id="core-progress" value={globalStats.corePct} max={100} />
            <small>{usesSql ? 'M1–M7 et priorités hautes de M8 · 55–75 h' : manifest.coreDurationLabel}</small>
          </div>
          <div className="hero-metric">
            <div><label htmlFor="full-progress">Parcours intégral</label><strong>{globalStats.fullPct} %</strong></div>
            <progress className="progress-meter progress-green" id="full-progress" value={globalStats.fullPct} max={100} />
            <small>{globalStats.doneSubsections}/{globalStats.totalSubsections} leçons · {globalStats.doneExercises}/{globalStats.totalExercises} défis · {usesSql ? '70–95 h' : manifest.fullDurationLabel}</small>
          </div>
          {globalStats.totalVaultExercises > 0 && (
            <div className="hero-metric">
              <div><label htmlFor="vault-progress">Exercices bonus Vault LBD</label><strong>+{globalStats.vaultXp} XP</strong></div>
              <progress className="progress-meter" id="vault-progress"
                value={globalStats.doneVaultExercises} max={globalStats.totalVaultExercises} />
              <small>{globalStats.doneVaultExercises}/{globalStats.totalVaultExercises} exercices validés</small>
            </div>
          )}
        </div>
      </section>

      <section className="tree-toolbar surface" aria-label="Options du parcours">
        <div>
          <h2>Arbre de compétences</h2>
          <p>{progress.mode === 'guided'
            ? !usesSql
              ? 'Pour débloquer un module, terminez les leçons et les ateliers requis de ses prérequis, puis réussissez leurs quiz à 75 %.'
              : 'Obtenez 75 % au quiz pour débloquer le module suivant.'
            : 'Tous les modules sont accessibles en mode libre.'}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Role Filter */}
          {usesSql && <div className="segmented-control" role="group" aria-label="Profil pédagogique">
            {(
              [
                ['all', 'Tous'],
                ['dev', 'Développeur'],
                ['analyst', 'Analyste'],
                ['dba', 'DBA'],
              ] as [RoleFilter, string][]
            ).map(([r, label]) => (
              <button
                key={r}
                type="button"
                onClick={() => onChangeRole(r)}
                aria-pressed={progress.roleFilter === r}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  progress.roleFilter === r
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>}

          {/* Guided vs Free Roam Toggle */}
          <div className="segmented-control" role="group" aria-label="Mode de progression">
            <button
              type="button"
              onClick={() => onChangeMode('guided')}
              aria-pressed={progress.mode === 'guided'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                progress.mode === 'guided'
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Guidé</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('free_roam')}
              aria-pressed={progress.mode === 'free_roam'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                progress.mode === 'free_roam'
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Libre</span>
            </button>
          </div>
        </div>
      </section>

      <div className="tree-layout">
        <div className="min-w-0">
          <div className="tier-path" id="modules-du-parcours" tabIndex={-1}>
            {TIERS.map(({ id, title, icon: TierIcon }) => {
              const modules = linearModules.filter((mod) => mod.tier === id);
              const states = modules.map((mod) => getModuleState(mod, manifest, progress));
              const mastered = states.filter((state) => state === 'mastered').length;
              return (
                <section key={id} className="tier" data-tier={id}
                  data-reached={states.some((state) => state !== 'locked')} aria-labelledby={`tier-${id}`}>
                  <div className="tier-heading">
                    <div className="tier-marker"><TierIcon size={20} aria-hidden="true" /></div>
                    <div>
                      <span className="tier-label">Palier {id}</span>
                      <h3 id={`tier-${id}`}>{title}</h3>
                    </div>
                    <span className="tier-count">{mastered}/{modules.length} maîtrisés</span>
                  </div>
                  <div className="tier-modules">
                    {modules.map((mod, index) => {
                      const state = states[index];
                      const stats = getModuleCompletionStats(mod, manifest, progress);
                      const { badge, label, icon: StateIcon } = STATE_STYLES[state];
                      const ModuleIcon = MODULE_ICONS[mod.num - 1];
                      return (
                        <button key={mod.id} type="button" className="module-card" data-state={state}
                          aria-pressed={selectedModule.id === mod.id} disabled={isCsharp && state === 'locked'}
                          onClick={() => selectModule(mod.id)}>
                          <span className="module-card-top">
                            <span className="module-icon"><ModuleIcon size={20} aria-hidden="true" /></span>
                            <span className={`state-pill ${badge}`}><StateIcon size={13} aria-hidden="true" /> {label}</span>
                          </span>
                          <span className="module-id">{mod.id} <span>·</span> {mod.optional ? 'Facultatif' : mod.estimatedHours}</span>
                          <span className="module-title">{mod.shortTitle}</span>
                          <span className="module-meta">
                            {stats.doneSubsections}/{stats.totalSubsections} leçons · {stats.doneExercises}/{stats.totalExercises} défis
                          </span>
                          <span className="module-quiz">Quiz {stats.quizPassed ? `${stats.quizBestScore} %` : '—'}</span>
                          <span className="module-progress">
                            <span className="module-track" aria-hidden="true"><span style={{ width: `${stats.pct}%` }} /></span>
                            <span>{stats.pct} %</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {id < TIERS.length && <span className="tier-connector" aria-hidden="true"><ArrowDown size={14} /></span>}
                </section>
              );
            })}
          </div>

          {/* Modular Crown M8 */}
          {m8Module && <section className="surface mt-6 p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Spécialisations M8</h2>
                <p className="mt-1 text-sm text-slate-600">À la carte dès M4 validé · {m8Module.sections.length} spécialisations</p>
              </div>
              <button
                type="button"
                onClick={() => selectModule('M8')}
                aria-pressed={selectedModule.id === 'M8'}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  selectedModule.id === 'M8'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Ouvrir M8
              </button>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {m8Module.sections.map((sec) => {
                const locked = !canAccessSection(sec, manifest, progress);
                const core = coreBySection(sec.exerciseIds);
                const done = core.filter((ex) => progress.exerciseProgress[ex.id]?.completed).length;

                return (
                  <button
                    key={sec.id}
                    type="button"
                    disabled={locked}
                    onClick={() => onOpenLesson('M8', sec.id, sec.subsections[0]?.id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                      locked
                        ? 'cursor-not-allowed border-dashed border-slate-200 bg-slate-50 text-slate-400'
                        : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-semibold text-slate-800">
                        {sec.id} {sec.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                        Essentiels {done}/{core.length}
                      </div>
                    </div>
                    {sec.m8Priority && (
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          M8_PRIORITY_STYLES[sec.m8Priority]
                        }`}
                      >
                        {sec.m8Priority}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>}
        </div>

        <aside className="tree-rail" aria-label="Détail du module et badges">
          <section ref={inspectorRef} tabIndex={-1} className="surface module-inspector" aria-labelledby="module-inspector-title">
            <a href="#modules-du-parcours" className="inspector-back">Retour aux modules</a>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="course-kicker">
                  {selectedModule.id} · Palier {selectedModule.tier}
                </span>
                <h2 id="module-inspector-title" className="mt-1.5 text-xl font-bold tracking-tight">
                  {selectedModule.shortTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Bonus de maîtrise : +{selectedModule.masteryBonusXp} XP · {selectedModule.estimatedHours}
                </p>
              </div>
              <span
                className={`state-pill mt-0.5 ${STATE_STYLES[selectedState].badge}`}
              >
                {STATE_STYLES[selectedState].label}
              </span>
            </div>

            {selectedLocked && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                Ce module est verrouillé en <strong>Mode Guidé</strong> (prérequis :{' '}
                {selectedModule.prerequisites.join(', ')}). {!usesSql
                  ? 'Terminez les leçons et les ateliers requis, puis réussissez le quiz de chaque prérequis (75 %).'
                  : 'Validez le quiz du module précédent (≥ 75 %).'} Vous pouvez aussi basculer en <strong>Mode Libre</strong> ci-dessus.
              </div>
            )}

            {/* Quick Actions for Module */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!firstAccessibleSection}
                onClick={() => {
                  const firstSec = firstAccessibleSection;
                  if (firstSec) onOpenLesson(selectedModule.id, firstSec.id, firstSec.subsections[0]?.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Lire le module</span>
              </button>

              <button
                type="button"
                disabled={!quizReady}
                title={
                  quizReady
                    ? `Ouvrir le quiz final de ${selectedModule.id}`
                    : `À terminer · ${selectedStats.doneSubsections}/${selectedStats.totalSubsections} leçons · ${selectedStats.doneExercises}/${selectedStats.totalExercises} ${selectedStats.requiredExerciseLabel}`
                }
                onClick={() => onOpenQuiz(selectedModule.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-500"
              >
                {quizReady ? <Award className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                <span>
                  {quizReady
                    ? `Quiz final ${selectedModule.id} ${selectedStats.quizPassed ? `(${selectedStats.quizBestScore}%)` : '(+100 XP)'}`
                    : `Quiz final · Fin du module`}
                </span>
              </button>
            </div>

            {/* Sections List */}
            <div className="inspector-sections">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
                Sections ({filteredSections.length})
              </div>
              {filteredSections.length === 0 && <p className="text-sm text-slate-600">Aucune section pour ce profil.</p>}
              {filteredSections.map((sec) => {
                const locked = !canAccessSection(sec, manifest, progress);
                const doneSubs = sec.subsections.filter((s) =>
                  progress.completedSubsections.includes(s.id)
                ).length;
                const allDone = sec.subsections.length > 0 && doneSubs === sec.subsections.length;
                const required = requiredExercises.filter((ex) => sec.exerciseIds.includes(ex.id));
                const done = required.filter((ex) => progress.exerciseProgress[ex.id]?.completed).length;

                return (
                  <div
                    key={sec.id}
                    className="inspector-section"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => onOpenLesson(selectedModule.id, sec.id, sec.subsections[0]?.id)}
                        className="flex items-center gap-2 text-left text-sm font-semibold text-slate-800 hover:text-blue-700 disabled:cursor-not-allowed disabled:text-slate-600"
                      >
                        {locked ? (
                          <Lock className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                        ) : allDone ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span>
                          {sec.id} {sec.title}
                          {locked && sec.requiredModuleId && <span className="ml-2 text-xs">Requis : {sec.requiredModuleId}</span>}
                        </span>
                      </button>
                      <span className="shrink-0 text-xs font-medium text-slate-500 tabular-nums">
                        {selectedStats.requiredExerciseLabel === 'jalons' ? 'Jalons' : 'Essentiels'} {done}/{required.length}
                      </span>
                    </div>

                    {required.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 pl-6">
                        {required.map((exercise) => {
                          const { id: exId, title } = exercise;
                          const exDone = Boolean(progress.exerciseProgress[exId]?.completed);
                          return (
                            <button
                              key={exId}
                              type="button"
                              title={title}
                              disabled={!canAccessExercise(exercise, manifest, progress)}
                              onClick={() => onOpenChallenge(exId)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                                exDone
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
                              } disabled:cursor-not-allowed disabled:opacity-50`}
                            >
                              <Code2 className="h-3 w-3" />
                              <span>Défi {exId}{exDone && <span className="sr-only"> · Validé</span>}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="surface badge-showcase" aria-labelledby="badge-showcase-title">
            <div className="flex items-center gap-3">
              <span className="badge-emblem" data-unlocked="true"><Trophy size={20} aria-hidden="true" /></span>
              <div>
                <h2 id="badge-showcase-title" className="font-bold tracking-tight">Badges de maîtrise</h2>
                <p className="text-xs text-slate-600">{unlockedBadges.length} sur {badges.length} débloqués</p>
              </div>
            </div>
            <div className="badge-showcase-grid">
              {[...unlockedBadges, ...badges.filter((badge) => !badge.unlocked)].slice(0, 6).map((badge) => (
                <div key={badge.id} className="badge-preview" title={badge.description}>
                  <span className="badge-emblem" data-unlocked={badge.unlocked}>
                    {badge.unlocked ? <Award size={17} aria-hidden="true" /> : <Lock size={15} aria-hidden="true" />}
                  </span>
                  <span>{badge.name}<span className="sr-only"> · {badge.unlocked ? 'Débloqué' : 'Verrouillé'}</span></span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
