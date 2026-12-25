import { expect, it } from 'vitest';
import content from '../generated/blazor-manifest.json';
import { canAccessExercise, canAccessModule, canAccessSection, createInitialProgress, evaluateBadges,
  getCurrentRank, getModuleState, getRequiredExercises, isQuizUnlocked } from './gamification';
import type { CourseManifest } from './types';
import { createWikiResolver } from './wikilinks';

const manifest = content as unknown as CourseManifest;

it('ouvre les cinq projets selon leurs notions réelles et exige leur pratique pour maîtriser M6', () => {
  const progress = createInitialProgress();
  const projects = manifest.modules[5];
  const milestones = getRequiredExercises(projects, manifest);
  const gates = ['M2', 'M3', 'M4', 'M5', 'M5'];
  const resolve = createWikiResolver(manifest);
  expect(projects.prerequisites).toEqual(['M1']);
  expect(projects.sections.map(({ requiredModuleId }) => requiredModuleId)).toEqual(gates);
  expect(milestones.map(({ requiredModuleId }) => requiredModuleId)).toEqual(gates);
  expect(canAccessModule(projects, manifest, progress)).toBe(false);

  for (const module of manifest.modules.slice(0, 5)) {
    const required = getRequiredExercises(module, manifest);
    expect(required).toHaveLength(12);
    progress.completedSubsections.push(...module.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
    for (const { id, xp } of required) progress.exerciseProgress[id] = { completed: true, xpEarned: xp, usedHintPenalty: false };
    expect(isQuizUnlocked(module, manifest, progress)).toBe(true);
    progress.quizAttempts[module.id] = { bestScorePct: 75, perfect: false, attempts: 1, xpEarned: 100 };

    expect(canAccessModule(projects, manifest, progress)).toBe(true);
    for (const [index, section] of projects.sections.entries()) {
      const exercise = milestones[index];
      const isAvailable = gates[index] <= module.id;
      expect(canAccessSection(section, manifest, progress)).toBe(isAvailable);
      expect(canAccessExercise(exercise, manifest, progress)).toBe(isAvailable);
      if (exercise.language !== 'blazor') throw new Error('Projet Blazor manquant');
      expect(resolve('/' + exercise.solutionPath, section.filePath)).toEqual({
        kind: 'exercise', exerciseId: exercise.id, solution: true,
      });
    }
    expect(isQuizUnlocked(projects, manifest, progress)).toBe(false);
  }

  progress.completedSubsections.push(...projects.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
  for (const { id, xp } of milestones.slice(0, -1)) progress.exerciseProgress[id] = { completed: true, xpEarned: xp, usedHintPenalty: false };
  expect(isQuizUnlocked(projects, manifest, progress)).toBe(false);
  const last = milestones.at(-1)!;
  progress.exerciseProgress[last.id] = { completed: true, xpEarned: last.xp, usedHintPenalty: false };
  expect(isQuizUnlocked(projects, manifest, progress)).toBe(true);
  progress.quizAttempts.M6 = { bestScorePct: 100, perfect: true, attempts: 1, xpEarned: 120 };
  expect(getModuleState(projects, manifest, progress)).toBe('mastered');
  expect(evaluateBadges(manifest, progress).find(({ id }) => id === 'b-blazor-project')?.unlocked).toBe(true);
  expect(getCurrentRank(manifest.maxTheoreticalXp, 'blazor').current).toMatchObject({ level: 8, name: 'Architecte Blazor' });
  expect(canAccessExercise(last, manifest, { ...createInitialProgress(), mode: 'free_roam' })).toBe(true);
});
