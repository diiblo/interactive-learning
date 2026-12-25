import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { buildBlazorManifest } from './blazor-pedagogy.mjs';
import { buildBlazorQuizBank } from './blazor-quiz-bank.mjs';
import generatedManifest from '../src/generated/blazor-manifest.json';
import generatedQuizzes from '../src/generated/blazor-quiz-bank.json';

const root = new URL('../../Blazor/', import.meta.url);

it('reconstruit les 30 chapitres, les 180 TP et leurs corrigés depuis le coffre', async () => {
  const manifest = await buildBlazorManifest(fileURLToPath(root));
  expect(JSON.parse(JSON.stringify(manifest))).toEqual(generatedManifest);
  expect(buildBlazorQuizBank(manifest)).toEqual(generatedQuizzes);

  for (const mod of manifest.modules.slice(0, -1)) {
    expect(mod.sections).toHaveLength(6);
    for (const section of mod.sections) {
      const exercises = section.exerciseIds.map((id) => manifest.exercises.find((exercise) => exercise.id === id));
      expect(exercises.map(({ pedagogicalRole }) => pedagogicalRole)).toEqual([
        'core', 'core', 'practice', 'practice', 'practice', 'practice',
      ]);
      for (const exercise of exercises) {
        expect(exercise.sourcePath).toMatch(/^.+\/01 - Ateliers\/TP \d{2}\.\d{2} - /);
        expect(exercise.sourcePath.split('/').slice(0, 2)).toEqual(section.filePath.split('/').slice(0, 2));
        for (const [source, content] of [[exercise.sourcePath, exercise.promptMd], [exercise.solutionPath, exercise.solutionMd]]) {
          const raw = await fs.readFile(fileURLToPath(root) + source, 'utf8');
          const markdown = content + '\n' + exercise.hints.join('\n');
          expect(content.length, source).toBeGreaterThan(150);
          expect(markdown.match(/^```/gm)?.length ?? 0, source).toBe(raw.match(/^```/gm)?.length ?? 0);
          expect(content).not.toMatch(/^(---\s*\ntype:|```dataviewjs)|#suivi-/m);
        }
      }
    }
  }

  expect(manifest.annexes.some(({ filePath }) => filePath.startsWith('90 - Ressources/'))).toBe(true);
  for (const questions of Object.values(generatedQuizzes)) {
    expect(questions.map(({ type }) => type)).toEqual(['mcq', 'matching', 'logical_order', 'blazor_antipattern']);
  }
});
