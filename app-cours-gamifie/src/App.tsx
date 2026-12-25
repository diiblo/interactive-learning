import { lazy, Suspense, useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import siblingCoursesJson from './generated/sibling-courses.json';
import type {
  CourseId,
  CourseManifest,
  ExerciseNode,
  ProgressionMode,
  QuizQuestion,
  RoleFilter,
  SiblingCourse,
  SectionNode,
  UserProgressState,
} from './core/types';
import {
  canAccessExercise,
  canAccessModule,
  canAccessSection,
  isQuizUnlocked,
  isPrerequisiteMastered,
  computeExerciseXp,
  computeQuizXp,
  computeTotalXp,
  createInitialProgress,
  evaluateBadges,
  getCurrentRank,
  getRequiredExercises,
  loadProgress,
  saveProgress,
  touchStreak,
  xpRules,
  SQL_COURSE_ID,
} from './core/gamification';
import { Topbar, type ActiveScreen } from './components/Topbar';
import { SkillTreeView } from './components/SkillTreeView';
import { LessonQuizView } from './components/LessonQuizView';
import { ChallengeWorkspaceView, type SqlExerciseFilter } from './components/ChallengeWorkspaceView';
import type { CsharpExerciseFilter } from './components/CsharpChallenge';
import type { JavascriptExerciseFilter } from './components/JavascriptChallenge';
import { MultiCourseHubView } from './components/MultiCourseHubView';
import { AnnexesDrawer, BadgesModal } from './components/Drawers';
import { WikiNavigation } from './components/MarkdownRenderer';
import { createWikiResolver, type WikiTarget } from './core/wikilinks';

function loadCourse(
  loadManifest: () => Promise<{ default: unknown }>,
  loadQuizBank: () => Promise<{ default: unknown }>,
) {
  return lazy(async () => {
    const [manifest, quizBank] = await Promise.all([loadManifest(), loadQuizBank()]);
    return {
      default: (props: Omit<CourseWorkspaceProps, 'manifest' | 'quizBank'>) =>
        <CourseWorkspace {...props} manifest={manifest.default as CourseManifest} quizBank={quizBank.default as Record<string, QuizQuestion[]>} />,
    };
  });
}

const courses = {
  [SQL_COURSE_ID]: loadCourse(
    () => import('./generated/course-manifest.json'),
    () => import('./generated/quiz-bank.json'),
  ),
  csharp: loadCourse(
    () => import('./generated/csharp-manifest.json'),
    () => import('./generated/csharp-quiz-bank.json'),
  ),
  blazor: loadCourse(
    () => import('./generated/blazor-manifest.json'),
    () => import('./generated/blazor-quiz-bank.json'),
  ),
  javascript: loadCourse(
    () => import('./generated/javascript-manifest.json'),
    () => import('./generated/javascript-quiz-bank.json'),
  ),
  ssis: loadCourse(
    () => import('./generated/ssis-manifest.json'),
    () => import('./generated/ssis-quiz-bank.json'),
  ),
  immobilier: loadCourse(
    () => import('./generated/immobilier-manifest.json'),
    () => import('./generated/immobilier-quiz-bank.json'),
  ),
  'bourse-etf': loadCourse(
    () => import('./generated/bourse-etf-manifest.json'),
    () => import('./generated/bourse-etf-quiz-bank.json'),
  ),
  'software-architect': loadCourse(
    () => import('./generated/software-architect-manifest.json'),
    () => import('./generated/software-architect-quiz-bank.json'),
  ),
  'ayez-le-dernier-mot': loadCourse(
    () => import('./generated/ayez-le-dernier-mot-manifest.json'),
    () => import('./generated/ayez-le-dernier-mot-quiz-bank.json'),
  ),
  'rhetorique-60j': loadCourse(
    () => import('./generated/rhetorique-60j-manifest.json'),
    () => import('./generated/rhetorique-60j-quiz-bank.json'),
  ),
  'critical-thinking': loadCourse(
    () => import('./generated/critical-thinking-manifest.json'),
    () => import('./generated/critical-thinking-quiz-bank.json'),
  ),
  repartie: loadCourse(
    () => import('./generated/repartie-manifest.json'),
    () => import('./generated/repartie-quiz-bank.json'),
  ),
  schopenhauer: loadCourse(
    () => import('./generated/schopenhauer-manifest.json'),
    () => import('./generated/schopenhauer-quiz-bank.json'),
  ),
  'francais-100j': loadCourse(
    () => import('./generated/francais-100j-manifest.json'),
    () => import('./generated/francais-100j-quiz-bank.json'),
  ),
  'anglais-methode-choc': loadCourse(
    () => import('./generated/anglais-methode-choc-manifest.json'),
    () => import('./generated/anglais-methode-choc-quiz-bank.json'),
  ),
};
const siblingCourses = siblingCoursesJson as SiblingCourse[];
const activeCourses = siblingCourses.filter((course) => course.active);
const ACTIVE_COURSE_KEY = 'elearning_active_course';

interface LessonLocation {
  moduleId: string;
  sectionId: string;
  subsectionId: string | null;
  tab: 'lesson' | 'quiz';
}

interface CourseSelection {
  lesson: LessonLocation;
  exerciseId: string;
  annexId: string;
}

function isCourseId(id: string | null): id is CourseId {
  return id !== null && Object.hasOwn(courses, id) && activeCourses.some((course) => course.id === id);
}

function loadActiveCourse(): CourseId {
  try {
    const saved = localStorage.getItem(ACTIVE_COURSE_KEY);
    return isCourseId(saved) ? saved : SQL_COURSE_ID;
  } catch {
    return SQL_COURSE_ID;
  }
}

export function App() {
  const [courseId, setCourseId] = useState<CourseId>(loadActiveCourse);
  const selections = useRef<Partial<Record<CourseId, CourseSelection>>>({});
  const restoreCourseFocus = useRef(false);
  const [progressByCourse, setProgressByCourse] = useState(() => ({
    [SQL_COURSE_ID]: loadProgress(SQL_COURSE_ID),
    csharp: loadProgress('csharp'),
    javascript: loadProgress('javascript'),
    blazor: loadProgress('blazor'),
    ssis: loadProgress('ssis'),
    immobilier: loadProgress('immobilier'),
    'bourse-etf': loadProgress('bourse-etf'),
    'software-architect': loadProgress('software-architect'),
    schopenhauer: loadProgress('schopenhauer'),
    'rhetorique-60j': loadProgress('rhetorique-60j'),
    repartie: loadProgress('repartie'),
    'ayez-le-dernier-mot': loadProgress('ayez-le-dernier-mot'),
    'critical-thinking': loadProgress('critical-thinking'),
    'francais-100j': loadProgress('francais-100j'),
    'anglais-methode-choc': loadProgress('anglais-methode-choc'),
  }));

  const setProgress: Dispatch<SetStateAction<UserProgressState>> = (update) => {
    setProgressByCourse((previous) => ({
      ...previous,
      [courseId]: typeof update === 'function' ? update(previous[courseId]) : update,
    }));
  };

  const sqlProgress = progressByCourse[SQL_COURSE_ID];
  const csharpProgress = progressByCourse.csharp;
  useEffect(() => saveProgress(sqlProgress, SQL_COURSE_ID), [sqlProgress]);
  useEffect(() => saveProgress(csharpProgress, 'csharp'), [csharpProgress]);
  const blazorProgress = progressByCourse.blazor;
  useEffect(() => saveProgress(blazorProgress, 'blazor'), [blazorProgress]);
  const javascriptProgress = progressByCourse.javascript;
  useEffect(() => saveProgress(javascriptProgress, 'javascript'), [javascriptProgress]);
  const ssisProgress = progressByCourse.ssis;
  useEffect(() => saveProgress(ssisProgress, 'ssis'), [ssisProgress]);
  const immobilierProgress = progressByCourse.immobilier;
  useEffect(() => saveProgress(immobilierProgress, 'immobilier'), [immobilierProgress]);
  const bourseEtfProgress = progressByCourse['bourse-etf'];
  useEffect(() => saveProgress(bourseEtfProgress, 'bourse-etf'), [bourseEtfProgress]);
  const softwareArchitectProgress = progressByCourse['software-architect'];
  useEffect(() => saveProgress(softwareArchitectProgress, 'software-architect'), [softwareArchitectProgress]);
  const rhetorique60jProgress = progressByCourse['rhetorique-60j'];
  useEffect(() => saveProgress(rhetorique60jProgress, 'rhetorique-60j'), [rhetorique60jProgress]);
  const repartieProgress = progressByCourse.repartie;
  useEffect(() => saveProgress(repartieProgress, 'repartie'), [repartieProgress]);
  const schopenhauerProgress = progressByCourse.schopenhauer;
  useEffect(() => saveProgress(schopenhauerProgress, 'schopenhauer'), [schopenhauerProgress]);
  const ayezLeDernierMotProgress = progressByCourse['ayez-le-dernier-mot'];
  useEffect(() => saveProgress(ayezLeDernierMotProgress, 'ayez-le-dernier-mot'), [ayezLeDernierMotProgress]);
  const criticalThinkingProgress = progressByCourse['critical-thinking'];
  useEffect(() => saveProgress(criticalThinkingProgress, 'critical-thinking'), [criticalThinkingProgress]);
  const francais100jProgress = progressByCourse['francais-100j'];
  useEffect(() => saveProgress(francais100jProgress, 'francais-100j'), [francais100jProgress]);
  const anglaisChocProgress = progressByCourse['anglais-methode-choc'];
  useEffect(() => saveProgress(anglaisChocProgress, 'anglais-methode-choc'), [anglaisChocProgress]);

  const openCourse = (id: string) => {
    if (!isCourseId(id)) return;
    if (id !== courseId) restoreCourseFocus.current = true;
    setCourseId(id);
    try {
      localStorage.setItem(ACTIVE_COURSE_KEY, id);
    } catch {
      // The course remains available for the current session.
    }
  };

  const Workspace = courses[courseId];
  return <Suspense fallback={<p className="app-width page-stack" role="status">Chargement du parcours…</p>}>
    <Workspace key={courseId} courseId={courseId}
      progress={progressByCourse[courseId]} setProgress={setProgress} onOpenCourse={openCourse}
      selection={selections.current[courseId]}
      restoreCourseFocus={restoreCourseFocus.current}
      onSelect={(next) => { selections.current[courseId] = next; }} />
  </Suspense>;
}

interface CourseWorkspaceProps {
  courseId: CourseId;
  manifest: CourseManifest;
  quizBank: Record<string, QuizQuestion[]>;
  progress: UserProgressState;
  setProgress: Dispatch<SetStateAction<UserProgressState>>;
  onOpenCourse: (id: string) => void;
  selection?: CourseSelection;
  restoreCourseFocus: boolean;
  onSelect: (selection: CourseSelection) => void;
}

function CourseWorkspace({
  courseId, manifest, quizBank, progress, setProgress, onOpenCourse, selection, onSelect, restoreCourseFocus,
}: CourseWorkspaceProps) {
  const provider = manifest.provider ?? activeCourses.find((course) => course.id === courseId)?.provider;
  const usesSql = provider === 'sql-tsql';
  const rules = xpRules(manifest);
  const [screen, setScreen] = useState<ActiveScreen>('tree');
  const accessibleModules = new Set(manifest.modules.filter((mod) => canAccessModule(mod, manifest, progress)).map((mod) => mod.id));
  const firstModule = manifest.modules.find((mod) => accessibleModules.has(mod.id)) ?? manifest.modules[0];
  const firstSection = firstModule.sections.find((section) => canAccessSection(section, manifest, progress)) ?? firstModule.sections[0];
  const firstLesson: LessonLocation = {
    moduleId: firstModule.id, sectionId: firstSection.id,
    subsectionId: firstSection.subsections[0]?.id ?? null, tab: 'lesson',
  };
  const firstExerciseId = manifest.exercises.find((ex) => canAccessExercise(ex, manifest, progress))?.id ?? '';
  const [requestedLesson, setLessonLoc] = useState<LessonLocation>(selection?.lesson ?? firstLesson);
  const [requestedExerciseId, setActiveExerciseId] = useState(selection?.exerciseId ?? firstExerciseId);
  const [showExerciseSolution, setShowExerciseSolution] = useState(false);
  const [sqlExerciseFilter, setSqlExerciseFilter] = useState<SqlExerciseFilter>('all');
  const [csharpExerciseFilter, setCsharpExerciseFilter] = useState<CsharpExerciseFilter>('all');
  const [javascriptExerciseFilter, setJavascriptExerciseFilter] = useState<JavascriptExerciseFilter>('all');
  const [annexId, setAnnexId] = useState(selection?.annexId ?? (usesSql ? 'D' : manifest.annexes[0].id));

  const requestedModule = manifest.modules.find((mod) => mod.id === requestedLesson.moduleId);
  const requestedSection = requestedModule?.sections.find((section) => section.id === requestedLesson.sectionId);
  const lessonLoc = !requestedModule || !requestedSection || !canAccessSection(requestedSection, manifest, progress) ? firstLesson
    : requestedLesson.tab === 'quiz' && !isQuizUnlocked(requestedModule, manifest, progress)
      ? { ...requestedLesson, tab: 'lesson' as const }
      : requestedLesson;
  const requestedExercise = manifest.exercises.find((ex) => ex.id === requestedExerciseId);
  const activeExerciseId = requestedExercise && canAccessExercise(requestedExercise, manifest, progress)
    ? requestedExerciseId : firstExerciseId;

  useEffect(() => {
    if (lessonLoc !== requestedLesson) setLessonLoc(lessonLoc);
    if (activeExerciseId !== requestedExerciseId) {
      setActiveExerciseId(activeExerciseId);
      setShowExerciseSolution(false);
    }
    onSelect({ lesson: lessonLoc, exerciseId: activeExerciseId, annexId });
  }, [lessonLoc, requestedLesson, activeExerciseId, requestedExerciseId, annexId, onSelect]);
  const [resolveWiki] = useState(() => createWikiResolver(manifest));
  const [annexesOpen, setAnnexesOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; locked: boolean } | null>(null);

  const [sqlStatus, setSqlStatus] = useState<{ connected: boolean; tablesReady: boolean; port?: number; adventureWorksReady?: boolean }>({
    connected: false, tablesReady: false,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [screen]);

  useEffect(() => {
    if (!usesSql) return;
    const controller = new AbortController();
    const updateStatus = () => fetch('/api/sql/status', { signal: controller.signal })
      .then((response) => response.status === 409 ? null : response.json())
      .then((data) => {
        if (data && !controller.signal.aborted) setSqlStatus({
          connected: Boolean(data.connected), tablesReady: Boolean(data.tablesReady), port: data.port,
          adventureWorksReady: Boolean(data.adventureWorksReady),
        });
      })
      .catch(() => {
        if (!controller.signal.aborted) setSqlStatus({ connected: false, tablesReady: false });
      });
    void updateStatus();
    const timer = window.setInterval(updateStatus, 20000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [usesSql]);

  const toastTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (message: string, locked = false) => {
    setToast({ message, locked });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const totalXp = computeTotalXp(manifest, progress);
  const rank = getCurrentRank(totalXp, courseId);
  const badges = evaluateBadges(manifest, progress);

  const handleChangeMode = (mode: ProgressionMode) =>
    setProgress((p) => ({ ...p, mode }));

  const handleChangeRole = (roleFilter: RoleFilter) =>
    setProgress((p) => ({ ...p, roleFilter }));

  const handleCompleteSubsection = (subId: string) => {
    const section = manifest.modules.flatMap((mod) => mod.sections)
      .find((item) => item.subsections.some((sub) => sub.id === subId));
    if (!section || !canAccessSection(section, manifest, progress)) return;
    if (!progress.completedSubsections.includes(subId)) showToast(`Leçon §${subId} validée ! +${rules.lesson} XP`);
    setProgress((p) => {
      if (p.completedSubsections.includes(subId) || !canAccessSection(section, manifest, p)) return p;
      const next = touchStreak({
        ...p,
        completedSubsections: [...p.completedSubsections, subId],
      });
      return next;
    });
  };

  const handleToggleChecklist = (filePath: string, itemId: string, totalInFile: number) => {
    const checkedInFile = progress.checkedChecklistIds.filter((id) => id.startsWith(`${filePath}#chk-`)).length;
    if (totalInFile > 0 && checkedInFile + 1 >= totalInFile
      && !progress.checkedChecklistIds.includes(itemId) && !progress.completedChecklistFiles.includes(filePath)) {
      showToast(`Checklist complétée ! +${rules.checklist} XP`);
    }
    setProgress((p) => {
      const exists = p.checkedChecklistIds.includes(itemId);
      const nextIds = exists
        ? p.checkedChecklistIds.filter((x) => x !== itemId)
        : [...p.checkedChecklistIds, itemId];

      const checkedInFile = nextIds.filter((x) => x.startsWith(`${filePath}#chk-`)).length;
      const nextFiles = [...p.completedChecklistFiles];
      if (totalInFile > 0 && checkedInFile >= totalInFile && !nextFiles.includes(filePath)) {
        nextFiles.push(filePath);
      }

      return touchStreak({
        ...p,
        checkedChecklistIds: nextIds,
        completedChecklistFiles: nextFiles,
      });
    });
  };

  const handleCompleteQuiz = (moduleId: string, scorePct: number) => {
    const mod = manifest.modules.find((item) => item.id === moduleId);
    if (!mod || !isQuizUnlocked(mod, manifest, progress)) return;
    const earned = computeQuizXp(scorePct, rules);
    const delta = earned - (progress.quizAttempts[moduleId]?.xpEarned ?? 0);
    if (delta > 0) showToast(`Quiz ${moduleId} réussi (${scorePct} %) ! +${delta} XP`);
    setProgress((p) => {
      if (!isQuizUnlocked(mod, manifest, p)) return p;
      const prev = p.quizAttempts[moduleId];
      const bestXp = Math.max(prev?.xpEarned ?? 0, earned);
      return touchStreak({
        ...p,
        quizAttempts: {
          ...p.quizAttempts,
          [moduleId]: {
            bestScorePct: Math.max(prev?.bestScorePct ?? 0, scorePct),
            xpEarned: bestXp,
            perfect: Boolean(prev?.perfect || scorePct === 100),
            attempts: (prev?.attempts ?? 0) + 1,
          },
        },
      });
    });
  };

  const handleCompleteExercise = (ex: ExerciseNode, usedHintPenalty: boolean, submission: string) => {
    if (!canAccessExercise(ex, manifest, progress)) return;
    const xp = computeExerciseXp(ex.xp, usedHintPenalty);
    const delta = xp - (progress.exerciseProgress[ex.id]?.xpEarned ?? 0);
    if (delta > 0) showToast(`Défi ${ex.id} validé ! +${delta} XP`);
    setProgress((p) => {
      if (!canAccessExercise(ex, manifest, p)) return p;
      const prev = p.exerciseProgress[ex.id];
      const bestXp = Math.max(prev?.xpEarned ?? 0, xp);
      return touchStreak({
        ...p,
        exerciseProgress: {
          ...p.exerciseProgress,
          [ex.id]: {
            completed: true,
            usedHintPenalty: prev?.completed ? prev.usedHintPenalty && usedHintPenalty : usedHintPenalty,
            xpEarned: bestXp,
            ...(ex.language === 'csharp' || ex.language === 'javascript' || ex.language === 'blazor' || ex.language === 'ssis' || ex.language === 'immobilier' || ex.language === 'bourse-etf' || ex.language === 'software-architect' || ex.language === 'schopenhauer' || ex.language === 'repartie' || ex.language === 'rhetorique-60j' || ex.language === 'ayez-le-dernier-mot' || ex.language === 'critical-thinking' || ex.language === 'francais-100j' || ex.language === 'anglais-methode-choc' ? { lastCode: submission } : { lastSql: submission }),
          },
        },
      });
    });
  };

  const handleUseHint = (id: string) => setProgress((state) => {
    const seen = state.hintedExerciseIds ?? [];
    return seen.includes(id) ? state : { ...state, hintedExerciseIds: [...seen, id] };
  });

  const allowModuleNavigation = (moduleId: string) => {
    const mod = manifest.modules.find((item) => item.id === moduleId);
    if (!mod) return false;
    if (canAccessModule(mod, manifest, progress)) return true;
    const prerequisites = mod.prerequisites.join(' et ');
    const instructions = !usesSql
      ? `Terminez les leçons et les ateliers requis de ${prerequisites}, puis réussissez le quiz (75 %).`
      : `Réussissez le quiz de ${prerequisites} (75 %).`;
    showToast(`${mod.id} est verrouillé. ${instructions} Vous pouvez aussi activer le Mode Libre.`, true);
    return false;
  };

  const showSectionLock = (section: SectionNode) => {
    showToast(`Étape verrouillée : terminez ${section.requiredModuleId} ou activez le Mode Libre.`, true);
  };

  const selectLesson = (moduleId: string, sectionId: string, subsectionId: string | null) => {
    const section = manifest.modules.find((mod) => mod.id === moduleId)?.sections.find((item) => item.id === sectionId);
    if (!section || !allowModuleNavigation(moduleId)) return;
    if (!canAccessSection(section, manifest, progress)) {
      showSectionLock(section);
      return;
    }
    setAnnexesOpen(false);
    setLessonLoc({ moduleId, sectionId, subsectionId, tab: 'lesson' });
    setScreen('lesson');
  };

  const openExercise = (id: string, solution = false) => {
    const exercise = manifest.exercises.find((item) => item.id === id);
    if (!exercise || !allowModuleNavigation(exercise.moduleId)) return;
    if (!canAccessExercise(exercise, manifest, progress)) {
      const section = manifest.modules.find((mod) => mod.id === exercise.moduleId)?.sections
        .find((item) => item.id === exercise.sectionId);
      if (section) showSectionLock(section);
      return;
    }
    setAnnexesOpen(false);
    setActiveExerciseId(id);
    setShowExerciseSolution(solution);
    setScreen('challenge');
  };

  const openQuiz = (mod: CourseManifest['modules'][number], section = mod.sections[0]) => {
    if (!isQuizUnlocked(mod, manifest, progress)) return;
    setLessonLoc({ moduleId: mod.id, sectionId: section.id, subsectionId: section.subsections[0]?.id ?? null, tab: 'quiz' });
    setScreen('lesson');
  };

  const continueCsharp = (exercise: ExerciseNode) => {
    const mod = manifest.modules.find((item) => item.id === exercise.moduleId);
    if (!mod || !canAccessExercise(exercise, manifest, progress)) return;
    const index = mod.sections.findIndex((section) => section.id === exercise.sectionId);
    const section = mod.sections[index];
    if (!section) return;
    const lesson = section.subsections[0];
    if (!progress.completedSubsections.includes(lesson.id)) {
      selectLesson(mod.id, section.id, lesson.id);
      return;
    }
    const pending = getRequiredExercises(mod, manifest)
      .find((item) => item.sectionId === section.id && !progress.exerciseProgress[item.id]?.completed);
    const next = mod.sections[index + 1];
    if (pending) openExercise(pending.id);
    else if (next) selectLesson(mod.id, next.id, next.subsections[0].id);
    else if (isQuizUnlocked(mod, manifest, progress)) openQuiz(mod, section);
    else selectLesson(mod.id, section.id, lesson.id);
  };

  const referenceModuleId = (id: string) => {
    if (courseId === 'csharp') {
      const parts = id.split('/');
      const dir = parts[0] === '08 - Ressources et laboratoires' ? parts[2] : parts[0];
      return manifest.modules.find((mod) => mod.dir === dir)?.id;
    }
    if (courseId === 'blazor') return manifest.modules.find((mod) => id.startsWith(mod.dir + '/'))?.id;
    if (!usesSql || !manifest.references?.some((reference) => reference.id === id)) return undefined;
    return manifest.modules.find((mod) => mod.readmePath === id)?.id ??
      manifest.exercises.find((exercise) => 'sourcePath' in exercise && exercise.sourcePath === id)?.moduleId;
  };
  const annexPrerequisites = new Map(manifest.annexes.map((annex) => [annex.id, annex.requiredModuleId]));
  const isAnnexLocked = (id: string) => {
    const requiredModuleId = annexPrerequisites.get(id);
    return !accessibleModules.has(referenceModuleId(id) ?? firstModule.id) ||
      !isPrerequisiteMastered(requiredModuleId, manifest, progress);
  };
  const resolveCurrentWiki: typeof resolveWiki = (wiki, sourcePath) => {
    const target = resolveWiki(wiki, sourcePath);
    return target?.kind === 'download' && target.annexId && isAnnexLocked(target.annexId)
      ? { kind: 'annex', annexId: target.annexId } : target;
  };
  const selectAnnex = (id: string) => {
    const moduleId = referenceModuleId(id);
    if (moduleId && !allowModuleNavigation(moduleId)) return;
    if (isAnnexLocked(id)) {
      showToast(`Ressource verrouillée : maîtrisez ${annexPrerequisites.get(id)} ou activez le Mode Libre.`, true);
      return;
    }
    setAnnexId(id);
    setAnnexesOpen(true);
  };

  const openWikiTarget = (target: WikiTarget) => {
    if (target.kind === 'download') return;
    if (target.kind === 'annex') {
      selectAnnex(target.annexId);
    } else if (target.kind === 'exercise') {
      openExercise(target.exerciseId, target.solution);
    } else {
      selectLesson(target.moduleId, target.sectionId, target.subsectionId);
    }
  };

  const saveLearningNote = (exercise: ExerciseNode, note: string) => {
    const text = note.trim();
    if (!text || !canAccessExercise(exercise, manifest, progress) || !progress.exerciseProgress[exercise.id]?.completed) return;
    const entry = { note: text, updatedAt: new Date().toISOString(), title: exercise.title, moduleId: exercise.moduleId };
    setProgress((state) => ({ ...state, learningNotes: { ...state.learningNotes, [exercise.id]: entry } }));
    showToast('Note enregistrée dans le Carnet d’apprentissage.');
  };

  const switchCourse = (id: string) => {
    onOpenCourse(id);
    setScreen('tree');
  };

  const handleJumpSectionRef = (ref: string) => {
    const clean = ref.replace(/^§/, '').trim();
    const parts = clean.split('.');
    const modNum = Number(parts[0]);
    const mod = manifest.modules.find((m) => m.num === modNum);
    if (!mod) return;
    const secId = parts.length >= 2 ? `${parts[0]}.${parts[1]}` : mod.sections[0]?.id;
    const sec = mod.sections.find((s) => s.id === secId) || mod.sections[0];
    const subId =
      parts.length >= 3
        ? sec.subsections.find((sb) => sb.id === `${parts[0]}.${parts[1]}.${parts[2]}`)?.id || null
        : sec.subsections[0]?.id || null;

    selectLesson(mod.id, sec.id, subId);
  };

  const toastRegion = <div role="status" className="toast-region">
    {toast && <div className="progress-toast reveal">
      {toast.locked ? <Lock size={19} aria-hidden="true" /> : <CheckCircle2 size={19} aria-hidden="true" />} {toast.message}
    </div>}
  </div>;

  return (
    <WikiNavigation.Provider value={{ resolve: resolveCurrentWiki, open: openWikiTarget }}>
      <div className="app-shell">
        <a className="skip-link" href="#main-content">Aller au contenu du cours</a>
        <Topbar
          activeScreen={screen}
          onNavigate={setScreen}
          courseId={courseId}
          courses={activeCourses}
          onOpenCourse={switchCourse}
          focusCourseSelect={restoreCourseFocus}
          usesSql={usesSql}
          totalXp={totalXp}
          maxXp={manifest.maxTheoreticalXp}
          rank={rank}
          streakDays={progress.streakDays}
          badges={badges}
          sqlConnected={sqlStatus.connected}
          sqlPort={sqlStatus.port}
          onOpenAnnexes={() => setAnnexesOpen(true)}
          onOpenBadges={() => setBadgesOpen(true)}
        />

        <main id="main-content" tabIndex={-1}>
          {screen === 'tree' && (
            <SkillTreeView
              manifest={manifest}
              progress={progress}
              badges={badges}
              onChangeMode={handleChangeMode}
              onChangeRole={handleChangeRole}
              onOpenLesson={(moduleId, sectionId, subsectionId) => selectLesson(moduleId, sectionId, subsectionId ?? null)}
              onOpenQuiz={(moduleId) => {
                const mod = manifest.modules.find((m) => m.id === moduleId);
                if (mod) openQuiz(mod);
              }}
              onOpenChallenge={openExercise}
            />
          )}

          {screen === 'lesson' && (
            <LessonQuizView
              manifest={manifest}
              quizBank={quizBank}
              progress={progress}
              moduleId={lessonLoc.moduleId}
              sectionId={lessonLoc.sectionId}
              subsectionId={lessonLoc.subsectionId}
              tab={lessonLoc.tab}
              onChangeTab={(tab) => {
                const mod = manifest.modules.find((m) => m.id === lessonLoc.moduleId);
                if (tab === 'lesson' || (mod && isQuizUnlocked(mod, manifest, progress))) {
                  setLessonLoc({ ...lessonLoc, tab });
                }
              }}
              onSelectLocation={selectLesson}
              onCompleteSubsection={handleCompleteSubsection}
              onToggleChecklist={handleToggleChecklist}
              onCompleteQuiz={handleCompleteQuiz}
              onOpenChallenge={openExercise}
              onJumpSectionRef={handleJumpSectionRef}
            />
          )}

          {screen === 'challenge' && (
            <ChallengeWorkspaceView
              manifest={manifest}
              progress={progress}
              exerciseId={activeExerciseId}
              sqlConnected={sqlStatus.connected}
              sqlPort={sqlStatus.port}
              sqlTablesReady={sqlStatus.tablesReady}
              adventureWorksReady={sqlStatus.adventureWorksReady}
              sqlExerciseFilter={sqlExerciseFilter}
              onChangeSqlExerciseFilter={setSqlExerciseFilter}
              csharpExerciseFilter={csharpExerciseFilter}
              onChangeCsharpExerciseFilter={setCsharpExerciseFilter}
              javascriptExerciseFilter={javascriptExerciseFilter}
              onChangeJavascriptExerciseFilter={setJavascriptExerciseFilter}
              onContinueCsharp={((courseId === 'blazor' || courseId === 'ssis') && manifest.exercises.find(({ id }) => id === activeExerciseId)?.moduleId === 'M6') || ((courseId === 'immobilier' || courseId === 'bourse-etf' || courseId === 'software-architect' || courseId === 'schopenhauer' || courseId === 'repartie' || courseId === 'rhetorique-60j' || courseId === 'ayez-le-dernier-mot' || courseId === 'critical-thinking' || courseId === 'francais-100j' || courseId === 'anglais-methode-choc') && manifest.exercises.find(({ id }) => id === activeExerciseId)?.moduleId === 'M5') ? undefined : continueCsharp}
              onSqlReset={() => setSqlStatus((status) => ({ ...status, tablesReady: true }))}
              onSelectExercise={openExercise}
              showExerciseSolution={showExerciseSolution && activeExerciseId === requestedExerciseId}
              onSaveLearningNote={saveLearningNote}
              onShowExerciseSolution={setShowExerciseSolution}
              onToggleChecklist={handleToggleChecklist}
              onCompleteExercise={handleCompleteExercise}
              onUseHint={handleUseHint}
              onJumpSectionRef={handleJumpSectionRef}
            />
          )}

          {screen === 'hub' && (
            <MultiCourseHubView
              courses={siblingCourses}
              onOpenCourse={switchCourse}
            />
          )}
        </main>

        <AnnexesDrawer
          open={annexesOpen}
          manifest={manifest}
          progress={progress}
          activeTab={isAnnexLocked(annexId) ? (usesSql ? 'D' : manifest.annexes[0].id) : annexId}
          feedback={annexesOpen ? toastRegion : undefined}
          onSelectTab={selectAnnex}
          isAnnexLocked={courseId === 'csharp' || courseId === 'blazor' ? isAnnexLocked : undefined}
          onToggleChecklist={handleToggleChecklist}
          onOpenTree={() => { setAnnexesOpen(false); setScreen('tree'); }}
          onClose={() => setAnnexesOpen(false)}
          onJumpSectionRef={handleJumpSectionRef}
        />

        <BadgesModal
          open={badgesOpen}
          courseId={courseId}
          badges={badges}
          progress={progress}
          onImportProgress={setProgress}
          onResetProgress={() => setProgress(createInitialProgress())}
          onClose={() => setBadgesOpen(false)}
        />

        {!annexesOpen && toastRegion}
      </div>
    </WikiNavigation.Provider>
  );
}
export default App;
