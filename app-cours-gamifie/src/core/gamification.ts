import type {
  BadgeDef,
  CourseId,
  CourseManifest,
  ExerciseNode,
  ModuleNode,
  NodeState,
  RankDef,
  SectionNode,
  UserProgressState,
  XpRules,
} from './types';
import { exerciseRole, isBonusSqlExercise, isVaultExercise } from './types';

export const STORAGE_KEY = 'tsql_elearning_progress_v1';
export const SQL_COURSE_ID = 'formation-ms-sql-server-tsql';
const SQL_XP: XpRules = { lesson: 15, checklist: 20, quiz: 100, perfectQuiz: 125 };

export function xpRules(manifest: CourseManifest): XpRules {
  return manifest.xp ?? SQL_XP;
}

function courseStorageKey(courseId: CourseId): string {
  return `elearning_progress_v1:${courseId}`;
}

export const RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti des Données', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Bâtisseur de Schémas', minXp: 500, moduleTag: 'M2' },
  { level: 3, name: 'Explorateur SELECT', minXp: 1400, moduleTag: 'M3' },
  { level: 4, name: 'Maître des Jointures & Fenêtres', minXp: 2600, moduleTag: 'M4' },
  { level: 5, name: 'Programmeur T-SQL', minXp: 4200, moduleTag: 'M5' },
  { level: 6, name: 'Gardien ACID', minXp: 6000, moduleTag: 'M6' },
  { level: 7, name: 'Optimiseur de Plans', minXp: 7500, moduleTag: 'M7' },
  { level: 8, name: 'Architecte SQL Server', minXp: 9500, moduleTag: 'M8' },
];

export const CSHARP_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti C#', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Développeur Console', minXp: 450, moduleTag: 'M1' },
  { level: 3, name: 'Développeur LINQ', minXp: 1200, moduleTag: 'M2' },
  { level: 4, name: 'Concepteur Objet', minXp: 2300, moduleTag: 'M3' },
  { level: 5, name: 'Développeur .NET', minXp: 3800, moduleTag: 'M4' },
  { level: 6, name: 'Intégrateur .NET', minXp: 5500, moduleTag: 'M5' },
  { level: 7, name: 'Ingénieur Logiciel C#', minXp: 7800, moduleTag: 'M6' },
  { level: 8, name: 'Architecte .NET', minXp: 10800, moduleTag: 'M7' },
];

export const JAVASCRIPT_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti JavaScript', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Développeur JavaScript junior', minXp: 600, moduleTag: 'M1' },
  { level: 3, name: 'Développeur front-end', minXp: 1800, moduleTag: 'M2' },
  { level: 4, name: 'Intégrateur d’API', minXp: 3400, moduleTag: 'M3' },
  { level: 5, name: 'Développeur JavaScript confirmé', minXp: 5300, moduleTag: 'M4' },
  { level: 6, name: 'Développeur Node.js', minXp: 7500, moduleTag: 'M5' },
  { level: 7, name: 'Ingénieur full-stack JavaScript', minXp: 9600, moduleTag: 'M6' },
  { level: 8, name: 'Architecte JavaScript', minXp: 12000, moduleTag: 'M6' },
];

const BLAZOR_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Blazor', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Intégrateur Razor', minXp: 500, moduleTag: 'M1' },
  { level: 3, name: 'Développeur de composants', minXp: 1400, moduleTag: 'M2' },
  { level: 4, name: 'Intégrateur de données .NET', minXp: 2400, moduleTag: 'M3' },
  { level: 5, name: 'Développeur Blazor métier', minXp: 3700, moduleTag: 'M4' },
  { level: 6, name: 'Ingénieur Blazor', minXp: 5000, moduleTag: 'M5' },
  { level: 7, name: 'Responsable des livraisons Blazor', minXp: 6200, moduleTag: 'M6' },
  { level: 8, name: 'Architecte Blazor', minXp: 7200, moduleTag: 'M6' },
];

export const SSIS_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti ETL', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Concepteur de flux', minXp: 450, moduleTag: 'M1' },
  { level: 3, name: 'Spécialiste Qualité Données', minXp: 1200, moduleTag: 'M2' },
  { level: 4, name: 'Orchestrateur SSIS', minXp: 2100, moduleTag: 'M3' },
  { level: 5, name: 'Ingénieur Fiabilité ETL', minXp: 3200, moduleTag: 'M4' },
  { level: 6, name: 'Bâtisseur Data Warehouse', minXp: 4300, moduleTag: 'M5' },
  { level: 7, name: 'Responsable Pipelines BI', minXp: 5200, moduleTag: 'M6' },
  { level: 8, name: 'Architecte SSIS', minXp: 6000, moduleTag: 'M6' },
];

export const IMMOBILIER_RANKS: RankDef[] = [
  { level: 1, name: "Curieux de l'Immobilier", minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Primo-Accédant Averti', minXp: 350, moduleTag: 'M1' },
  { level: 3, name: 'Protecteur Familial', minXp: 800, moduleTag: 'M2' },
  { level: 4, name: 'Bâtisseur de Transmission', minXp: 1300, moduleTag: 'M2' },
  { level: 5, name: 'Investisseur Locatif', minXp: 1850, moduleTag: 'M3' },
  { level: 6, name: 'Optimiseur Fiscal', minXp: 2350, moduleTag: 'M3' },
  { level: 7, name: 'Investisseur Plaisir Maîtrisé', minXp: 2800, moduleTag: 'M4' },
  { level: 8, name: 'Stratège Patrimonial', minXp: 3300, moduleTag: 'M5' },
];

export const BOURSE_ETF_RANKS: RankDef[] = [
  { level: 1, name: 'Épargnant Curieux', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Initié Bourse & ETF', minXp: 350, moduleTag: 'M1' },
  { level: 3, name: 'Sélecteur Indiciel', minXp: 800, moduleTag: 'M2' },
  { level: 4, name: 'Architecte d’Allocation', minXp: 1300, moduleTag: 'M2' },
  { level: 5, name: 'Praticien DCA & PEA', minXp: 1850, moduleTag: 'M3' },
  { level: 6, name: 'Optimiseur Fiscal ETF', minXp: 2350, moduleTag: 'M3' },
  { level: 7, name: 'Investisseur Discipliné', minXp: 2800, moduleTag: 'M4' },
  { level: 8, name: 'Investisseur ETF Autonome', minXp: 3300, moduleTag: 'M5' },
];

export const SOFTWARE_ARCHITECT_RANKS: RankDef[] = [
  { level: 1, name: 'Développeur Explorateur', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Analyste Exigences', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Application Architect', minXp: 750, moduleTag: 'M2' },
  { level: 4, name: 'Stratège de Carrière', minXp: 1250, moduleTag: 'M2' },
  { level: 5, name: 'Solution Architect', minXp: 1800, moduleTag: 'M3' },
  { level: 6, name: 'Concepteur MSAC', minXp: 2350, moduleTag: 'M3' },
  { level: 7, name: 'Architecte Prêt Entretien', minXp: 2850, moduleTag: 'M4' },
  { level: 8, name: 'Principal Software Architect', minXp: 3300, moduleTag: 'M5' },
];

export const SCHOPENHAUER_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Dialecticien', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Observateur des Arguments', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Analyste des Thèses', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Détecteur de Stratagèmes', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Praticien des Parades', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Orateur Lucide', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Duelliste Éristique', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Maître de la Dialectique', minXp: 3200, moduleTag: 'M5' },
];

export const REPARTIE_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Répartie', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Observateur des Échanges', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Artisan de la Réplique', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Maître du Rebond', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Praticien Prudent', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Orateur Réactif', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Stratège du Timing', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Grand Maître de la Répartie', minXp: 3200, moduleTag: 'M5' },
];

export const RHETORIQUE_60J_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Communicant', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Observateur Attentif', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Artisan de la Connexion', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Leader Convaincant', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Praticien de l’Influence', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Bâtisseur de Confiance', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Orateur Interculturel', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Maître de la Rhétorique', minXp: 3200, moduleTag: 'M5' },
];

export const AYEZ_LE_DERNIER_MOT_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Orateur', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Observateur du Débat', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Bâtisseur d’Arguments', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Orateur Assuré', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Artisan de la Thèse', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Praticien de la Réplique', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Maître du Débat', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Stratège de l’Éloquence', minXp: 3200, moduleTag: 'M5' },
];

export const CRITICAL_THINKING_RANKS: RankDef[] = [
  { level: 1, name: 'Esprit Curieux', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Observateur Lucide', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Détecteur de Biais', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Analyste des Sources', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Questionneur Méthodique', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Praticien du Dialogue', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Guide du Questionnement', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Maître Socratique', minXp: 3200, moduleTag: 'M5' },
];

export const FRANCAIS_100J_RANKS: RankDef[] = [
  { level: 1, name: 'Apprenti Lecteur', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Gardien des Accords', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Artisan des Temps', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Traqueur de Pièges', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Maître des Participes', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Puriste de la Syntaxe', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Correcteur Éditorial', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Plume Zéro Faute', minXp: 3200, moduleTag: 'M5' },
];

export const ANGLAIS_CHOC_RANKS: RankDef[] = [
  { level: 1, name: 'Débutant Curieux', minXp: 0, moduleTag: 'M1' },
  { level: 2, name: 'Explorateur Phonétique', minXp: 300, moduleTag: 'M1' },
  { level: 3, name: 'Interlocuteur du Quotidien', minXp: 700, moduleTag: 'M2' },
  { level: 4, name: 'Bâtisseur de Phrases', minXp: 1100, moduleTag: 'M2' },
  { level: 5, name: 'Voyageur Autonome', minXp: 1600, moduleTag: 'M3' },
  { level: 6, name: 'Conteur Bilingue', minXp: 2100, moduleTag: 'M3' },
  { level: 7, name: 'Communicant Fluide', minXp: 2700, moduleTag: 'M4' },
  { level: 8, name: 'Bilingue Méthode Choc', minXp: 3200, moduleTag: 'M5' },
];

export function createInitialProgress(): UserProgressState {
  return {
    version: 1,
    mode: 'guided',
    roleFilter: 'all',
    completedSubsections: [],
    checkedChecklistIds: [],
    completedChecklistFiles: [],
    quizAttempts: {},
    exerciseProgress: {},
    learningNotes: {},
    streakDays: 0,
    lastActivityDate: null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function parseProgress(raw: string, courseId: CourseId, source: 'storage' | 'import' = 'import'): UserProgressState {
  const saved: unknown = JSON.parse(raw);
  if (!isRecord(saved) || saved.version !== 1) {
    throw new Error('Version de progression incompatible.');
  }
  const savedCourse = saved.courseId ?? (source === 'storage' ? courseId : SQL_COURSE_ID);
  if (savedCourse !== courseId) {
    throw new Error('Cette sauvegarde appartient à un autre parcours.');
  }
  const { courseId: _course, ...fields } = saved;
  const data = { ...createInitialProgress(), ...fields };
  const invalid = () => new Error('Le fichier de progression contient des données invalides.');
  if (!['guided', 'free_roam'].includes(data.mode) || !['all', 'dev', 'analyst', 'dba'].includes(data.roleFilter) ||
    !isCount(data.streakDays) || (data.lastActivityDate !== null &&
      (typeof data.lastActivityDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.lastActivityDate)))) {
    throw invalid();
  }
  for (const field of ['completedSubsections', 'checkedChecklistIds', 'completedChecklistFiles'] as const) {
    const list = data[field];
    if (!Array.isArray(list) || !list.every((item) => typeof item === 'string')) throw invalid();
    data[field] = [...new Set(list)];
  }
  const hintedExercises: unknown = fields.hintedExerciseIds;
  if (hintedExercises !== undefined && (!Array.isArray(hintedExercises) ||
    !hintedExercises.every((item) => typeof item === 'string'))) throw invalid();
  if (!isRecord(data.quizAttempts) || !Object.values(data.quizAttempts).every((item) =>
    isRecord(item) && isCount(item.bestScorePct) && item.bestScorePct <= 100 && isCount(item.xpEarned) &&
    typeof item.perfect === 'boolean' && isCount(item.attempts))) throw invalid();
  if (!isRecord(data.exerciseProgress) || !Object.values(data.exerciseProgress).every((item) =>
    isRecord(item) && typeof item.completed === 'boolean' && typeof item.usedHintPenalty === 'boolean' &&
    isCount(item.xpEarned) && (item.lastSql === undefined || typeof item.lastSql === 'string') &&
    (item.lastCode === undefined || typeof item.lastCode === 'string'))) throw invalid();
  if (!isRecord(data.learningNotes) || !Object.values(data.learningNotes).every((item) =>
    isRecord(item) && typeof item.note === 'string' && typeof item.title === 'string' &&
    typeof item.moduleId === 'string' && typeof item.updatedAt === 'string' &&
    Number.isFinite(Date.parse(item.updatedAt)))) throw invalid();
  return data;
}

export function loadProgress(courseId: CourseId = SQL_COURSE_ID): UserProgressState {
  try {
    const raw = localStorage.getItem(courseStorageKey(courseId)) ??
      (courseId === SQL_COURSE_ID ? localStorage.getItem(STORAGE_KEY) : null);
    if (!raw) return createInitialProgress();
    return parseProgress(raw, courseId, 'storage');
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: UserProgressState, courseId: CourseId = SQL_COURSE_ID): void {
  try {
    localStorage.setItem(courseStorageKey(courseId), JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function touchStreak(state: UserProgressState, todayIso?: string): UserProgressState {
  const today = todayIso || new Date().toISOString().slice(0, 10);
  if (state.lastActivityDate === today) return state;

  if (!state.lastActivityDate) {
    return { ...state, streakDays: 1, lastActivityDate: today };
  }

  const prev = new Date(`${state.lastActivityDate}T00:00:00Z`);
  const curr = new Date(`${today}T00:00:00Z`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86_400_000);

  // Weekend freeze: Fri -> Mon (3 days) preserves streak
  const currDow = curr.getUTCDay();
  const preserved = diffDays === 1 || (currDow === 1 && diffDays > 0 && diffDays <= 3);

  return {
    ...state,
    streakDays: preserved ? state.streakDays + 1 : 1,
    lastActivityDate: today,
  };
}

export function computeQuizXp(scorePct: number, rules: XpRules = SQL_XP): number {
  if (scorePct < 75) return 0;
  return scorePct === 100 ? rules.perfectQuiz : rules.quiz;
}

export function computeExerciseXp(baseXp: number, usedHintPenalty: boolean): number {
  return usedHintPenalty ? Math.round(baseXp * 0.8) : baseXp;
}

export function getRequiredExercises(mod: ModuleNode, manifest: CourseManifest) {
  const exercises = manifest.exercises.filter((exercise) => exercise.moduleId === mod.id);
  const essentials = exercises.filter((exercise) => exerciseRole(exercise) === 'core');
  return manifest.courseId !== SQL_COURSE_ID && essentials.length === 0
    ? exercises.filter((exercise) => exerciseRole(exercise) === 'milestone')
    : essentials;
}

export function getRequiredSections(mod: ModuleNode, manifest: CourseManifest) {
  if (manifest.courseId !== 'csharp' || mod.id !== 'M5') return mod.sections;
  const sectionIds = new Set(getRequiredExercises(mod, manifest).map((exercise) => exercise.sectionId));
  return mod.sections.filter((section) => sectionIds.has(section.id));
}

export function isPrerequisiteMastered(requiredModuleId: string | undefined, manifest: CourseManifest, progress: UserProgressState): boolean {
  if (progress.mode === 'free_roam' || !requiredModuleId) return true;
  const prerequisite = manifest.modules.find((mod) => mod.id === requiredModuleId);
  return !!prerequisite && getModuleState(prerequisite, manifest, progress) === 'mastered';
}

export function getModuleCompletionStats(
  mod: ModuleNode,
  manifest: CourseManifest,
  progress: UserProgressState
) {
  const requiredSections = getRequiredSections(mod, manifest);
  const allSubIds = requiredSections.flatMap((s) => s.subsections.map((sub) => sub.id));
  const doneSubs = allSubIds.filter((id) => progress.completedSubsections.includes(id)).length;

  const modExercises = getRequiredExercises(mod, manifest);
  const doneExercises = modExercises.filter((e) => progress.exerciseProgress[e.id]?.completed).length;

  const quiz = progress.quizAttempts[mod.id];
  const quizPassed = (quiz?.bestScorePct ?? 0) >= 75;
  const prerequisites = new Set([...requiredSections, ...modExercises].map((item) => item.requiredModuleId));
  const sectionPrerequisitesMet = [...prerequisites].every((id) => isPrerequisiteMastered(id, manifest, progress));

  const totalItems = allSubIds.length + modExercises.length + 1; // +1 for module quiz
  const doneItems = doneSubs + doneExercises + (quizPassed ? 1 : 0);
  const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  let isMastered = false;
  if (mod.id === 'M8') {
    // M8 mastered when 3 high-priority sections (8.2, 8.4, 8.6) read + quiz >= 75%
    const highSections = mod.sections.filter((s) => s.m8Priority === 'HAUTE');
    const highSubs = highSections.flatMap((s) => s.subsections.map((sub) => sub.id));
    const highDone = highSubs.every((id) => progress.completedSubsections.includes(id));
    isMastered = highDone && quizPassed;
  } else {
    isMastered = sectionPrerequisitesMet && doneSubs === allSubIds.length && doneExercises === modExercises.length && quizPassed;
  }

  return {
    totalSubsections: allSubIds.length,
    doneSubsections: doneSubs,
    totalExercises: modExercises.length,
    doneExercises,
    requiredExerciseLabel: modExercises.some((exercise) => exerciseRole(exercise) === 'milestone') ? 'jalons' : 'essentiels',
    quizPassed,
    quizBestScore: quiz?.bestScorePct ?? 0,
    sectionPrerequisitesMet,
    pct,
    isMastered,
  };
}

export function getModuleState(
  mod: ModuleNode,
  manifest: CourseManifest,
  progress: UserProgressState
): NodeState {
  const stats = getModuleCompletionStats(mod, manifest, progress);
  const usesModuleMastery = manifest.courseId !== SQL_COURSE_ID;
  if (stats.isMastered && (!usesModuleMastery || progress.mode === 'free_roam')) return 'mastered';

  const hasActivity = stats.doneSubsections > 0 || stats.doneExercises > 0 || stats.quizBestScore > 0;
  if (progress.mode === 'free_roam') {
    return hasActivity ? 'in_progress' : 'unlocked';
  }

  const prereqsMet = mod.prerequisites.every((reqId) => {
    const reqMod = manifest.modules.find((m) => m.id === reqId);
    if (!reqMod) return true;
    if (usesModuleMastery) return getModuleState(reqMod, manifest, progress) === 'mastered';
    const reqStats = getModuleCompletionStats(reqMod, manifest, progress);
    // Unlock next module when prereq module is mastered OR its quiz is passed (>=75%)
    return reqStats.isMastered || reqStats.quizPassed;
  });

  if (!prereqsMet) return 'locked';
  if (stats.isMastered) return 'mastered';
  return hasActivity ? 'in_progress' : 'unlocked';
}

export function computeTotalXp(manifest: CourseManifest, progress: UserProgressState): number {
  const rules = xpRules(manifest);
  const subXp = progress.completedSubsections.length * rules.lesson;
  const chkXp = progress.completedChecklistFiles.length * rules.checklist;
  const quizXp = Object.values(progress.quizAttempts).reduce((acc, q) => acc + q.xpEarned, 0);
  const exXp = Object.values(progress.exerciseProgress).reduce((acc, e) => acc + e.xpEarned, 0);
  const masteryXp = manifest.modules.reduce((acc, mod) => {
    const st = getModuleCompletionStats(mod, manifest, progress);
    return acc + (st.isMastered ? mod.masteryBonusXp : 0);
  }, 0);

  return Math.min(manifest.maxTheoreticalXp, subXp + chkXp + quizXp + exXp + masteryXp);
}

export function canAccessModule(mod: ModuleNode, manifest: CourseManifest, progress: UserProgressState): boolean {
  return progress.mode === 'free_roam' || getModuleState(mod, manifest, progress) !== 'locked';
}

export function canAccessSection(section: SectionNode, manifest: CourseManifest, progress: UserProgressState): boolean {
  if (progress.mode === 'free_roam') return true;
  const mod = manifest.modules.find((item) => item.id === section.moduleId);
  return !!mod && canAccessModule(mod, manifest, progress) && isPrerequisiteMastered(section.requiredModuleId, manifest, progress);
}

export function canAccessExercise(exercise: ExerciseNode, manifest: CourseManifest, progress: UserProgressState): boolean {
  if (progress.mode === 'free_roam') return true;
  const section = manifest.modules.find((mod) => mod.id === exercise.moduleId)?.sections
    .find((item) => item.id === exercise.sectionId);
  return !!section && canAccessSection(section, manifest, progress) &&
    (section.requiredModuleId === exercise.requiredModuleId || isPrerequisiteMastered(exercise.requiredModuleId, manifest, progress));
}

export function isQuizUnlocked(mod: ModuleNode, manifest: CourseManifest, progress: UserProgressState): boolean {
  if (!canAccessModule(mod, manifest, progress)) return false;
  if (progress.mode === 'free_roam') return true;
  if (manifest.courseId === SQL_COURSE_ID && (progress.quizAttempts[mod.id]?.attempts ?? 0) > 0) return true;
  const stats = getModuleCompletionStats(mod, manifest, progress);
  return stats.sectionPrerequisitesMet && stats.doneSubsections === stats.totalSubsections && stats.doneExercises === stats.totalExercises;
}

export function getCurrentRank(xp: number, courseId: CourseId = SQL_COURSE_ID): { current: RankDef; next: RankDef | null; pctToNext: number } {
  const ranks = courseId === 'anglais-methode-choc' ? ANGLAIS_CHOC_RANKS : courseId === 'francais-100j' ? FRANCAIS_100J_RANKS : courseId === 'critical-thinking' ? CRITICAL_THINKING_RANKS : courseId === 'rhetorique-60j' ? RHETORIQUE_60J_RANKS : courseId === 'repartie' ? REPARTIE_RANKS : courseId === 'ayez-le-dernier-mot' ? AYEZ_LE_DERNIER_MOT_RANKS : courseId === 'schopenhauer' ? SCHOPENHAUER_RANKS : courseId === 'software-architect' ? SOFTWARE_ARCHITECT_RANKS : courseId === 'bourse-etf' ? BOURSE_ETF_RANKS : courseId === 'immobilier' ? IMMOBILIER_RANKS : courseId === 'ssis' ? SSIS_RANKS : courseId === 'blazor' ? BLAZOR_RANKS : courseId === 'javascript' ? JAVASCRIPT_RANKS : courseId === 'csharp' ? CSHARP_RANKS : RANKS;
  let current = ranks[0];
  for (const r of ranks) {
    if (xp >= r.minXp) current = r;
  }
  const next = ranks.find((r) => r.level === current.level + 1) ?? null;
  if (!next) return { current, next: null, pctToNext: 100 };
  const span = next.minXp - current.minXp;
  const pctToNext = span > 0 ? Math.min(100, Math.round(((xp - current.minXp) / span) * 100)) : 100;
  return { current, next, pctToNext };
}

function completionPercent(done: number, total: number) {
  if (total <= 0) return 0;
  return done === total ? 100 : Math.min(99, Math.round((done / total) * 100));
}

export function computeGlobalProgress(manifest: CourseManifest, progress: UserProgressState) {
  const allSubs = manifest.modules.flatMap((m) => m.sections.flatMap((s) => s.subsections.map((sub) => sub.id)));
  const optionalModules = new Set(manifest.modules.filter((mod) => mod.optional).map((mod) => mod.id));
  const coreModules = manifest.modules.filter((mod) => !mod.optional);
  const coreSubs = coreModules.flatMap((m) =>
    m.id === 'M8'
      ? m.sections.filter((s) => s.m8Priority === 'HAUTE').flatMap((s) => s.subsections.map((sub) => sub.id))
      : m.sections.flatMap((s) => s.subsections.map((sub) => sub.id))
  );
  const baseExercises = manifest.exercises.filter((e) => !isBonusSqlExercise(e));
  const vaultExercises = manifest.exercises.filter(isVaultExercise);
  const allEx = baseExercises.map((e) => e.id);
  const m8CoreIds = new Set(coreModules.find((mod) => mod.id === 'M8')?.sections
    .filter((section) => section.m8Priority === 'HAUTE').flatMap((section) => section.exerciseIds));
  const coreEx = manifest.courseId !== SQL_COURSE_ID
    ? coreModules.flatMap((mod) => getRequiredExercises(mod, manifest).map((exercise) => exercise.id))
    : baseExercises.filter((e) => exerciseRole(e) === 'core' && !optionalModules.has(e.moduleId) &&
      (e.moduleId !== 'M8' || m8CoreIds.has(e.id)))
    .map((e) => e.id);

  const doneAllSubs = allSubs.filter((id) => progress.completedSubsections.includes(id)).length;
  const doneCoreSubs = coreSubs.filter((id) => progress.completedSubsections.includes(id)).length;
  const doneAllEx = allEx.filter((id) => progress.exerciseProgress[id]?.completed).length;
  const doneCoreEx = coreEx.filter((id) => progress.exerciseProgress[id]?.completed).length;
  const quizPassed = (mod: ModuleNode) => (progress.quizAttempts[mod.id]?.bestScorePct ?? 0) >= 75;
  const doneQuizzes = manifest.modules.filter(quizPassed).length;

  const fullTotal = allSubs.length + allEx.length + manifest.modules.length;
  const fullDone = doneAllSubs + doneAllEx + doneQuizzes;

  const coreTotal = coreSubs.length + coreEx.length + coreModules.length;
  const coreDone = doneCoreSubs + doneCoreEx + coreModules.filter(quizPassed).length;

  return {
    corePct: completionPercent(coreDone, coreTotal),
    fullPct: completionPercent(fullDone, fullTotal),
    doneSubsections: doneAllSubs,
    totalSubsections: allSubs.length,
    doneExercises: doneAllEx,
    totalExercises: allEx.length,
    doneQuizzes,
    totalQuizzes: manifest.modules.length,
    doneVaultExercises: vaultExercises.filter((e) => progress.exerciseProgress[e.id]?.completed).length,
    totalVaultExercises: vaultExercises.length,
    vaultXp: vaultExercises.reduce((xp, e) => xp + (progress.exerciseProgress[e.id]?.xpEarned ?? 0), 0),
  };
}

export function evaluateBadges(manifest: CourseManifest, progress: UserProgressState): BadgeDef[] {
  const modMastered = (id: string) => {
    const m = manifest.modules.find((x) => x.id === id);
    return m ? getModuleCompletionStats(m, manifest, progress).isMastered : false;
  };

  const exDone = (id: string) => Boolean(progress.exerciseProgress[id]?.completed);

  if (manifest.courseId === 'francais-100j') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({ id: `b-fr100-${mod.id}`, name: mod.shortTitle, category: 'module', description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id) })),
      { id: 'b-fr100-first', name: 'Premier sans-faute', category: 'transversal', description: 'Valider un atelier de français.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-fr100-project', name: 'Relecture éditoriale', category: 'transversal', description: 'Valider un projet de relecture M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-fr100-journal', name: 'Réflexes ancrés', category: 'transversal', description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'anglais-methode-choc') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({ id: `b-ang-${mod.id}`, name: mod.shortTitle, category: 'module', description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id) })),
      { id: 'b-ang-first', name: 'First Steps', category: 'transversal', description: 'Valider un atelier d’anglais.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-ang-project', name: 'Dialogue réussi', category: 'transversal', description: 'Valider une mise en situation M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-ang-journal', name: 'Carnet bilingue', category: 'transversal', description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'repartie') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-rep-${mod.id}`, name: mod.shortTitle, category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-rep-first', name: 'Première réplique', category: 'transversal', description: 'Valider un atelier de répartie.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-rep-project', name: 'Simulation réussie', category: 'transversal', description: 'Valider une simulation M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-rep-journal', name: 'Répartie réfléchie', category: 'transversal', description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'rhetorique-60j') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-rhet-${mod.id}`, name: mod.shortTitle, category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-rhet-first', name: 'Première prise de parole', category: 'transversal', description: 'Valider un atelier de rhétorique.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-rhet-project', name: 'Simulation réussie', category: 'transversal', description: 'Valider une simulation M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-rhet-journal', name: 'Rhétorique réfléchie', category: 'transversal', description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'critical-thinking') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({ id: `b-crit-${mod.id}`, name: mod.shortTitle, category: 'module', description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id) })),
      { id: 'b-crit-first', name: 'Première analyse', category: 'transversal', description: 'Valider un atelier de pensée critique.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-crit-project', name: 'Projet socratique', category: 'transversal', description: 'Valider un projet M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-crit-journal', name: 'Esprit réflexif', category: 'transversal', description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'ayez-le-dernier-mot') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-eloq-${mod.id}`, name: mod.shortTitle, category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-eloq-first', name: 'Premier argument', category: 'transversal',
        description: 'Valider un atelier d’éloquence.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-eloq-project', name: 'Débat mené', category: 'transversal',
        description: 'Valider une simulation M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-eloq-journal', name: 'Orateur réflexif', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'schopenhauer') {
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-schop-${mod.id}`, name: mod.shortTitle, category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-schop-first', name: 'Première parade', category: 'transversal',
        description: 'Valider un atelier de dialectique.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-schop-project', name: 'Duel maîtrisé', category: 'transversal',
        description: 'Valider un duel M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-schop-journal', name: 'Dialecticien réflexif', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'software-architect') {
    const names = ['Capability Model', 'Carrière & Auto-Évaluation', 'Boîte à Outils MSAC',
      'Entretiens d’Architecture', 'Capstones Software Architect'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-arch-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-arch-first', name: 'Premier atelier d’architecture', category: 'transversal',
        description: 'Valider un atelier Software Architect.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-arch-project', name: 'Capstone livré', category: 'transversal',
        description: 'Valider un capstone M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-arch-journal', name: 'Architecte réflexif', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'bourse-etf') {
    const names = ['Fondations Bourse & ETF', 'Stratège Indiciel', 'Maîtrise Courtier & Fiscalité',
      'Discipline Anti-Panique', 'Portefeuille Autonome'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-etf-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-etf-first', name: 'Première simulation ETF', category: 'transversal',
        description: 'Valider un atelier Bourse & ETF.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-etf-project', name: 'Portefeuille livré', category: 'transversal',
        description: 'Valider une étude de cas M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-etf-journal', name: 'Investisseur réflexif', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'immobilier') {
    const names = ['Socle Sécurité & Retraite', 'Bouclier Familial', 'Maîtrise Locative & Fiscale',
      'Plaisir & Passion Maîtrisés', 'Stratège Patrimonial'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-immo-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-immo-first', name: 'Première analyse terrain', category: 'transversal',
        description: 'Valider un atelier immobilier.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-immo-project', name: 'Dossier patrimonial livré', category: 'transversal',
        description: 'Valider une étude de cas M5.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-immo-journal', name: 'Investisseur réflexif', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'ssis') {
    const names = ['Premiers packages ETL', 'Qualité des données', 'Orchestration SSIS',
      'Exploitation & SSISDB', 'Architecte Data Warehouse', 'Portfolio SSIS'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-ssis-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-ssis-first', name: 'Premier atelier SSIS', category: 'transversal',
        description: 'Valider un atelier SSIS.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-ssis-project', name: 'Pipeline livré', category: 'transversal',
        description: 'Valider un projet guidé SSIS.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-ssis-journal', name: 'Pratique réflexive', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'blazor') {
    const names = ['Premières interfaces Razor', 'Composants interactifs', 'Données connectées',
      'Applications métier', 'Blazor en production', 'Portfolio Blazor'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-blazor-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-blazor-first', name: 'Premier atelier Blazor', category: 'transversal',
        description: 'Valider un TP Blazor.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) !== 'milestone' && exDone(ex.id)) },
      { id: 'b-blazor-project', name: 'Application livrée', category: 'transversal',
        description: 'Valider un projet Blazor.', unlocked: manifest.exercises.some((ex) => exerciseRole(ex) === 'milestone' && exDone(ex.id)) },
      { id: 'b-blazor-journal', name: 'Pratique réflexive', category: 'transversal',
        description: 'Consigner trois retours dans le Carnet.', unlocked: Object.keys(progress.learningNotes).length >= 3 },
    ];
  }

  if (manifest.courseId === 'javascript') {
    const names = ['Fondations JavaScript', 'Atelier DOM', 'Maîtrise des API', 'Conception JavaScript', 'Node.js en production', 'Portfolio JavaScript'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-js-${mod.id}`, name: names[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-js-first', name: 'Premier script', category: 'transversal',
        description: 'Valider un TP JavaScript.', unlocked: manifest.exercises.some((ex) => ex.language === 'javascript' && !ex.project && exDone(ex.id)) },
      { id: 'b-js-perfect', name: 'Sans-faute JavaScript', category: 'transversal',
        description: 'Obtenir 100 % à un quiz JavaScript.', unlocked: Object.values(progress.quizAttempts).some((quiz) => quiz.perfect) },
      { id: 'b-js-checklists', name: 'Recette méthodique', category: 'transversal',
        description: 'Compléter dix checklists.', unlocked: progress.completedChecklistFiles.length >= 10 },
      { id: 'b-js-project', name: 'Projet livré', category: 'transversal',
        description: 'Valider un projet JavaScript.', unlocked: manifest.exercises.some((ex) => ex.language === 'javascript' && ex.project && exDone(ex.id)) },
    ];
  }

  if (manifest.courseId === 'csharp') {
    const moduleBadgeNames = ['Premiers programmes', 'Collections et LINQ', 'Conception objet',
      'Applications .NET', 'Mise en pratique', 'Bâtisseur Helpdesk', 'Livraison Helpdesk'];
    return [
      ...manifest.modules.map((mod): BadgeDef => ({
        id: `b-cs-${mod.id}`, name: moduleBadgeNames[mod.num - 1], category: 'module',
        description: `Maîtriser le module ${mod.shortTitle}.`, unlocked: modMastered(mod.id),
      })),
      { id: 'b-cs-first', name: 'Premier défi C#', category: 'transversal',
        description: 'Valider un défi du parcours.', unlocked: manifest.exercises.some((ex) => exDone(ex.id)) },
      { id: 'b-cs-perfect', name: 'Sans-faute C#', category: 'transversal',
        description: 'Obtenir 100 % à un quiz C#.', unlocked: Object.values(progress.quizAttempts).some((quiz) => quiz.perfect) },
      { id: 'b-cs-autonomy', name: 'Développeur autonome', category: 'transversal',
        description: 'Valider dix défis sans indice pénalisant.', unlocked: manifest.exercises.filter((ex) =>
          exDone(ex.id) && !progress.exerciseProgress[ex.id].usedHintPenalty).length >= 10 },
      { id: 'b-cs-helpdesk', name: 'Fil rouge terminé', category: 'transversal',
        description: 'Valider les 19 étapes du projet Helpdesk.', unlocked: manifest.exercises
          .filter((ex) => ex.moduleId === 'M6').every((ex) => exDone(ex.id)) },
    ];
  }

  const m8 = manifest.modules.find((m) => m.id === 'M8');
  const m8PrioritiesDone = new Set<string>();
  if (m8) {
    for (const s of m8.sections) {
      if (s.m8Priority && s.subsections.every((sub) => progress.completedSubsections.includes(sub.id))) {
        m8PrioritiesDone.add(s.m8Priority);
      }
    }
  }

  const boutiqueExecutableIds = manifest.exercises
    .filter((e) => (e.language === undefined || e.language === 'sql') && !isBonusSqlExercise(e) &&
      (e.exerciseClass === 'B' || e.exerciseClass === 'C'))
    .map((e) => e.id);

  return [
    { id: 'b-m1', name: 'Fondations Solides', category: 'module', description: 'Maîtriser le module M1 (Modèle relationnel & SQL Server).', unlocked: modMastered('M1') },
    { id: 'b-m2', name: 'Architecte DDL/DML', category: 'module', description: 'Maîtriser le module M2 (Tables, contraintes, DML).', unlocked: modMastered('M2') },
    { id: 'b-m3', name: 'Virtuose SELECT', category: 'module', description: 'Maîtriser le module M3 (SELECT, agrégations, ordre logique).', unlocked: modMastered('M3') },
    { id: 'b-m4', name: 'Tacticien du Fenêtrage', category: 'module', description: 'Maîtriser le module M4 (Jointures, CTE, Window Functions).', unlocked: modMastered('M4') },
    { id: 'b-m5', name: 'Forgeron T-SQL', category: 'module', description: 'Maîtriser le module M5 (Procédures, UDF, Triggers, TRY/CATCH).', unlocked: modMastered('M5') },
    { id: 'b-m6', name: 'Bouclier Transactionnel', category: 'module', description: 'Maîtriser le module M6 (ACID, verrous, isolation).', unlocked: modMastered('M6') },
    { id: 'b-m7', name: 'Chasseur de Table Scan', category: 'module', description: 'Maîtriser le module M7 (Index, plans, SARGability, Backup).', unlocked: modMastered('M7') },
    { id: 'b-m8', name: 'Pionnier Écosystème', category: 'module', description: 'Valider les 3 priorités hautes de M8 + quiz M8 >= 75 %.', unlocked: modMastered('M8') },
    {
      id: 'b-t1',
      name: 'Maître Base SQL',
      category: 'transversal',
      description: 'Réussir 100 % des défis exécutables SELECT & DDL/DML sur la base SQL d’entraînement.',
      unlocked: boutiqueExecutableIds.length > 0 && boutiqueExecutableIds.every(exDone),
    },
    {
      id: 'b-t2',
      name: 'Maître SARGable',
      category: 'transversal',
      description: 'Réussir le défi 7.3 (SARGability) et le quiz M7.',
      unlocked: exDone('7.3') && (progress.quizAttempts['M7']?.bestScorePct ?? 0) >= 75,
    },
    {
      id: 'b-t3',
      name: 'Architecte ACID',
      category: 'transversal',
      description: 'Valider les défis conceptuels 6.5 (ACID), 6.6 (Isolation) et 6.7 (Deadlock).',
      unlocked: exDone('6.5') && exDone('6.6') && exDone('6.7'),
    },
    {
      id: 'b-t4',
      name: 'Sans-Faute SELECT',
      category: 'transversal',
      description: 'Obtenir 100 % au quiz du module M3 (ordre logique inclus).',
      unlocked: Boolean(progress.quizAttempts['M3']?.perfect),
    },
    {
      id: 'b-t5',
      name: 'Spécialiste Récursif',
      category: 'transversal',
      description: 'Résoudre le défi 4.8 (CTE récursive hiérarchique) sans indice pénalisant.',
      unlocked: exDone('4.8') && !progress.exerciseProgress['4.8']?.usedHintPenalty,
    },
    {
      id: 'b-t6',
      name: 'Explorateur M8',
      category: 'transversal',
      description: 'Compléter au moins 1 section dans chacun des 4 niveaux de priorité de M8.',
      unlocked: m8PrioritiesDone.size === 4,
    },
  ];
}
