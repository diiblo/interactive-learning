import fs from 'node:fs/promises';
import path from 'node:path';
import { guidedReviews } from './csharp-reviews.mjs';

export const CSHARP_XP = { lesson: 20, checklist: 15, quiz: 100, perfectQuiz: 120 };
const MODULE_LEVELS = ['Débutant', 'Intermédiaire', 'Avancé'];
const MODULE_TIERS = [1, 1, 2, 2, 2, 3, 3];
const PROJECT_TIER_ENDS = { 5: [4, 7, 10, 16], 6: [5, 10, 14, 19] };
const CORE_PROJECTS = [1, 5, 8, 12];
const LESSON_RE = /^(Chapitre|Projet|Étape) (\d+) - |^Projet final - /u;
const ASSET_EXTENSIONS = new Set(['.cs', '.csproj', '.sql', '.resx', '.txt']);

// La version du coffre utilise les matrices du chapitre 10. Ce projet s’ouvre dès M1 dans l’application.
const FOUNDATION_PLANNING = `# Projet 04 — Analyser un planning de maintenance

## Situation

Une équipe de support relève chaque jour le nombre d’interventions de deux techniciens, Amina et Léo.

| Jour | Amina | Léo |
|---|---:|---:|
| 1 | 2 | 1 |
| 2 | 0 | 2 |
| 3 | 3 | 0 |
| 4 | 1 | 2 |

## Travail demandé

1. Demande à la console le nombre de jours, entre 1 et 30.
2. Pour chaque jour, lis séparément le nombre d’interventions d’Amina et celui de Léo, entre 0 et 100. Redemande les valeurs invalides avec \`int.TryParse\`.
3. Affiche le total de chaque technicien et le total général. Indique le premier jour le plus chargé et son nombre d’interventions.

> [!tip]- Piste après un premier essai
> Garde deux compteurs pour le bilan. Compare le total du jour au meilleur total dès la fin de chaque tour de boucle.

## Recette personnelle

- [ ] Le planning fourni donne 6 pour Amina, 5 pour Léo et 11 au total.
- [ ] Le premier jour est retenu en cas d’égalité, avec 3 interventions.
- [ ] Avec uniquement des zéros, le premier jour reste sélectionné.
- [ ] Un seul jour valide fonctionne.
- [ ] Une saisie invalide ne modifie aucun total.

[[00 - Sommaire des fondamentaux|Retour au sommaire de M1]]`;

async function readVault(root, relativeDir = '') {
  const entries = await fs.readdir(path.join(root, relativeDir), { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'fr'))) {
    if (entry.name.startsWith('.')) continue;
    const filePath = path.posix.join(relativeDir, entry.name);
    if (entry.isDirectory()) files.push(...await readVault(root, filePath));
    else if (entry.isFile() && (entry.name.endsWith('.md') ||
      (filePath.startsWith('08 - ') && ASSET_EXTENSIONS.has(path.extname(entry.name))))) {
      const text = await fs.readFile(path.join(root, filePath), 'utf8');
      if (!text.trim()) throw new Error(`Fichier C# vide : ${filePath}`);
      files.push({ filePath, text });
    }
  }
  return files;
}

function cleanNote(text) {
  return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    .replace(/^---\n[\s\S]*?\n---[ \t]*(?:\n|$)/, '')
    .replace(/^```dataviewjs[ \t]*\n[\s\S]*?^```[ \t]*(?:\n|$)/gmi, '')
    .trim();
}

function extractChecklists(contentMd, filePath) {
  const checklists = [];
  let inFence = false;
  for (const line of contentMd.split('\n')) {
    if (/^\s*(?:>\s?)*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const match = !inFence && line.match(/^\s*(?:>\s?)*-\s*\[[ xX]\]\s+(.+)$/);
    if (match) checklists.push({ id: `${filePath}#chk-${checklists.length}`, text: match[1] });
  }
  return checklists;
}

function parseNote(file) {
  const contentMd = cleanNote(file.text);
  if (!contentMd) throw new Error(`Note C# vide après nettoyage : ${file.filePath}`);
  const title = path.posix.basename(file.filePath, '.md');
  return { filePath: file.filePath, title, contentMd, checklists: extractChecklists(contentMd, file.filePath) };
}

function readCallouts(markdown, omittedKinds = ['question', 'tip', 'success']) {
  const callouts = [];
  const prose = [];
  const lines = markdown.split('\n');
  let inFence = false;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const match = !inFence && line.match(/^>\s?\[!(\w+)\][+-]?\s*(.*)$/);
    if (!match) {
      if (/^\s*```/.test(line)) inFence = !inFence;
      prose.push(line);
      continue;
    }
    const body = [];
    while (/^>/.test(lines[index + 1] ?? '') &&
           !/^>\s?\[!/.test(lines[index + 1])) {
      body.push(lines[++index].replace(/^>\s?/, ''));
    }
    callouts.push({ kind: match[1].toLowerCase(), title: match[2], body: body.join('\n').trim() });
    if (!omittedKinds.includes(match[1].toLowerCase())) {
      prose.push(line, ...lines.slice(index - body.length + 1, index + 1));
    }
  }
  return { callouts, prose: prose.join('\n').trim() };
}

function makeExercise({ id, title, content, moduleId, sectionId, stars, pedagogicalRole = 'milestone', note }) {
  const { callouts, prose } = readCallouts(content);
  const hints = callouts.filter((callout) => callout.kind === 'tip');
  const officialSolution = callouts.filter((callout) => callout.kind === 'success')
    .map((callout) => callout.body).join('\n\n');
  const recipeSections = prose.split(/(?=^## )/m).filter((part) =>
    /^## (?:Recette|Critères|Conditions de réussite|Vérifier|Scénario|Contrôle de fin|Tests de recette)/i.test(part));
  const guidedReview = guidedReviews[id];
  const solutionMd = officialSolution || (guidedReview && recipeSections.length
    ? [`## Proposition de correction\n\n${guidedReview}`, ...recipeSections.map((part) => part.trim())].join('\n\n')
    : '');
  if (!prose || !solutionMd) throw new Error(`Énoncé ou corrigé C# manquant : ${id} (${note.filePath})`);
  const solutionCodes = [...officialSolution.matchAll(/^```(?:csharp|cs)[ \t]*\n([\s\S]*?)^```[ \t]*$/gmi)]
    .map((match) => match[1].trimEnd());
  const starterCode = prose.match(/^```(?:csharp|cs)[ \t]*\n([\s\S]*?)^```[ \t]*$/mi)?.[1]?.trimEnd() ?? '';
  return {
    id, title, moduleId, sectionId, stars, xp: [0, 35, 75, 120][stars],
    language: 'csharp',
    pedagogicalRole,
    promptMd: prose,
    starterCode,
    solutionMd,
    ...(officialSolution ? {} : { solutionIsRecipe: true }),
    solutionCodes,
    sectionRefs: [`${sectionId}.1`],
    hints: [
      'Relis la consigne et choisis un cas de test. Note le résultat attendu avant de coder.',
      hints.map((hint) => hint.body).join('\n\n') || 'Découpe le travail en étapes courtes. Vérifie le cas nominal avant de traiter une entrée limite.',
      officialSolution ? 'Compare ta démarche avec le corrigé officiel ci-dessous.' : 'Reprends chaque critère de recette et note pour chacun le résultat obtenu.',
    ],
    sourcePath: note.filePath,
  };
}

function noteExercises(note, moduleId, sectionId, moduleNumber, callouts) {
  const lesson = note.title.match(LESSON_RE);
  if (!lesson) return [];
  if (lesson[1] === 'Chapitre') {
    return callouts
      .filter((callout) => callout.kind === 'question')
      .map((callout, index) => {
        const number = callout.title.match(/^Atelier (\d+\.\d+)/)?.[1];
        if (!number) throw new Error(`Atelier sans identifiant dans ${note.filePath}`);
        return makeExercise({
          id: `CS-AT-${number}`, title: callout.title, content: callout.body,
          moduleId, sectionId, stars: Math.min(index + 1, 3),
          pedagogicalRole: index < 2 ? 'core' : 'practice', note,
        });
      });
  }
  const id = lesson[1] === 'Projet' ? `CS-PROJET-${lesson[2]}`
    : lesson[1] === 'Étape' ? `CS-HELPDESK-${lesson[2]}` : 'CS-FINAL';
  const pedagogicalRole = moduleNumber === 5
    ? CORE_PROJECTS.includes(Number(lesson[2])) ? 'core' : 'practice'
    : 'milestone';
  return [makeExercise({
    id, title: note.title, content: note.contentMd, moduleId, sectionId, stars: moduleNumber === 7 ? 3 : 2, pedagogicalRole, note,
  })];
}

function resourceAnnexes(notes, assets) {
  const groupedAssets = new Map();
  for (const asset of assets) {
    const parts = asset.filePath.split('/');
    const group = parts.slice(0, 4).join('/');
    const files = groupedAssets.get(group) ?? [];
    files.push({ filePath: parts.slice(4).join('/'), text: asset.text });
    groupedAssets.set(group, files);
  }

  return [...groupedAssets].map(([filePath, files]) => {
  const title = path.posix.basename(filePath);
    const chapterNumber = title.match(/^(?:Chapitre )?(\d+) - /)?.[1];
    const chapter = notes.find((note) => chapterNumber && note.title.startsWith(`Chapitre ${chapterNumber} - `));
    const guide = notes.find((note) => note.filePath.startsWith(`${path.posix.dirname(filePath)}/00 - Guide des laboratoires`));
    const links = [chapter, guide].filter(Boolean).map((note) => `- [[${note.title}]]`).join('\n');
    return {
      id: filePath, title: chapter ? `Laboratoire ${title.replace(/^Chapitre /, '')}` : title, filePath,
      contentMd: links ? `## ${title}\n\n${links}\n\nTélécharge les fichiers en conservant les chemins affichés.` : `## ${title}`,
      files,
      chapterPath: chapter?.filePath,
    };
  });
}

export async function buildCsharpManifest(root) {
  const files = await readVault(root);
  const notes = files.filter((file) => file.filePath.endsWith('.md')).map(parseNote);
  const resources = resourceAnnexes(notes, files.filter((file) => !file.filePath.endsWith('.md')));
  const exercises = [];
  const modules = Array.from({ length: 7 }, (_, index) => {
    const num = index + 1;
    const id = `M${num}`;
    const moduleNotes = notes.filter((note) => note.filePath.includes('/') && note.filePath.startsWith(`0${num} - `));
    const dir = moduleNotes[0]?.filePath.split('/')[0];
    if (!dir) throw new Error(`Module C# manquant : ${num}`);
    const tier = MODULE_TIERS[index];
    const sections = moduleNotes.filter((note) => LESSON_RE.test(note.title)).map((sourceNote) => {
      const lessonNumber = Number(sourceNote.title.match(LESSON_RE)?.[2] ?? 1);
      const sectionId = `${num}.${lessonNumber}`;
      const prerequisiteTier = PROJECT_TIER_ENDS[num]?.findIndex((end) => lessonNumber <= end);
      if (prerequisiteTier === -1) throw new Error(`Palier C# manquant : §${sectionId}`);
      const note = sectionId === '5.4' ? { ...sourceNote, contentMd: FOUNDATION_PLANNING } : sourceNote;
      const { callouts, prose } = readCallouts(note.contentMd, ['question', 'success']);
      const challenges = noteExercises(note, id, sectionId, num, callouts);
      exercises.push(...challenges);
      const lessonMd = num <= 4 && challenges.some((challenge) => challenge.pedagogicalRole === 'core')
        ? prose.replace(/^## Ateliers — [^\n]*\n+(?=## |$)/gm, '')
          .replace(/^(- \[[ xX]\].*?)les (?:trois|quatre) ateliers(?=[^\n]*#suivi-csharp-)/gm, '$1les deux ateliers essentiels')
        : challenges.length ? prose : note.contentMd;
      const lab = resources.find((resource) => resource.chapterPath === note.filePath);
      const contentMd = lab ? `${lessonMd}\n\n## Laboratoire associé\n\n[[${lab.filePath}|${lab.title}]]` : lessonMd;
      return {
        id: sectionId, moduleId: id, title: note.title, filePath: note.filePath,
        ...(prerequisiteTier !== undefined && { requiredModuleId: `M${prerequisiteTier + 1}` }),
        overviewMd: '', checklists: [], roles: ['dev'], m8Priority: null,
        subsections: [{
          id: `${sectionId}.1`, sectionId, moduleId: id, title: note.title, filePath: note.filePath,
          xp: CSHARP_XP.lesson, contentMd, checklists: extractChecklists(contentMd, note.filePath),
        }],
        exerciseIds: challenges.map((challenge) => challenge.id),
      };
    });
    if (!sections.length) throw new Error(`Module C# vide : ${dir}`);
    const shortTitle = dir.replace(/^\d+ - /, '');
    const prerequisites = !index ? [] : PROJECT_TIER_ENDS[num] ? ['M1'] : num === 7 ? ['M4', 'M6'] : [`M${index}`];
    return {
      id, num, dir, shortTitle, fullTitle: shortTitle, tier, level: MODULE_LEVELS[tier - 1],
      masteryBonusXp: 100 + 50 * tier, prerequisites,
      estimatedHours: num === 7 ? 'Plusieurs séances' : `${sections.length} activités`,
      readmePath: moduleNotes.find((note) => note.title.startsWith('00 - '))?.filePath ?? sections[0].filePath,
      optional: num === 5,
      sections,
    };
  });

  const lessonPaths = new Set(modules.flatMap((mod) => mod.sections.map((sec) => sec.filePath)));
  const annexes = notes.filter((note) => !lessonPaths.has(note.filePath)).map((note) => ({
    ...note, id: note.filePath,
    contentMd: note.title === '01 - Tableau de bord'
      ? note.contentMd.replace(/^> \[!info\][^\n]*\n(?:>[^\n]*\n?)*\n*/m, '').trim()
      : note.title === '00 - Index des projets facultatifs'
        ? [
          '# Projets de consolidation — index général',
          'Le quiz final de M5 demande les quatre projets phares, leurs leçons et la maîtrise de M4. Les douze autres projets rapportent des XP bonus.',
          ...modules.slice(0, 4).flatMap(({ id, shortTitle }) => [
            `## ${id} · ${shortTitle}`,
            modules[4].sections.filter((section) => section.requiredModuleId === id)
              .map((section) => {
                const isCore = exercises.some((ex) => ex.sectionId === section.id && ex.pedagogicalRole === 'core');
                return `- [[${section.title}]]${isCore ? ' · Projet phare' : ''}`;
              }).join('\n'),
          ]),
          '[[00 - Sommaire général|Sommaire général]]',
        ].join('\n\n')
        : note.contentMd,
  }));
  annexes.push(...resources.map(({ chapterPath: _, ...resource }) => resource));
  const checklistFiles = notes.filter((note) => note.checklists.length).length;
  return {
    courseId: 'csharp', provider: 'dotnet-blazor-csharp',
    title: 'C# & .NET', targetVersion: '.NET 10 / C# 14',
    coreDurationLabel: 'Chapitres, fil rouge et projet final',
    fullDurationLabel: 'Projets de consolidation inclus',
    xp: CSHARP_XP,
    maxTheoreticalXp: lessonPaths.size * CSHARP_XP.lesson + checklistFiles * CSHARP_XP.checklist +
      exercises.reduce((sum, ex) => sum + ex.xp, 0) +
      modules.reduce((sum, mod) => sum + mod.masteryBonusXp + CSHARP_XP.perfectQuiz, 0),
    counts: {
      modules: modules.length, directories: 9, sections: lessonPaths.size, subsections: lessonPaths.size,
      exercises: exercises.length, checklistFiles, annexes: annexes.length, glossaryEntries: 0,
    },
    modules, exercises, annexes, glossary: [], dockerNoteMd: '',
  };
}
