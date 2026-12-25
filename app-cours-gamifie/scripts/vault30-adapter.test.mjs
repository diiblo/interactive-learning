import fs from 'node:fs/promises';
import { posix as path } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildVault30Manifest } from './vault30-adapter.mjs';
import { buildJavascriptQuizBank } from './javascript-quiz-bank.mjs';
import { alignJavascriptGuidance } from './javascript-pedagogy.mjs';

const root = fileURLToPath(new URL('../../JavaScript/', import.meta.url));
const generated = new URL('../src/generated/', import.meta.url);
const meta = {
  courseId: 'javascript', provider: 'js-browser-sandbox', title: 'JavaScript moderne',
  targetVersion: 'JavaScript moderne · Navigateur et Node.js',
  coreDurationLabel: '30 chapitres et cinq projets', fullDurationLabel: 'Tous les TP et projets',
  exerciseLanguage: 'javascript', starterExtensions: ['.js', '.mjs', '.cjs'],
};

describe('Import du coffre JavaScript', () => {
  it('couvre tous les fichiers, chaque TP et chaque corrigé, avec les fichiers de code intacts', async () => {
    const manifest = alignJavascriptGuidance(await buildVault30Manifest(root, {
      ...meta, projectPrerequisites: ['M1', 'M2', 'M3', 'M4', 'M5'],
    }));
    const files = await fs.readdir(root, { recursive: true, withFileTypes: true });
    const relative = (file) => path.relative(root, path.join(file.parentPath, file.name));
    const notes = files.filter((file) => file.isFile() && file.name.endsWith('.md')).map(relative).sort();
    const lessons = manifest.modules.flatMap((mod) => mod.sections.flatMap((sec) => sec.subsections));
    const tps = manifest.exercises.filter((exercise) => !exercise.project);
    const imported = new Set([
      ...lessons.map((lesson) => lesson.filePath),
      ...manifest.annexes.map((annex) => annex.filePath),
      ...tps.flatMap((exercise) => [exercise.sourcePath, exercise.solutionPath]),
    ]);
    expect(notes).toHaveLength(536);
    expect(notes.filter((file) => !imported.has(file))).toEqual([]);
    expect(tps).toHaveLength(180);
    expect(tps.filter((exercise) => exercise.pedagogicalRole === 'core')).toHaveLength(60);
    expect(tps.filter((exercise) => exercise.pedagogicalRole === 'practice')).toHaveLength(120);
    expect(manifest.exercises.filter((exercise) => exercise.pedagogicalRole === 'milestone').map(({ id, moduleId }) => [id, moduleId])).toEqual(
      ['01', '02', '03', '04', '05'].map((number) => [`PROJET-${number}`, 'M6']),
    );
    expect(manifest.modules.map((mod) => mod.sections.length)).toEqual([6, 6, 6, 6, 6, 5]);
    for (const { sections } of manifest.modules.slice(0, 5)) {
      for (const section of sections) {
        const challenges = section.exerciseIds.map((id) => tps.find((exercise) => exercise.id === id));
        expect(challenges.map(({ id, pedagogicalRole }) => [id.slice(-2), pedagogicalRole]), section.id).toEqual([
          ['01', 'core'], ['02', 'core'], ['03', 'practice'], ['04', 'practice'], ['05', 'practice'], ['06', 'practice'],
        ]);
        for (const exercise of challenges) {
          expect(exercise.sectionId, exercise.id).toBe(section.id);
          expect(path.dirname(path.dirname(exercise.sourcePath)), exercise.id).toBe(path.dirname(section.filePath));
          expect(path.dirname(path.dirname(exercise.solutionPath)), exercise.id).toBe(path.dirname(section.filePath));
          expect(exercise.sectionRefs.every((ref) => section.subsections.some(({ id }) => id === ref)), exercise.id).toBe(true);
        }
      }
    }
    const timerCourse = lessons.find((note) => note.sectionId === '3.13' && note.title === 'Cours');
    expect(timerCourse.contentMd).toContain('const mesure = new Promise');
    expect(timerCourse.contentMd).toContain('module.exports');
    const projectSections = manifest.modules.at(-1).sections;
    for (const [index, section] of projectSections.slice(0, -1).entries()) {
      const exercise = manifest.exercises.find(({ id }) => id === section.exerciseIds[0]);
      expect(exercise.requiredModuleId).toBe(`M${index + 1}`);
      expect(exercise.filesAnnexId).toBeUndefined();
      expect(exercise.promptMd).toContain('Critères de réussite');
      expect(exercise.solutionMd).toContain('Corrigé commenté');
      const archived = manifest.annexes.find(({ filePath }) => path.dirname(filePath) === path.dirname(section.filePath));
      expect(archived.files.filter(({ filePath }) => filePath.startsWith('Version complète/'))).toHaveLength(section.subsections.length);
    }
    const assets = new Map(manifest.annexes.flatMap((annex) => (annex.files ?? [])
      .map((file) => [path.join(path.dirname(annex.filePath), file.filePath), file.text])));
    const downloads = files.filter((file) => file.isFile() && !file.name.endsWith('.md'));
    for (const file of downloads) {
      expect(assets.get(relative(file)), relative(file)).toEqual(await fs.readFile(path.join(file.parentPath, file.name), 'utf8'));
    }
    const compareContent = (markdown) => markdown.replace(/\[\[([^|\]]+?)\|([^\]]+)\]\]/g, '[[link]]')
      .replace(/\[\[[^\]]+\]\]/g, '[[link]]').replace(/\r\n?/g, '\n').trim();
    for (const exercise of tps) {
      for (const [file, text] of [[exercise.sourcePath, exercise.promptMd], [exercise.solutionPath, exercise.solutionMd]]) {
        const original = await fs.readFile(path.join(root, file), 'utf8');
        expect(compareContent(text), file).toBe(compareContent(original));
      }
      const codeDir = path.join(path.dirname(path.dirname(exercise.sourcePath)), 'Code');
      for (const [suffix, code] of [['depart', exercise.starterCode], ['solution', exercise.solutionCodes[0]]]) {
        const asset = [...assets].find(([file]) => path.dirname(file) === codeDir && path.basename(file).startsWith(`${exercise.id}-${suffix}.`));
        expect(code, exercise.id).toBe(asset?.[1]);
        expect(code.trim(), exercise.id).toBeTruthy();
      }
    }

    expect(manifest).toEqual(JSON.parse(await fs.readFile(new URL('javascript-manifest.json', generated), 'utf8')));
    const quizzes = buildJavascriptQuizBank(manifest);
    expect(quizzes).toEqual(JSON.parse(await fs.readFile(new URL('javascript-quiz-bank.json', generated), 'utf8')));
    expect(quizzes.M1.filter((question) => question.id.startsWith('js-flash-'))).toHaveLength(33);
    for (const quiz of Object.values(quizzes)) {
      expect(quiz.length).toBeGreaterThanOrEqual(4);
      expect(new Set(quiz.map((q) => q.type))).toEqual(new Set(['mcq', 'matching', 'logical_order']));
    }
  });

  it('nettoie les métadonnées et les tags sans altérer le code des coffres de même structure', async () => {
    const fixture = await fs.mkdtemp('/tmp/vault30-');
    try {
      const chapitre = '01 - Bases/01 - Chapitre';
      const documents = {
        '01 - Bases/00 - Partie.md': '---\ntags: [ancien]\n---\n# Bases\n',
        [`${chapitre}/00 - Parcours.md`]: '# Chapitre\n\n- [ ] [[01 - Bases/01 - Chapitre/TP/TP 01 - Vérifier|Tester]] #suivi-import\n',
        [`${chapitre}/TP/TP 01 - Verifier.md`]: '---\n---\n# TP 01 — Tester\n\n```js\n// #suivi-conserver\n```\n\n[Corrigé](../Corriges/Corrige%2001.md)\n',
        [`${chapitre}/Corriges/Corrige 01.md`]: '# Corrigé\n\nSolution complète.\n',
        [`${chapitre}/Code/CH01-TP01-depart.js`]: 'console.log("départ");\n',
        [`${chapitre}/Code/CH01-TP01-solution.js`]: 'console.log("solution");\n',
        'Projets/00 - Projets.md': '# Projets',
        'Projets/01 - Projet/00 - Projet.md': '# Projet',
      };
      for (const [file, text] of Object.entries(documents)) {
        const target = path.join(fixture, file);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, text);
      }
      const manifest = await buildVault30Manifest(fixture, meta);
      expect(manifest.annexes[0].contentMd).toBe('# Bases');
      const [overview] = manifest.modules[0].sections[0].subsections;
      expect(overview.contentMd).not.toContain('#suivi-import');
      expect(overview.checklists).toEqual([{
        id: `${chapitre}/00 - Parcours.md#chk-0`,
        text: `[[/${chapitre}/TP/TP 01 - Verifier|Tester]]`,
      }]);
      const [challenge] = manifest.exercises;
      expect(challenge.promptMd).toContain('// #suivi-conserver');
      expect(challenge.promptMd).toContain(`[[/${chapitre}/Corriges/Corrige 01|Corrigé]]`);
      expect(challenge.promptMd).not.toContain('---');
      await fs.writeFile(path.join(fixture, 'Projets/00 - Projets.md'), '[[Note inexistante]]');
      await expect(buildVault30Manifest(fixture, meta)).rejects.toThrow('Lien introuvable');
    } finally {
      await fs.rm(fixture, { recursive: true, force: true });
    }
  });
});

it('importe une variante avec chapitres préfixés, ateliers numérotés et projet à plat', async () => {
  const fixture = await fs.mkdtemp('/tmp/vault30-');
  try {
    const chapitre = 'Partie 01 - Bases/Chapitre 01 - Types';
    const documents = {
      [`${chapitre}/00 - Cours.md`]: '# Types',
      [`${chapitre}/01 - Ateliers/TP 01.01 - Calcul.md`]: '# TP 01.01 — Calcul\n\nAjouter deux valeurs.',
      [`${chapitre}/02 - Corriges/Correction TP 01.01 - Calcul.md`]: '# Corrigé\n\nUtilisez une addition.',
      '80 - Projets/Projet 01 - Carnet.md': '# Carnet\n\nCréer un carnet.',
      '80 - Projets/Projet 01 - Pistes et correction.md': '# Correction\n\nComparer avec la recette.',
    };
    for (const [file, text] of Object.entries(documents)) {
      const target = path.join(fixture, file);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, text);
    }
    const manifest = await buildVault30Manifest(fixture, { ...meta, starterExtensions: undefined });
    expect(manifest.modules.map(({ shortTitle }) => shortTitle)).toEqual(['Bases', 'Projets']);
    expect(manifest.exercises.map(({ id, title, solutionMd }) => [id, title, solutionMd])).toEqual([
      ['CH01-TP01', 'Calcul', '# Corrigé\n\nUtilisez une addition.'],
      ['PROJET-01', 'Carnet', '# Correction\n\nComparer avec la recette.'],
    ]);
  } finally {
    await fs.rm(fixture, { recursive: true, force: true });
  }
});
