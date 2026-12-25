import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildSqlLbdExercises, buildSqlLbdProjects } from './sql-lbd-exercises-adapter.mjs';

const vaultRoot = fileURLToPath(new URL('../../SQL Server/', import.meta.url));
const manifest = JSON.parse(await fs.readFile(new URL('../src/generated/course-manifest.json', import.meta.url), 'utf8'));
const sections = manifest.modules.flatMap((module) => module.sections);
const bonus = manifest.exercises.filter((exercise) => exercise.source === 'vault-lbd');
const projects = manifest.exercises.filter((exercise) => exercise.source === 'fil-rouge');
const essential = manifest.exercises.filter((exercise) => exercise.pedagogicalRole === 'core');
const microChallenges = {
  '1.2': '1.7', '1.3': '1.8', '2.1': '2.10',
  '4.4': '4.11', '4.6': '4.12', '5.8': '5.11',
  '7.4': '7.11', '7.5': '7.12', '7.7': '7.10',
  '8.5': '8.13', '8.6': '8.9', '8.8': '8.10', '8.9': '8.11', '8.10': '8.12',
};
const boutique = essential.filter(({ id }) => !Object.values(microChallenges).includes(id));
const digest = (data) => createHash('sha256').update(JSON.stringify(data)).digest('hex');

describe('Ingestion des exercices SQL Server — Vault LBD', () => {
  it('intègre chaque atelier des 32 chapitres et les bilans avec corrigé', async () => {
    const exercises = await buildSqlLbdExercises(vaultRoot);
    expect(exercises).toEqual(bonus);
    expect(bonus.every((exercise) => exercise.pedagogicalRole === 'practice')).toBe(true);
    expect(new Set(exercises.map(({ id }) => id)).size).toBe(245);
    const files = [...new Set(exercises.map((exercise) => exercise.sourcePath))];
    expect(files).toHaveLength(32);
    for (const file of files) {
      const chapter = await fs.readFile(new URL(`../../${file}`, import.meta.url), 'utf8');
      const ateliers = [...chapter.matchAll(/^> \[!question\]- Atelier /gm)].length;
      expect(exercises.filter((e) => e.sourcePath === file && !e.id.endsWith('-bilan')), file).toHaveLength(ateliers);
    }
    for (const exercise of exercises) {
      expect(exercise.hints, exercise.id).toHaveLength(3);
      for (const field of [exercise.promptMd, exercise.solutionMd, exercise.explanationMd, ...exercise.hints]) {
        expect(field.trim(), exercise.id).not.toBe('');
        expect(field, exercise.id).not.toMatch(/\[!\w+\]|\[\[|^```dataview(?:js)?\b|^---\n\w+:/im);
      }
    }
    expect(exercises.find(({ id }) => id === 'lbd-25-1')).toMatchObject({
      promptMd: expect.stringContaining('Résultat attendu'),
      solutionSql: expect.stringContaining('ufn_LBD_C25_TotalLigne'),
      explanationMd: expect.stringContaining('58,50'),
      targetDatabase: 'LBD_GestionCommerciale',
    });
  });

  it('préserve à l’identique les 70 défis Boutique et les 182 sous-sections', () => {
    const subsections = sections.flatMap((section) => section.subsections);
    expect(boutique).toHaveLength(70);
    expect(subsections).toHaveLength(182);
    expect(digest(boutique.map(({ pedagogicalRole, ...exercise }) => exercise))).toBe('8aca5d33e9410b455a6b985cc0796d4341a874326a501a98887d584b0d6ba2a2');
    expect(digest(subsections)).toBe('7472e12a90dec6e79a37a174fcd18c537344bef9a93b743ae829e0f05df84d77');
    expect(manifest.references.every(({ filePath }) => !filePath.startsWith('SQL Server/'))).toBe(true);
  });

  it('place les bonus après Boutique et par difficulté croissante dans la section pertinente', () => {
    expect([...new Set(bonus.map(({ moduleId }) => moduleId))].sort()).toEqual(
      ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8']);
    for (const section of sections) {
      const originals = essential.filter((e) => section.exerciseIds.includes(e.id));
      const extras = bonus.filter((e) => e.sectionId === section.id);
      const stages = projects.filter((e) => e.sectionId === section.id);
      expect(section.exerciseIds).toEqual([...originals, ...extras, ...stages].map(({ id }) => id));
      expect(extras.map(({ stars }) => stars)).toEqual(extras.map(({ stars }) => stars).sort());
      expect(extras.every((e) => e.moduleId === section.moduleId)).toBe(true);
    }
    const ids = Object.fromEntries(bonus.map(({ id, sectionId }) => [id, sectionId]));
    expect(ids).toMatchObject({
      'lbd-01-1': '1.2', 'lbd-03-4': '3.3', 'lbd-09-1': '4.1', 'lbd-14-6': '4.3',
      'lbd-16-5': '2.1', 'lbd-19-6': '2.6', 'lbd-20-5': '5.4', 'lbd-21-2': '6.2',
      'lbd-25-1': '5.6', 'lbd-30-5': '7.6', 'lbd-31-4': '8.4', 'lbd-32-8': '8.5',
    });
  });
});

describe('Ingestion du projet fil rouge SQL Server', () => {
  it('intègre 24 étapes et un projet final, rattachés aux modules prévus', async () => {
    expect(await buildSqlLbdProjects(vaultRoot)).toEqual(projects);
    expect(manifest.exercises).toEqual([...essential, ...bonus, ...projects]);
    expect(projects.map(({ id }) => id)).toEqual([
      ...Array.from({ length: 24 }, (_, index) => `fil-rouge-${String(index + 1).padStart(2, '0')}`),
      'fil-rouge-final',
    ]);
    expect(projects.map(({ moduleId }) => moduleId)).toEqual([
      'M3', 'M3', 'M3', 'M4', 'M4', 'M4', 'M4', 'M4', 'M2', 'M2', 'M2', 'M2',
      'M6', 'M5', 'M5', 'M5', 'M5', 'M5', 'M5', 'M5', 'M7', 'M7', 'M8', 'M8', 'M8',
    ]);
    expect(new Set(projects.map(({ sourcePath }) => sourcePath)).size).toBe(25);
    for (const [index, exercise] of projects.entries()) {
      expect(exercise, exercise.id).toMatchObject({
        pedagogicalRole: 'milestone',
        readOnly: index < 8,
        manualReview: index >= 8,
        targetDatabase: index < 8 ? 'AdventureWorks2025' : 'LBD_GestionCommerciale',
      });
      expect(exercise.hints, exercise.id).toHaveLength(3);
      for (const field of [exercise.promptMd, exercise.solutionMd, exercise.solutionSql, exercise.explanationMd, ...exercise.hints]) {
        expect(field.trim(), exercise.id).not.toBe('');
        expect(field, exercise.id).not.toMatch(/\[!\w+\]|\[\[|#suivi-|^---\n\w+:/im);
      }
    }
  });

  it('préserve les missions, critères et corrigés SQL complets des notes et du laboratoire', async () => {
    expect(projects[0].promptMd).toContain('Vitrine_AdventureWorks_Etape01.sql');
    expect(projects[0].promptMd).toContain('Critères de réussite');
    expect(projects[0].solutionMd).toContain('USE [AdventureWorks2025];');
    expect(projects[0].explanationMd).toContain('tri complet');
    expect(projects[12].solutionSql).toContain('ROLLBACK TRANSACTION');
    expect(projects[12].hints[2]).toContain('HAVING');
    const final = projects.at(-1);
    expect(final.promptMd).toContain('Dossier de remise');
    expect(final.promptMd).toContain("Tests d'acceptation");
    expect(final.explanationMd).toContain('SUM(l.Quantite * l.PrixUnitaire)');
    for (const exercise of projects) {
      const source = await fs.readFile(new URL(`../../${exercise.sourcePath}`, import.meta.url), 'utf8');
      const correction = source.split(/^> \[!success\]/m)[1];
      const excerpts = [...correction.matchAll(/^> ```sql\r?\n([\s\S]*?)^> ```$/gm)];
      for (const [, excerpt] of excerpts) {
        expect(exercise.solutionMd, exercise.id).toContain(excerpt.replace(/\r\n/g, '\n').replace(/^> ?/gm, '').trim());
      }
    }
    for (const exercise of projects.filter((item) => item.manualReview)) {
      const scripts = [...exercise.solutionMd.matchAll(/^\*\*(.+\.sql)\*\*\n\n```sql\n([\s\S]*?)^```$/gm)];
      expect(scripts.length, exercise.id).toBeGreaterThan(0);
      for (const [, name, sql] of scripts) {
        const source = await fs.readFile(path.join(vaultRoot, '09 - Ressources et laboratoires/SQL', name), 'utf8');
        expect(sql.trim(), name).toBe(source.trim());
        expect(exercise.solutionSql).toContain(source.trim());
      }
    }
    expect(final.solutionSql).toContain('CREATE OR ALTER PROCEDURE dbo.usp_LBD_Final_RapportCommande');
    expect(final.solutionSql).toContain('THROW 50331');
  });
});

it('associe un défi essentiel aux 51 sections, dont cinq nouveaux micro-défis conceptuels', () => {
  expect(sections).toHaveLength(51);
  expect(new Set(manifest.exercises.map(({ id }) => id)).size).toBe(manifest.exercises.length);
  for (const section of sections) {
    expect(essential.some((ex) => ex.moduleId === section.moduleId && section.exerciseIds.includes(ex.id)), section.id).toBe(true);
  }
  for (const [sectionId, id] of Object.entries(microChallenges)) {
    const exercise = essential.find((item) => item.id === id);
    expect(exercise).toMatchObject({ sectionId, exerciseClass: 'A', pedagogicalRole: 'core', stars: 1, xp: 40 });
    expect(sections.find((section) => section.id === sectionId).exerciseIds).toContain(id);
  }
});
