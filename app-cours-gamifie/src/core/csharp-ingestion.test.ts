import { describe, expect, it } from 'vitest';
import csharpManifestJson from '../generated/csharp-manifest.json';
import csharpQuizBankJson from '../generated/csharp-quiz-bank.json';
import siblingCourses from '../generated/sibling-courses.json';
import { canAccessExercise, canAccessModule, canAccessSection, createInitialProgress, computeGlobalProgress, computeTotalXp, evaluateBadges, getCurrentRank, getModuleCompletionStats, getRequiredExercises, getRequiredSections, isQuizUnlocked } from './gamification';
import type { CourseManifest, QuizQuestion } from './types';
import { createWikiResolver } from './wikilinks';

const manifest = csharpManifestJson as unknown as CourseManifest;
const quizBank = csharpQuizBankJson as Record<string, QuizQuestion[]>;
const passedQuiz = { bestScorePct: 80, xpEarned: 100, perfect: false, attempts: 1 };

describe('Ingestion du coffre C#', () => {
  it('limite les essentiels aux deux premiers ateliers de chaque chapitre et conserve la difficulté croissante', () => {
    for (const mod of manifest.modules.slice(0, 4)) {
      for (const section of mod.sections) {
        const exercises = section.exerciseIds.map((id) => manifest.exercises.find((ex) => ex.id === id)!);
        expect(exercises.map((ex) => ex.pedagogicalRole), section.id)
          .toEqual(['core', 'core', ...exercises.slice(2).map(() => 'practice')]);
        expect(exercises.map((ex) => ex.stars)).toEqual([1, 2, 3, 3].slice(0, exercises.length));
        expect(exercises.slice(2).every((ex) => ex.xp > 0)).toBe(true);
      }
    }
    expect(manifest.exercises.filter((ex) => ex.pedagogicalRole === 'practice')).toHaveLength(57);
    for (const [index, count] of [19, 1].entries()) {
      const mod = manifest.modules[index + 5];
      const exercises = manifest.exercises.filter((ex) => ex.moduleId === mod.id);
      expect(exercises).toHaveLength(count);
      expect(exercises.every((ex) => ex.pedagogicalRole === 'milestone')).toBe(true);
      expect(mod.sections.every((section) => section.exerciseIds.length === 1)).toBe(true);
    }
  });

  it('répartit M5 en quatre projets phares et douze projets bonus', () => {
    const m5 = manifest.modules[4];
    const projects = manifest.exercises.filter((ex) => ex.moduleId === m5.id);
    expect(projects).toHaveLength(16);
    expect(getRequiredSections(m5, manifest).map((s) => [s.id, s.requiredModuleId])).toEqual([
      ['5.1', 'M1'], ['5.5', 'M2'], ['5.8', 'M3'], ['5.12', 'M4'],
    ]);
    const practice = projects.filter((ex) => ex.pedagogicalRole === 'practice');
    expect(practice).toHaveLength(12);
    expect(practice.every((ex) => ex.xp > 0)).toBe(true);
    const planning = practice.find((ex) => ex.sectionId === '5.4')!;
    expect(planning.promptMd).toContain('int.TryParse');
    expect(planning.solutionMd).toContain('compteurs d’Amina');
    expect(planning.promptMd + planning.solutionMd).not.toMatch(/int\[,\]|GetLength|\[\[Chapitre 10/);
  });

  it('déclare sept modules et expose le parcours C# dans le catalogue', () => {
    expect(manifest.modules.map((mod) => mod.id)).toEqual(['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7']);
    expect(manifest.modules.map((mod) => mod.sections.length)).toEqual([9, 5, 7, 11, 16, 19, 1]);
    expect(siblingCourses.find(({ id }) => id === 'csharp')).toMatchObject({
      active: true, family: 'A', adapter: 'DataviewJSLbdAdapter', markdownFiles: 104,
    });
  });

  it('charge les ateliers, les projets, les cases de suivi et les laboratoires', () => {
    const lessons = manifest.modules.flatMap((mod) => mod.sections.flatMap((sec) => sec.subsections));
    expect(lessons).toHaveLength(68);
    expect(lessons.every((lesson) => lesson.checklists.length > 0)).toBe(true);
    expect(lessons.find((lesson) => lesson.sectionId === '5.4')?.checklists).toHaveLength(5);
    expect(lessons.every((lesson) => !lesson.contentMd.startsWith('---'))).toBe(true);
    expect(manifest.exercises).toHaveLength(145);
    expect(new Set(manifest.exercises.map(({ id }) => id)).size).toBe(145);
    expect(manifest.exercises.find(({ id }) => id === 'CS-AT-01.1')).toMatchObject({
      sectionId: '1.1',
      promptMd: expect.stringContaining('Consigne'),
      solutionMd: expect.stringContaining('Console.WriteLine("Bienvenue");'),
    });
    expect(manifest.exercises.find(({ id }) => id === 'CS-FINAL')).toMatchObject({
      promptMd: expect.stringContaining('Recette à compléter'),
      solutionIsRecipe: true, solutionMd: expect.stringContaining('Recette à compléter'),
    });
    const guided = manifest.exercises.filter((ex) => ex.language === 'csharp' && ex.solutionIsRecipe);
    expect(guided).toHaveLength(24);
    for (const exercise of guided) expect(exercise.solutionMd, exercise.id).toMatch(/Proposition de correction/);
    expect(manifest.annexes.some(({ filePath }) => filePath === '00 - Accueil.md')).toBe(true);
    expect(manifest.annexes.some(({ filePath }) => filePath.startsWith('00 - Sommaire/'))).toBe(true);
    expect(manifest.annexes.flatMap((annex) => annex.files ?? []).filter(({ filePath }) => filePath.endsWith('.csproj'))).toHaveLength(34);
    expect(manifest.annexes.find(({ filePath }) => filePath === '01 - Tableau de bord.md')?.contentMd)
      .not.toMatch(/```dataviewjs|dv\.pages/);
  });

  it('relie chaque type de question à une leçon du bon module', () => {
    for (const mod of manifest.modules) {
      expect(quizBank[mod.id].length).toBeGreaterThanOrEqual(4);
      expect(quizBank[mod.id].map(({ type }) => type)).toEqual(expect.arrayContaining([
        'mcq', 'matching', 'logical_order', 'csharp_antipattern',
      ]));
      for (const { sectionRef } of quizBank[mod.id]) {
        expect(mod.sections.some(({ id }) => id === sectionRef)).toBe(true);
      }
    }
  });

  it('résout les wikilinks entre leçons, guides et laboratoires', () => {
    const resolve = createWikiResolver(manifest);
    const lesson = manifest.modules[0].sections[0].subsections[0];
    expect(resolve(lesson.title, '00 - Accueil.md')).toEqual({
      kind: 'lesson', moduleId: 'M1', sectionId: '1.1', subsectionId: '1.1.1',
    });
    expect(resolve('00 - Sommaire général', lesson.filePath)?.kind).toBe('annex');
    const lab = manifest.annexes.find((annex) => annex.title.startsWith('Laboratoire 01'));
    expect(lab).toBeDefined();
    expect(resolve(lab!.filePath, lesson.filePath)).toEqual({ kind: 'annex', annexId: lab!.id });
  });

  it('attribue les XP et les badges C# sans compter les projets facultatifs dans le parcours cœur', () => {
    const progress = createInitialProgress();
    const optional = manifest.modules.find((mod) => mod.optional)!;
    const lesson = optional.sections[0].subsections[0];
    const exercise = manifest.exercises.find((ex) => ex.sectionId === lesson.sectionId)!;
    progress.completedSubsections.push(lesson.id);
    progress.exerciseProgress[exercise.id] = { completed: true, xpEarned: exercise.xp, usedHintPenalty: false };
    progress.quizAttempts[optional.id] = { bestScorePct: 100, xpEarned: 120, perfect: true, attempts: 1 };
    expect(computeGlobalProgress(manifest, progress).corePct).toBe(0);
    expect(computeGlobalProgress(manifest, progress).fullPct).toBeGreaterThan(0);
    expect(computeTotalXp(manifest, progress)).toBe(20 + exercise.xp + 120);
    expect(evaluateBadges(manifest, progress).filter((badge) => badge.unlocked).map(({ id }) => id))
      .toEqual(['b-cs-first', 'b-cs-perfect']);
    expect(getCurrentRank(manifest.maxTheoreticalXp, 'csharp').current.name).toBe('Architecte .NET');
  });
});

it('exige les lectures et la pratique C# en guidé, y compris après un quiz tenté en libre', () => {
  const progress = createInitialProgress();
  for (const mod of manifest.modules) {
    expect(canAccessModule(mod, manifest, progress), mod.id).toBe(true);
    const sections = getRequiredSections(mod, manifest);
    progress.completedSubsections.push(...sections.flatMap((section) => section.subsections.map(({ id }) => id)));
    const required = manifest.exercises.filter((ex) => ex.moduleId === mod.id && ex.pedagogicalRole !== 'practice');
    expect(isQuizUnlocked(mod, manifest, progress), mod.id).toBe(false);
    progress.quizAttempts[mod.id] = passedQuiz;
    expect(isQuizUnlocked(mod, manifest, progress), mod.id).toBe(false);
    expect(isQuizUnlocked(mod, manifest, { ...progress, mode: 'free_roam' })).toBe(true);
    for (const { id, xp } of required.slice(0, -1)) {
      progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: xp };
    }
    expect(isQuizUnlocked(mod, manifest, progress), mod.id).toBe(false);
    const last = required.at(-1)!;
    progress.exerciseProgress[last.id] = { completed: true, usedHintPenalty: false, xpEarned: last.xp };
    expect(isQuizUnlocked(mod, manifest, progress), mod.id).toBe(true);
    expect(getModuleCompletionStats(mod, manifest, progress).isMastered).toBe(true);
  }
  // Un module terminé en libre reste soumis à ses prérequis après le retour en guidé.
  delete progress.quizAttempts.M1;
  expect(isQuizUnlocked(manifest.modules[6], manifest, progress)).toBe(false);
  expect(isQuizUnlocked(manifest.modules[6], manifest, { ...progress, mode: 'free_roam' })).toBe(true);
});

it('débloque chaque palier de M5 et M6 à la maîtrise du module de référence', () => {
  const progress = createInitialProgress();
  const free = { ...progress, mode: 'free_roam' } as const;
  const [m5, m6] = manifest.modules.slice(4, 6);
  for (const [mod, ends] of [[m5, [4, 7, 10, 16]], [m6, [5, 10, 14, 19]]] as const) {
    expect(mod.prerequisites).toEqual(['M1']);
    expect(mod.sections.map((s) => s.requiredModuleId)).toEqual(
      mod.sections.map((_, i) => `M${ends.findIndex((end) => i < end) + 1}`),
    );
    for (const section of mod.sections) {
      expect(canAccessSection(section, manifest, free)).toBe(true);
      expect(canAccessExercise(manifest.exercises.find((ex) => ex.id === section.exerciseIds[0])!, manifest, free)).toBe(true);
    }
  }
  for (const foundationalModule of manifest.modules.slice(0, 4)) {
    progress.quizAttempts[foundationalModule.id] = passedQuiz;
    for (const mod of [m5, m6]) {
      for (const section of mod.sections) {
        const accessible = Number(section.requiredModuleId?.slice(1)) < foundationalModule.num;
        const exercise = manifest.exercises.find((ex) => ex.id === section.exerciseIds[0])!;
        expect(canAccessSection(section, manifest, progress), section.id).toBe(accessible);
        expect(canAccessExercise(exercise, manifest, progress), exercise.id).toBe(accessible);
      }
    }
    progress.completedSubsections.push(...foundationalModule.sections.flatMap((s) => s.subsections.map((sub) => sub.id)));
    for (const { id, xp } of getRequiredExercises(foundationalModule, manifest)) {
      progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: xp };
    }
  }
  expect([m5, m6].every((mod) => mod.sections.every((s) => canAccessSection(s, manifest, progress)))).toBe(true);
});

it('garde le quiz et la maîtrise de M5 et M6 derrière M4 avec une progression importée du Mode Libre', () => {
  const progress = createInitialProgress();
  const [m5, m6] = manifest.modules.slice(4, 6);
  for (const mod of manifest.modules.slice(0, 6)) {
    progress.quizAttempts[mod.id] = passedQuiz;
    progress.completedSubsections.push(...getRequiredSections(mod, manifest).flatMap((s) => s.subsections.map((sub) => sub.id)));
    for (const { id, xp } of getRequiredExercises(mod, manifest)) {
      progress.exerciseProgress[id] = { completed: true, usedHintPenalty: false, xpEarned: xp };
    }
  }
  const m4Quiz = progress.quizAttempts.M4;
  delete progress.quizAttempts.M4;
  for (const mod of [m5, m6]) {
    expect(isQuizUnlocked(mod, manifest, progress)).toBe(false);
    expect(getModuleCompletionStats(mod, manifest, progress).isMastered).toBe(false);
  }
  progress.quizAttempts.M4 = m4Quiz;
  for (const mod of [m5, m6]) {
    expect(isQuizUnlocked(mod, manifest, progress)).toBe(true);
    expect(getModuleCompletionStats(mod, manifest, progress).isMastered).toBe(true);
    const missingLessonId = getRequiredSections(mod, manifest)[0].subsections[0].id;
    const incomplete = { ...progress, completedSubsections: progress.completedSubsections.filter((id) => id !== missingLessonId) };
    expect(isQuizUnlocked(mod, manifest, incomplete)).toBe(false);
  }
});
