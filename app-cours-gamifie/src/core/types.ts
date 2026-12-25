export type CourseId = 'formation-ms-sql-server-tsql' | 'csharp' | 'javascript' | 'blazor' | 'ssis' | 'immobilier' | 'bourse-etf' | 'software-architect' | 'schopenhauer' | 'ayez-le-dernier-mot' | 'repartie' | 'rhetorique-60j' | 'critical-thinking' | 'francais-100j' | 'anglais-methode-choc';

export interface XpRules {
  lesson: number;
  checklist: number;
  quiz: number;
  perfectQuiz: number;
}

export type RoleFilter = 'all' | 'dev' | 'analyst' | 'dba';
export type ProgressionMode = 'guided' | 'free_roam';
export type NodeState = 'locked' | 'unlocked' | 'in_progress' | 'mastered';
export type ExerciseClass = 'A' | 'B' | 'C' | 'D';
export type M8Priority = 'HAUTE' | 'MOYENNE' | 'CONCEPTUELLE' | 'SPÉCIALISÉE';

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface SubsectionNode {
  id: string;
  sectionId: string;
  moduleId: string;
  title: string;
  filePath: string;
  xp: number;
  contentMd: string;
  checklists: ChecklistItem[];
}

export interface SectionNode {
  id: string;
  moduleId: string;
  requiredModuleId?: string;
  title: string;
  filePath: string;
  overviewMd: string;
  checklists: ChecklistItem[];
  roles: Exclude<RoleFilter, 'all'>[];
  m8Priority: M8Priority | null;
  subsections: SubsectionNode[];
  exerciseIds: string[];
}

export interface ModuleNode {
  id: string;
  num: number;
  dir: string;
  shortTitle: string;
  fullTitle: string;
  level: string;
  tier: number;
  masteryBonusXp: number;
  prerequisites: string[];
  estimatedHours: string;
  readmePath: string;
  optional?: boolean;
  sections: SectionNode[];
}

interface ExerciseBase {
  id: string;
  moduleId: string;
  sectionId: string;
  requiredModuleId?: string;
  title: string;
  stars: 1 | 2 | 3;
  xp: number;
  promptMd: string;
  solutionMd: string;
  sectionRefs: string[];
  hints: [string, string, string];
  pedagogicalRole?: 'core' | 'practice' | 'milestone';
}

export interface SqlExerciseNode extends ExerciseBase {
  language?: 'sql';
  source?: 'vault-lbd' | 'fil-rouge';
  targetDatabase?: 'AdventureWorks2025' | 'LBD_GestionCommerciale';
  exerciseClass: ExerciseClass;
  ordered: boolean;
  sortKeysByResult?: number[][];
  manualReview?: boolean;
  readOnly?: boolean;
  starterSql: string;
  sourcePath?: string;
  solutionSql: string;
  explanationMd: string;
  nativeHint: string | null;
}

export interface CsharpExerciseNode extends ExerciseBase {
  language: 'csharp';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  sourcePath: string;
}

export interface BlazorExerciseNode extends Omit<CsharpExerciseNode, 'language' | 'hints'> {
  language: 'blazor';
  hints: string[];
  solutionPath: string;
  checklists: ChecklistItem[];
  solutionChecklists: ChecklistItem[];
  project?: boolean;
}

export interface JavascriptExerciseNode extends Omit<ExerciseBase, 'hints'> {
  language: 'javascript';
  sourcePath: string;
  solutionPath?: string;
  checklists: ChecklistItem[];
  solutionChecklists: ChecklistItem[];
  starterCode: string;
  solutionCodes: string[];
  filesAnnexId?: string;
  project?: boolean;
}

export interface SsisExerciseNode extends ExerciseBase {
  language: 'ssis';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface ImmobilierExerciseNode extends ExerciseBase {
  language: 'immobilier';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface BourseEtfExerciseNode extends ExerciseBase {
  language: 'bourse-etf';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface SoftwareArchitectExerciseNode extends ExerciseBase {
  language: 'software-architect';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface SchopenhauerExerciseNode extends ExerciseBase {
  language: 'schopenhauer';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface RepartieExerciseNode extends ExerciseBase {
  language: 'repartie';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface Rhetorique60jExerciseNode extends ExerciseBase {
  language: 'rhetorique-60j';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface AyezLeDernierMotExerciseNode extends ExerciseBase {
  language: 'ayez-le-dernier-mot';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface CriticalThinkingExerciseNode extends ExerciseBase {
  language: 'critical-thinking';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface Francais100jExerciseNode extends ExerciseBase {
  language: 'francais-100j';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export interface AnglaisMethodeChocExerciseNode extends ExerciseBase {
  language: 'anglais-methode-choc';
  starterCode: string;
  solutionIsRecipe?: boolean;
  solutionCodes: string[];
  explanationMd: string;
  sourcePath: string;
  project?: boolean;
}

export type ExerciseNode = SqlExerciseNode | CsharpExerciseNode | JavascriptExerciseNode | BlazorExerciseNode | SsisExerciseNode | ImmobilierExerciseNode | BourseEtfExerciseNode | SoftwareArchitectExerciseNode | SchopenhauerExerciseNode | AyezLeDernierMotExerciseNode | RepartieExerciseNode | Rhetorique60jExerciseNode | CriticalThinkingExerciseNode | Francais100jExerciseNode | AnglaisMethodeChocExerciseNode;

export function exerciseRole(exercise: ExerciseNode): NonNullable<ExerciseBase['pedagogicalRole']> {
  if (exercise.pedagogicalRole) return exercise.pedagogicalRole;
  if (isVaultExercise(exercise)) return 'practice';
  if (isProjectExercise(exercise) ||
    ('project' in exercise && exercise.project) ||
    (exercise.language === 'csharp' && !exercise.id.startsWith('CS-AT-'))) return 'milestone';
  return 'core';
}

export function isVaultExercise(exercise: ExerciseNode | undefined): exercise is SqlExerciseNode & { source: 'vault-lbd' } {
  return Boolean(exercise && 'source' in exercise && exercise.source === 'vault-lbd');
}

export function isProjectExercise(exercise: ExerciseNode | undefined): exercise is SqlExerciseNode & { source: 'fil-rouge' } {
  return Boolean(exercise && 'source' in exercise && exercise.source === 'fil-rouge');
}

export function isBonusSqlExercise(exercise: ExerciseNode | undefined): exercise is SqlExerciseNode & { source: NonNullable<SqlExerciseNode['source']> } {
  return isVaultExercise(exercise) || isProjectExercise(exercise);
}

export function sqlBonusLabel(exercise: SqlExerciseNode): string {
  if (exercise.source === 'vault-lbd') return 'Vault LBD';
  return exercise.id === 'fil-rouge-final' ? 'Projet final' : 'Projet fil rouge';
}

export interface AnnexNode {
  id: string;
  title: string;
  filePath: string;
  contentMd: string;
  checklists?: ChecklistItem[];
  files?: { filePath: string; text: string }[];
  requiredModuleId?: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  sectionRef: string | null;
}

export interface CourseManifest {
  courseId: CourseId;
  provider?: string;
  xp?: XpRules;
  title: string;
  targetVersion: string;
  coreDurationLabel: string;
  fullDurationLabel: string;
  maxTheoreticalXp: number;
  counts: {
    modules: number;
    directories: number;
    sections: number;
    subsections: number;
    exercises: number;
    checklistFiles: number;
    annexes: number;
    glossaryEntries: number;
  };
  modules: ModuleNode[];
  exercises: ExerciseNode[];
  annexes: AnnexNode[];
  references?: AnnexNode[];
  glossary: GlossaryEntry[];
  dockerNoteMd: string;
}

export interface SiblingCourse {
  id: string;
  name: string;
  dir: string;
  family: 'A' | 'B' | 'C';
  adapter: string;
  provider: string;
  active: boolean;
  markdownFiles: number;
}

export interface McqQuestion {
  id: string;
  type: 'mcq';
  prompt: string;
  explanation: string;
  sectionRef: string;
  options: { id: string; label: string; correct: boolean }[];
}

export interface LogicalOrderQuestion {
  id: string;
  type: 'logical_order';
  prompt: string;
  explanation: string;
  sectionRef: string;
  items: { id: string; label: string }[];
  expectedOrder: string[];
}

export interface MatchingQuestion {
  id: string;
  type: 'matching';
  prompt: string;
  explanation: string;
  sectionRef: string;
  pairs: { leftId: string; left: string; rightId: string; right: string }[];
}

export interface AntiPatternQuestion {
  id: string;
  type: 'sargability_antipattern';
  prompt: string;
  explanation: string;
  sectionRef: string;
  snippetSql: string;
  verdict: 'antipattern' | 'good';
  correctedSql: string;
}

export interface CsharpAntiPatternQuestion {
  id: string;
  type: 'csharp_antipattern' | 'blazor_antipattern';
  prompt: string;
  explanation: string;
  sectionRef: string;
  snippetCode: string;
  verdict: 'antipattern' | 'good';
  correctedCode: string;
}

export type QuizQuestion =
  | McqQuestion
  | LogicalOrderQuestion
  | MatchingQuestion
  | AntiPatternQuestion
  | CsharpAntiPatternQuestion;

export interface QuizAttempt {
  bestScorePct: number;
  xpEarned: number;
  perfect: boolean;
  attempts: number;
}

export interface ExerciseProgress {
  completed: boolean;
  usedHintPenalty: boolean;
  xpEarned: number;
  lastSql?: string;
  lastCode?: string;
}

export interface UserProgressState {
  version: 1;
  mode: ProgressionMode;
  roleFilter: RoleFilter;
  completedSubsections: string[];
  checkedChecklistIds: string[];
  completedChecklistFiles: string[];
  quizAttempts: Record<string, QuizAttempt>;
  exerciseProgress: Record<string, ExerciseProgress>;
  learningNotes: Record<string, { note: string; updatedAt: string; title: string; moduleId: string }>;
  hintedExerciseIds?: string[];
  streakDays: number;
  lastActivityDate: string | null;
}

export interface RankDef {
  level: number;
  name: string;
  minXp: number;
  moduleTag: string;
}

export interface BadgeDef {
  id: string;
  name: string;
  category: 'module' | 'transversal';
  description: string;
  unlocked: boolean;
}
