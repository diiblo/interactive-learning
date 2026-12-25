import { describe, expect, it } from 'vitest';
import manifestJson from '../generated/course-manifest.json';
import javascriptManifestJson from '../generated/javascript-manifest.json';
import type { CourseManifest } from './types';
import { exerciseRole, isBonusSqlExercise, isProjectExercise, isVaultExercise } from './types';
import {
  canAccessExercise,
  canAccessModule,
  canAccessSection,
  isQuizUnlocked,
  computeExerciseXp,
  computeGlobalProgress,
  computeQuizXp,
  computeTotalXp,
  createInitialProgress,
  evaluateBadges,
  getCurrentRank,
  getModuleCompletionStats,
  getModuleState,
  getRequiredExercises,
  touchStreak,
} from './gamification';
import { lintTsql } from './tsql-linter';

const manifest = manifestJson as unknown as CourseManifest;
const javascript = javascriptManifestJson as unknown as CourseManifest;

it('conserve le verrouillage par module pour T-SQL', () => {
  const progress = createInitialProgress();
  const verifyModuleAccess = () => {
    for (const mod of manifest.modules) {
      const accessible = canAccessModule(mod, manifest, progress);
      for (const section of mod.sections) expect(canAccessSection(section, manifest, progress), section.id).toBe(accessible);
      for (const ex of manifest.exercises.filter((item) => item.moduleId === mod.id)) {
        expect(canAccessExercise(ex, manifest, progress), ex.id).toBe(accessible);
      }
    }
  };
  verifyModuleAccess();
  progress.quizAttempts.M1 = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
  expect(canAccessModule(manifest.modules[1], manifest, progress)).toBe(true);
  verifyModuleAccess();
});

it('exige les leçons et les douze TP essentiels de chaque module JavaScript avant le quiz guidé', () => {
  const progress = createInitialProgress();
  for (const mod of javascript.modules.slice(0, 5)) {
    expect(canAccessModule(mod, javascript, progress), mod.id).toBe(true);
    const essential = getRequiredExercises(mod, javascript);
    expect(essential, mod.id).toHaveLength(12);
    const practice = javascript.exercises.filter((exercise) => exercise.moduleId === mod.id && exerciseRole(exercise) === 'practice');
    expect(practice, mod.id).toHaveLength(24);
    const complete = ({ id, xp }: typeof essential[number]) => {
      progress.exerciseProgress[id] = { completed: true, xpEarned: xp, usedHintPenalty: false };
    };
    const lessons = mod.sections.flatMap((section) => section.subsections.map(({ id }) => id));
    progress.completedSubsections.push(...lessons);
    practice.forEach(complete);
    expect(isQuizUnlocked(mod, javascript, progress), mod.id).toBe(false);
    for (const { id } of practice) delete progress.exerciseProgress[id];
    essential.forEach(complete);
    const lastLesson = progress.completedSubsections.pop()!;
    expect(isQuizUnlocked(mod, javascript, progress), mod.id).toBe(false);
    progress.completedSubsections.push(lastLesson);
    expect(isQuizUnlocked(mod, javascript, progress), mod.id).toBe(true);
    progress.quizAttempts[mod.id] = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
    expect(getModuleState(mod, javascript, progress), mod.id).toBe('mastered');
    delete progress.exerciseProgress[essential[0].id];
    expect(isQuizUnlocked(mod, javascript, progress), mod.id).toBe(false);
    complete(essential[0]);
  }
});

it('ouvre M6 après M1 et débloque chaque projet à son palier de maîtrise', () => {
  const progress = createInitialProgress();
  const projects = javascript.modules.at(-1)!;
  const exercises = getRequiredExercises(projects, javascript);
  expect(projects.prerequisites).toEqual(['M1']);
  expect(exercises.map(({ id, requiredModuleId }) => [id, requiredModuleId])).toEqual(
    [1, 2, 3, 4, 5].map((number) => [`PROJET-0${number}`, `M${number}`]),
  );
  const markDone = ({ id, xp }: typeof exercises[number]) => {
    progress.exerciseProgress[id] = { completed: true, xpEarned: xp, usedHintPenalty: false };
  };
  const passed = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
  progress.quizAttempts.M1 = passed;
  expect(canAccessModule(projects, javascript, progress)).toBe(false);
  expect(canAccessExercise(exercises[0], javascript, progress)).toBe(false);

  // Un ancien score ou des validations obtenues en mode libre ne court-circuitent aucun palier.
  progress.quizAttempts.M6 = passed;
  progress.completedSubsections.push(...projects.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
  exercises.forEach(markDone);
  for (const [index, mod] of javascript.modules.slice(0, -1).entries()) {
    progress.completedSubsections.push(...mod.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
    getRequiredExercises(mod, javascript).forEach(markDone);
    progress.quizAttempts[mod.id] = passed;
    expect(canAccessModule(projects, javascript, progress)).toBe(true);
    for (const [projectIndex, section] of projects.sections.entries()) {
      expect(section.requiredModuleId).toBe(exercises[projectIndex].requiredModuleId);
      expect(canAccessSection(section, javascript, progress), section.id).toBe(projectIndex <= index);
      expect(canAccessExercise(exercises[projectIndex], javascript, progress), exercises[projectIndex].id).toBe(projectIndex <= index);
    }
    expect(isQuizUnlocked(projects, javascript, progress)).toBe(index === 4);
  }
  for (const exercise of exercises) {
    delete progress.exerciseProgress[exercise.id];
    expect(isQuizUnlocked(projects, javascript, progress), exercise.id).toBe(false);
    markDone(exercise);
  }
  progress.completedSubsections.shift();
  expect(isQuizUnlocked(projects, javascript, progress)).toBe(false);
  expect(isQuizUnlocked(projects, javascript, { ...progress, mode: 'free_roam' })).toBe(true);
});

describe('CourseManifest integrity', () => {
  it('ingests exact verified counts from formation-ms-sql-server-tsql', () => {
    expect(manifest.counts.modules).toBe(8);
    expect(manifest.counts.sections).toBe(51);
    expect(manifest.counts.subsections).toBe(182);
    expect(manifest.exercises.filter((exercise) => !isBonusSqlExercise(exercise))).toHaveLength(84);
    expect(manifest.counts.exercises).toBe(manifest.exercises.length);
    expect(manifest.counts.annexes).toBe(8);
    expect(manifest.counts.glossaryEntries).toBe(109);
  });
});

describe('Gamification engine (pure progression, no shop)', () => {
  it('computes quiz XP with >=75% threshold and 100% perfect bonus', () => {
    expect(computeQuizXp(50)).toBe(0);
    expect(computeQuizXp(75)).toBe(100);
    expect(computeQuizXp(100)).toBe(125);
  });

  it('applies 20% hint penalty only when structural/quasi-solution hint used', () => {
    expect(computeExerciseXp(120, false)).toBe(120);
    expect(computeExerciseXp(120, true)).toBe(96);
  });

  it('unlocks M2 in guided mode once M1 quiz is passed, and unlocks all in free_roam', () => {
    const p = createInitialProgress();
    const m2 = manifest.modules.find((m) => m.id === 'M2')!;
    expect(getModuleState(m2, manifest, p)).toBe('locked');

    const withQuiz = {
      ...p,
      quizAttempts: { M1: { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 } },
    };
    expect(getModuleState(m2, manifest, withQuiz)).toBe('unlocked');

    const free = { ...p, mode: 'free_roam' as const };
    expect(getModuleState(m2, manifest, free)).toBe('unlocked');
  });

  it('unlocks Spécialiste Récursif badge when 4.8 solved without hint penalty', () => {
    const p = createInitialProgress();
    p.exerciseProgress['4.8'] = { completed: true, usedHintPenalty: false, xpEarned: 120 };
    const badges = evaluateBadges(manifest, p);
    expect(badges.find((b) => b.id === 'b-t5')?.unlocked).toBe(true);
    expect(computeTotalXp(manifest, p)).toBe(120);
    expect(getCurrentRank(2600).current.level).toBe(4);
  });

  it('preserves streak across weekend freeze (Fri -> Mon)', () => {
    let p = createInitialProgress();
    p = touchStreak(p, '2026-05-08'); // Friday
    expect(p.streakDays).toBe(1);
    p = touchStreak(p, '2026-05-11'); // Monday
    expect(p.streakDays).toBe(2);
  });
});

describe('T-SQL static linter (TSQL-01..07)', () => {
  it('flags = NULL, UPDATE without WHERE, YEAR() in WHERE, and sp_ prefix', () => {
    expect(lintTsql('SELECT * FROM Commandes WHERE EmployeID = NULL;', '3.4').some((f) => f.code === 'TSQL-01')).toBe(true);
    expect(lintTsql('UPDATE Produits SET PrixUnitaire = 10;').some((f) => f.code === 'TSQL-02')).toBe(true);
    expect(lintTsql('SELECT * FROM Commandes WHERE YEAR(DateCommande) = 2025;', '7.3').some((f) => f.code === 'TSQL-04')).toBe(true);
    expect(lintTsql('CREATE PROCEDURE sp_Test AS SELECT 1;').some((f) => f.code === 'TSQL-05')).toBe(true);
  });

  it('analyse les clauses et sous-requêtes sans confondre texte SQL et code', () => {
    expect(lintTsql("SELECT N'UPDATE dbo.T SET C = NULL' AS Message; -- DELETE FROM T")).toEqual([]);
    expect(lintTsql('UPDATE T SET C = (SELECT C FROM S WHERE S.Id = 1);')).toContainEqual(
      expect.objectContaining({ code: 'TSQL-02' }));
    expect(lintTsql('SELECT C FROM T WHERE (YEAR(D) = 2025) ORDER BY LOWER(C);')).toContainEqual(
      expect.objectContaining({ code: 'TSQL-04' }));
    expect(lintTsql('SELECT C FROM T WHERE C = 1 ORDER BY LOWER(C);')).toEqual([]);
    expect(lintTsql('CREATE OR ALTER PROCEDURE dbo.sp_Test AS SELECT 1;')).toContainEqual(
      expect.objectContaining({ code: 'TSQL-05' }));
    expect(lintTsql('CREATE TABLE dbo.[Order] (Id int); INSERT INTO dbo.[Order] (Id) VALUES (1);')).toEqual([]);
  });

  it('localise les diagnostics sur la ligne de l’instruction concernée', () => {
    const sql = '-- commentaire\r\nSELECT 1;\r\nGO\r\n\r\n  DELETE FROM Produits;';
    expect(lintTsql(sql, undefined, true)).toEqual([
      expect.objectContaining({ code: 'TSQL-02', line: 5, severity: 'error' }),
    ]);
  });
});

it('garde la progression sous 100 % jusqu’à la dernière activité', () => {
  const progress = createInitialProgress();
  progress.completedSubsections = manifest.modules.flatMap((mod) =>
    mod.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
  progress.exerciseProgress = Object.fromEntries(manifest.exercises.filter((exercise) => !isBonusSqlExercise(exercise))
    .map(({ id, xp }) => [id, { completed: true, xpEarned: xp, usedHintPenalty: false }]));
  progress.quizAttempts = Object.fromEntries(manifest.modules.map(({ id }) =>
    [id, { bestScorePct: 100, xpEarned: 125, perfect: true, attempts: 1 }]));
  expect(computeGlobalProgress(manifest, progress).fullPct).toBe(100);
  expect(computeGlobalProgress(manifest, progress)).toMatchObject({
    corePct: 100, totalExercises: 84, doneVaultExercises: 0, totalVaultExercises: 245,
  });
  for (const module of manifest.modules) {
    expect(getModuleCompletionStats(module, manifest, progress).isMastered, module.id).toBe(true);
    expect(getModuleState(module, manifest, progress), module.id).toBe('mastered');
  }
  expect(evaluateBadges(manifest, progress).every(({ unlocked }) => unlocked)).toBe(true);
  progress.completedSubsections.pop();
  expect(computeGlobalProgress(manifest, progress).fullPct).toBe(99);
});

it('attribue les XP Vault et projet tout en conservant le plafond du parcours', () => {
  const progress = createInitialProgress();
  const bonus = manifest.exercises.find(isVaultExercise)!;
  progress.exerciseProgress[bonus.id] = { completed: true, xpEarned: bonus.xp, usedHintPenalty: false };
  expect(computeTotalXp(manifest, progress)).toBe(bonus.xp);
  expect(computeGlobalProgress(manifest, progress)).toMatchObject({
    corePct: 0, fullPct: 0, doneVaultExercises: 1, vaultXp: bonus.xp,
  });
  const project = manifest.exercises.find(isProjectExercise)!;
  progress.exerciseProgress[project.id] = { completed: true, xpEarned: project.xp, usedHintPenalty: false };
  expect(computeTotalXp(manifest, progress)).toBe(bonus.xp + project.xp);
  expect(computeGlobalProgress(manifest, progress)).toMatchObject({
    corePct: 0, fullPct: 0, doneExercises: 0, doneVaultExercises: 1,
  });
  for (const exercise of manifest.exercises) {
    progress.exerciseProgress[exercise.id] = { completed: true, xpEarned: exercise.xp, usedHintPenalty: false };
  }
  expect(computeTotalXp(manifest, progress)).toBe(12090);
});

it('ne prolonge pas une série en revenant à une date antérieure', () => {
  const progress = { ...createInitialProgress(), streakDays: 4, lastActivityDate: '2026-05-12' };
  expect(touchStreak(progress, '2026-05-11').streakDays).toBe(1);
});

it('ouvre le quiz guidé après toutes les lectures et tous les essentiels, indépendamment des compléments et jalons', () => {
  const mod = manifest.modules[1];
  const progress = createInitialProgress();
  const passedQuiz = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };
  const essentials = manifest.exercises.filter((e) => e.moduleId === mod.id && exerciseRole(e) === 'core');
  progress.completedSubsections = mod.sections.flatMap((section) => section.subsections.map(({ id }) => id));
  expect(canAccessModule(mod, manifest, progress)).toBe(false);
  progress.quizAttempts.M1 = passedQuiz;
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
  for (const { id, xp } of essentials) {
    progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: xp };
  }
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(true);
  progress.completedSubsections.pop();
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
  progress.quizAttempts.M2 = { bestScorePct: 0, xpEarned: 0, perfect: false, attempts: 1 };
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(true);
  delete progress.quizAttempts.M1;
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
  expect(isQuizUnlocked(mod, manifest, { ...progress, mode: 'free_roam' })).toBe(true);
});

it('exige toutes les lectures et tous les essentiels de M8 en Mode Guidé', () => {
  const mod = manifest.modules.at(-1)!;
  const progress = createInitialProgress();
  progress.quizAttempts.M4 = { bestScorePct: 75, xpEarned: 100, perfect: false, attempts: 1 };
  progress.completedSubsections = mod.sections.filter((section) => section.m8Priority === 'HAUTE')
    .flatMap((section) => section.subsections.map(({ id }) => id));
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
  progress.completedSubsections = mod.sections.flatMap((section) => section.subsections.map(({ id }) => id));
  for (const ex of manifest.exercises.filter((e) => e.moduleId === mod.id && exerciseRole(e) === 'core' && e.id !== '8.12')) {
    progress.exerciseProgress[ex.id] = { completed: true, usedHintPenalty: false, xpEarned: ex.xp };
  }
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
  progress.exerciseProgress['8.12'] = { completed: true, usedHintPenalty: false, xpEarned: 40 };
  expect(isQuizUnlocked(mod, manifest, progress)).toBe(true);
});
