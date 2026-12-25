import { useEffect } from 'react';
import { Award, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Circle, Code2, Lock } from 'lucide-react';
import type { CourseManifest, ExerciseNode, QuizQuestion, UserProgressState } from '../core/types';
import { exerciseRole } from '../core/types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { QuizRunner } from './QuizRunner';
import { canAccessExercise, canAccessModule, canAccessSection, getModuleCompletionStats, getRequiredExercises, getRequiredSections, isQuizUnlocked, xpRules } from '../core/gamification';

interface LessonQuizViewProps {
  manifest: CourseManifest;
  quizBank: Record<string, QuizQuestion[]>;
  progress: UserProgressState;
  moduleId: string;
  sectionId: string;
  subsectionId: string | null;
  tab: 'lesson' | 'quiz';
  onChangeTab: (tab: 'lesson' | 'quiz') => void;
  onSelectLocation: (moduleId: string, sectionId: string, subsectionId: string | null) => void;
  onCompleteSubsection: (subId: string) => void;
  onToggleChecklist: (filePath: string, itemId: string, totalInFile: number) => void;
  onCompleteQuiz: (moduleId: string, scorePct: number) => void;
  onOpenChallenge: (exerciseId: string) => void;
  onJumpSectionRef: (ref: string) => void;
}

export function LessonQuizView({
  manifest,
  quizBank,
  progress,
  moduleId,
  sectionId,
  subsectionId,
  tab,
  onChangeTab,
  onSelectLocation,
  onCompleteSubsection,
  onToggleChecklist,
  onCompleteQuiz,
  onOpenChallenge,
  onJumpSectionRef,
}: LessonQuizViewProps) {
  const accessibleModules = new Set(manifest.modules.filter((m) => canAccessModule(m, manifest, progress)).map((m) => m.id));
  const mod = manifest.modules.find((m) => m.id === moduleId && accessibleModules.has(m.id)) ??
    manifest.modules.find((m) => accessibleModules.has(m.id));
  const quizUnlocked = Boolean(mod && isQuizUnlocked(mod, manifest, progress));
  const activeTab = tab === 'quiz' && quizUnlocked ? 'quiz' : 'lesson';
  const accessibleSections = new Set(mod?.sections.filter((s) => canAccessSection(s, manifest, progress)).map((s) => s.id));
  const sec = mod?.sections.find((s) => s.id === sectionId && accessibleSections.has(s.id)) ??
    mod?.sections.find((s) => accessibleSections.has(s.id));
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
  const isGuidedBook = isSsis || isImmobilier || isBourseEtf || isSoftwareArchitect || isSchopenhauer || isRepartie || isRhetorique60j || isEloquence || isCriticalThinking || isFrancais100j || isAnglaisChoc;
  const rules = xpRules(manifest);
  const sub = sec?.id !== sectionId ? sec?.subsections[0] ?? null
    : subsectionId ? sec?.subsections.find((s) => s.id === subsectionId) ?? null
      : isCsharp || isJavascript || isBlazor || isGuidedBook ? sec?.subsections[0] ?? null : null;

  const flatSubs = mod?.sections.flatMap((s) =>
    s.subsections.map((sb) => ({ section: s, sub: sb }))
  ) ?? [];
  const currentIdx = sub ? flatSubs.findIndex((x) => x.sub.id === sub.id) : -1;
  const prevItem = currentIdx > 0 ? flatSubs[currentIdx - 1] : null;
  const nextItem = sub ? flatSubs[currentIdx + 1] : flatSubs.find(({ section }) => section.id === sec?.id);
  const nextLocked = nextItem && !accessibleSections.has(nextItem.section.id);

  const isSubDone = sub ? progress.completedSubsections.includes(sub.id) : false;
  const activeFilePath = sub?.filePath ?? sec?.filePath;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab, activeFilePath]);

  if (!mod || !sec || !activeFilePath) return null;

  const activeChecklists = sub ? sub.checklists : sec.checklists;
  const stats = getModuleCompletionStats(mod, manifest, progress);
  const requiredSections = getRequiredSections(mod, manifest);
  const quizPrerequisite = !stats.sectionPrerequisitesMet && requiredSections.filter((s) => s.requiredModuleId).at(-1)?.requiredModuleId;
  const quizRequirements = `${stats.doneSubsections}/${stats.totalSubsections} leçons · ${stats.doneExercises}/${stats.totalExercises} ${stats.requiredExerciseLabel}${quizPrerequisite ? ` · Maîtriser ${quizPrerequisite}` : ''}`;
  const isAtModuleEnd = Boolean(sub && sub.id === flatSubs.at(-1)?.sub.id);
  const showPractice = !sub || sub.id === sec.subsections.at(-1)?.id;
  const sectionExercises = showPractice ? manifest.exercises.filter((ex) => sec.exerciseIds.includes(ex.id)) : [];
  const core = sectionExercises.filter((ex) => exerciseRole(ex) === 'core');
  const practice = sectionExercises.filter((ex) => exerciseRole(ex) === 'practice');
  const milestones = isJavascript || isBlazor || isGuidedBook ? manifest.exercises.filter((ex) => ex.sectionId === sec.id && exerciseRole(ex) === 'milestone')
    : isCsharp ? sectionExercises.filter((ex) => exerciseRole(ex) === 'milestone') : isAtModuleEnd
    ? manifest.exercises.filter((ex) => ex.moduleId === mod.id && exerciseRole(ex) === 'milestone')
    : [];
  const required = isCsharp ? getRequiredExercises(mod, manifest) : core;
  const pendingExercise = required.find((ex) => (!isCsharp || ex.sectionId === sec.id) &&
    !progress.exerciseProgress[ex.id]?.completed && canAccessExercise(ex, manifest, progress));
  const remainingItem = isCsharp && !quizUnlocked
    ? flatSubs.find(({ section, sub: lesson }) => lesson.id !== sub?.id &&
      accessibleSections.has(section.id) && requiredSections.includes(section) &&
      (!progress.completedSubsections.includes(lesson.id) ||
        required.some((ex) => ex.sectionId === section.id && !progress.exerciseProgress[ex.id]?.completed)))
    : undefined;
  const continueLocked = !pendingExercise && nextLocked;
  const continueCsharp = () => {
    if (continueLocked) return;
    if (sub && !isSubDone) onCompleteSubsection(sub.id);
    if (pendingExercise) onOpenChallenge(pendingExercise.id);
    else if (nextItem) onSelectLocation(mod.id, nextItem.section.id, nextItem.sub.id);
    else if (quizUnlocked) onChangeTab('quiz');
    else if (isSubDone && remainingItem) onSelectLocation(mod.id, remainingItem.section.id, remainingItem.sub.id);
  };
  const coreDone = core.filter((ex) => progress.exerciseProgress[ex.id]?.completed).length;
  const exerciseButton = (ex: ExerciseNode) => {
    const done = progress.exerciseProgress[ex.id]?.completed;
    const locked = !canAccessExercise(ex, manifest, progress);
    return (
      <button key={ex.id} type="button" onClick={() => onOpenChallenge(ex.id)}
        disabled={locked}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${
          done ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-blue-300 bg-white text-blue-800 hover:bg-blue-50'
        }`}>
        {locked ? <Lock size={14} aria-hidden="true" /> : done ? <CheckCircle2 size={14} aria-hidden="true" /> : <Code2 size={14} aria-hidden="true" />}
        <span>{/^\d/.test(ex.id) ? `Défi ${ex.id} — ` : ''}{ex.title}{isCsharp && ` · ${ex.stars}★`}{(isJavascript || isBlazor || isGuidedBook) && locked && ex.requiredModuleId && ` · Requis : ${ex.requiredModuleId}`}{done && <span className="sr-only"> · Validé</span>}</span>
      </button>
    );
  };

  return (
    <div className="app-width lesson-layout">
      {/* Left Sidebar: Module Outline */}
      <aside className="lesson-outline" aria-label="Sommaire du module">
        <div className="surface p-4">
          <div className="mb-3">
            <label htmlFor="lesson-module" className="course-kicker">Module actif
            </label>
            <select
              id="lesson-module"
              value={mod.id}
              onChange={(e) => {
                const nextMod = manifest.modules.find((m) => m.id === e.target.value);
                if (nextMod && accessibleModules.has(nextMod.id)) {
                  const s0 = nextMod.sections.find((s) => canAccessSection(s, manifest, progress));
                  if (!s0) return;
                  onChangeTab('lesson');
                  onSelectLocation(nextMod.id, s0.id, s0.subsections[0]?.id || null);
                }
              }}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800"
            >
              {manifest.modules.map((m) => (
                <option key={m.id} value={m.id} disabled={!accessibleModules.has(m.id)}>
                  {!accessibleModules.has(m.id) && '🔒 '}{m.id} — {m.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="lesson-outline-list">
            {mod.sections.map((s) => {
              const locked = !accessibleSections.has(s.id);
              const lockLabel = locked && s.requiredModuleId ? `🔒 ${isJavascript || isBlazor || isGuidedBook ? 'Requis : ' : ''}${s.requiredModuleId} · ` : '';
              return (
                <div key={s.id} className="space-y-1">
                  {!isCsharp && <button
                    type="button"
                    disabled={locked}
                    aria-current={sec.id === s.id && !sub && activeTab === 'lesson' ? 'location' : undefined}
                    onClick={() => {
                      onChangeTab('lesson');
                      onSelectLocation(mod.id, s.id, null);
                    }}
                    className={`w-full rounded-lg px-2 py-1.5 text-left text-xs font-bold transition-colors ${
                      sec.id === s.id && !sub && activeTab === 'lesson'
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {lockLabel}{s.id} {s.title}
                  </button>}
                  <div className={isCsharp ? 'space-y-0.5' : 'space-y-0.5 pl-2'}>
                    {s.subsections.map((sb) => {
                      const done = progress.completedSubsections.includes(sb.id);
                      const active = sub?.id === sb.id && activeTab === 'lesson';
                      const StatusIcon = done ? CheckCircle2 : Circle;
                      return (
                        <button
                          key={sb.id}
                          type="button"
                          disabled={locked}
                          aria-current={active ? 'location' : undefined}
                          onClick={() => {
                            onChangeTab('lesson');
                            onSelectLocation(mod.id, s.id, sb.id);
                          }}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                            active
                              ? 'bg-blue-700 font-semibold text-white'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          <StatusIcon
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active
                                ? 'text-blue-200'
                                : done
                                  ? 'text-emerald-600'
                                  : 'text-slate-300'
                            }`}
                          />
                          <span className="min-w-0">
                            {lockLabel}{isCsharp ? s.title : `${sb.id} ${sb.title}`}
                            {done && <span className="sr-only"> · Leçon validée</span>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quiz final */}
          <button
            type="button"
            disabled={!quizUnlocked}
            title={
              quizUnlocked
                ? `Ouvrir le quiz final de ${mod.id}`
                : `À terminer en Mode Guidé · ${quizRequirements}`
            }
            onClick={() => onChangeTab('quiz')}
            className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              !quizUnlocked
                ? 'cursor-not-allowed border-dashed border-slate-300 bg-slate-100 text-slate-500'
                : activeTab === 'quiz'
                  ? 'border-violet-600 bg-violet-700 text-white'
                  : 'border-violet-200 bg-violet-50 text-violet-800 hover:bg-violet-100'
            }`}
          >
            {quizUnlocked ? <Award className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
            <span>
              {quizUnlocked
                ? `Quiz final ${mod.id} (${progress.quizAttempts[mod.id]?.bestScorePct ?? 0} %)`
                : `Quiz final ${mod.id} · Fin du module`}
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 space-y-4">
        {/* Top Bar / Breadcrumb + Contextual Back/Quiz Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 surface px-5 py-3.5">
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-blue-700">{mod.id}</span>
            <span className="mx-1.5">/</span>
            <span className="font-medium text-slate-700">{sec.id} {sec.title}</span>
            {sub && !isCsharp && (
              <>
                <span className="mx-1.5">/</span>
                <span className="font-semibold text-slate-900">§{sub.id}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {activeTab === 'quiz' ? (
              <button
                type="button"
                onClick={() => onChangeTab('lesson')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Retour aux leçons</span>
              </button>
            ) : !quizUnlocked && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 tabular-nums">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Quiz final · {quizRequirements}</span>
              </span>
            )}
          </div>
        </div>

        {activeTab === 'quiz' ? (
          <QuizRunner
            key={mod.id}
            moduleId={mod.id}
            questions={quizBank[mod.id] || []}
            xp={rules}
            isCsharp={isCsharp} isJavascript={isJavascript} isBlazor={isBlazor}
            bestScorePct={progress.quizAttempts[mod.id]?.bestScorePct ?? 0}
            onComplete={onCompleteQuiz}
            onJumpSectionRef={onJumpSectionRef}
          />
        ) : (
          <article key={activeFilePath} className="surface reading-card reveal">
            <MarkdownRenderer
              markdown={sub ? sub.contentMd : sec.overviewMd}
              filePath={activeFilePath}
              checkedChecklistIds={progress.checkedChecklistIds}
              onToggleChecklist={(itemId) =>
                onToggleChecklist(activeFilePath, itemId, activeChecklists.length)
              }
              onJumpSectionRef={onJumpSectionRef}
            />

            {core.length > 0 && (
              <section className="mt-6 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                <h2 className="text-sm font-bold text-blue-800">Mettre en pratique §{sec.id} (Essentiel · {coreDone}/{core.length})</h2>
                <div className="mt-2.5 flex flex-wrap gap-2">{core.slice(0, 3).map(exerciseButton)}</div>
                {core.length > 3 && <details className="mt-2 text-sm text-blue-800">
                  <summary className="cursor-pointer">Autres défis essentiels ({core.length - 3})</summary>
                  <div className="mt-2 flex flex-wrap gap-2">{core.slice(3).map(exerciseButton)}</div>
                </details>}
              </section>
            )}
            {practice.length > 0 && (
              <details className="mt-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700">
                <summary className="cursor-pointer font-semibold">S’entraîner davantage (+{practice.length} exercices complémentaires)</summary>
                <div className="mt-2 flex flex-wrap gap-2">{practice.map(exerciseButton)}</div>
              </details>
            )}
            {milestones.length > 0 && (
              <section className="mt-6 rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h2 className="text-sm font-bold text-violet-900">{isCsharp || isJavascript || isBlazor || isGuidedBook ? 'Atelier du projet' : 'Projet fil rouge'}</h2>
                <div className="mt-2 flex flex-wrap gap-2">{milestones.map(exerciseButton)}</div>
              </section>
            )}

            {/* Footer: Mark Complete (+15 XP) + Prev/Next */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2">
                {prevItem && (
                  <button
                    type="button"
                    disabled={!accessibleSections.has(prevItem.section.id)}
                    onClick={() => onSelectLocation(mod.id, prevItem.section.id, prevItem.sub.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>§{prevItem.sub.id}</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {sub && (
                  <button
                    type="button"
                    onClick={() => onCompleteSubsection(sub.id)}
                    disabled={isSubDone}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      isSubDone
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{isSubDone ? 'Leçon validée' : 'Marquer comme lu'} (+{rules.lesson} XP)</span>
                  </button>
                )}

                {isCsharp ? (
                  <button type="button" onClick={continueCsharp} disabled={continueLocked}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600">
                    {continueLocked && <Lock className="h-4 w-4" aria-hidden="true" />}
                    <span>{pendingExercise ? 'Continuer vers l’atelier' : continueLocked
                      ? `Terminez ${nextItem?.section.requiredModuleId} pour continuer`
                      : !nextItem && quizUnlocked ? 'Passer au quiz final' : 'Continuer'}</span>
                    {!continueLocked && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
                  </button>
                ) : pendingExercise ? (
                  <button type="button" onClick={() => onOpenChallenge(pendingExercise.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800">
                    <span>Mettre en pratique (Défi {pendingExercise.id})</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : nextItem ? (
                  <button
                    type="button"
                    disabled={nextLocked}
                    onClick={() => onSelectLocation(mod.id, nextItem.section.id, nextItem.sub.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    <span>{nextLocked ? `🔒 Terminez ${nextItem.section.requiredModuleId} pour continuer` : `Suivant (§${nextItem.sub.id})`}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : quizUnlocked && (
                  <button
                    type="button"
                    onClick={() => onChangeTab('quiz')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-800"
                  >
                    <Award className="h-4 w-4" />
                    <span>Passer au Quiz final</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
