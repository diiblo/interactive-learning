import fs from 'node:fs/promises';
import { posix as path } from 'node:path';

const XP = { lesson: 20, checklist: 15, quiz: 100, perfectQuiz: 120 };
const numbered = /^(?:(?:Partie|Chapitre|Projet) )?(\d+) - /i;
const chapterFolders = /^(?:TP|(?:\d+ - )?Ateliers)$/i;
const correctionFolders = /^(?:\d+ - )?Corrig[ée]s$/i;
const tpNumber = /^(?:Ch\d+ - )?(?:TP|Exercice) (?:\d+[.-])?(\d+)(?:\s*[-—–]|$)/i;
const correctionNumber = /^(?:Ch\d+ - )?(?:Corrig[ée]|Correction)(?: TP)? (?:\d+[.-])?(\d+)(?:\s*[-—–]|$)/i;
const stripNumber = (name) => name.replace(numbered, '');
const isNote = (file) => file.endsWith('.md');
const projectCorrection = (note) => /corrig[ée]|correction/i.test(path.basename(note.filePath));
const withoutMd = (file) => file.replace(/\.md$/i, '');
const normalize = (file) => withoutMd(path.normalize(file)).normalize('NFC').toLowerCase();
const loose = (file) => normalize(file).normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/[^\p{L}\p{N}/.]+/gu, ' ').trim();

async function readVault(root, folder = '') {
  const files = [];
  const entries = await fs.readdir(path.join(root, folder), { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'fr'))) {
    if (entry.name.startsWith('.') && !['.env.example', '.github', '.gitignore', '.dockerignore'].includes(entry.name)) continue;
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) files.push(...await readVault(root, file));
    if (entry.isFile()) files.push([file, await fs.readFile(path.join(root, file), 'utf8')]);
  }
  return files;
}

function mapProse(markdown, transform) {
  let fence;
  return markdown.split('\n').map((line) => {
    const marker = line.match(/^\s*(?:>\s*)*(`{3,}|~{3,})/)?.[1];
    if (marker && !fence) fence = marker;
    else if (marker && marker[0] === fence?.[0] && marker.length >= fence.length) fence = undefined;
    else if (!fence) return transform(line);
    return line;
  }).join('\n');
}

function parseNote(filePath, raw, resolve) {
  const clean = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    .replace(/^---[ \t]*\n(?:[^\n]*\n)*?---[ \t]*(?:\n|$)/, '')
    .replace(/^```dataview(?:js)?[ \t]*\n[\s\S]*?^```[ \t]*(?:\n|$)/gmi, '').trim();
  if (!clean) throw new Error(`Note vide : ${filePath}`);
  const checklists = [];
  const contentMd = mapProse(clean, (line) => {
    const normalized = line.replace(/`+[^`]+`+|\[\[[^\]\n]+\]\]|\[[^\]\n]+\]\([^)\n]+\)|(^|\s)#suivi-[\p{L}\p{N}_/-]+/gu, (token, prefix) => {
      if (prefix !== undefined) return '';
      const wiki = token.match(/^\[\[(.*?)\]\]$/);
      const markdown = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (wiki) {
        const [target, label = target] = wiki[1].replace(/\\\|/g, '|').split('|');
        return `[[${resolve(target, filePath)}|${label}]]`;
      }
      if (markdown && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(markdown[2])) {
        return `[[${resolve(markdown[2], filePath)}|${markdown[1]}]]`;
      }
      return token;
    });
    const item = normalized.match(/^\s*(?:>\s*)*-\s*\[[ xX]\]\s+(.+)$/);
    if (item) checklists.push({ id: `${filePath}#chk-${checklists.length}`, text: item[1] });
    return normalized;
  });
  const title = contentMd.match(/^# (.+)$/m)?.[1] ?? path.basename(filePath, '.md');
  return { filePath, title, contentMd, checklists };
}

function createSourceResolver(files) {
  const exact = new Map([...files.keys()].map((file) => [normalize(file), file]));
  function indexBy(keyFor) {
    const index = new Map();
    for (const file of files.keys()) {
      const key = keyFor(file);
      index.set(key, index.has(key) ? null : file);
    }
    return index;
  }
  const normalized = indexBy(loose);
  const names = indexBy((file) => normalize(path.basename(file)));
  return (link, from) => {
    const [target, ...anchor] = decodeURIComponent(link.trim()).split('#');
    const root = target.replace(/^\//, '');
    const relative = path.join(path.dirname(from), target);
    const candidates = !target ? [from] : target.startsWith('/') ? [root] : [relative, root];
    const found = candidates.map((file) => exact.get(normalize(file))).find(Boolean) ??
      candidates.map((file) => normalized.get(loose(file))).find(Boolean) ??
      names.get(normalize(root));
    if (!found) throw new Error(`Lien introuvable dans ${from} : ${link}`);
    const canonical = isNote(found) ? withoutMd(found) : found;
    return `/${canonical}${anchor.length ? `#${anchor.join('#')}` : ''}`;
  };
}

function numberedNotes(notes, dir, folders, pattern) {
  const result = new Map();
  for (const note of notes.values()) {
    const folder = path.dirname(note.filePath);
    if (path.dirname(folder) !== dir || !folders.test(path.basename(folder))) continue;
    const number = path.basename(note.filePath, '.md').match(pattern)?.[1];
    if (!number) continue;
    if (result.has(number)) throw new Error(`Deux notes n°${number} dans ${dir}`);
    result.set(number, note);
  }
  return result;
}

function requireContent(value, description) {
  if (!value?.trim()) throw new Error(`Contenu manquant : ${description}`);
  return value;
}

function withFiles(note, folder, files) {
  const prefix = `${folder}/`;
  return {
    id: note.filePath, ...note,
    files: [...files].filter(([file]) => file.startsWith(prefix) && !isNote(file))
      .map(([file, text]) => ({ filePath: path.relative(path.dirname(note.filePath), file), text })),
  };
}

// The vault layout is shared. The language, starter formats and course labels belong to the caller.
export async function buildVault30Manifest(root, { starterExtensions, exerciseLanguage, inlineExercises = false, projectPrerequisites, ...course }) {
  const files = new Map(await readVault(root));
  const resolve = createSourceResolver(files);
  const notes = new Map([...files].filter(([file]) => isNote(file)).map(([file, raw]) =>
    [file, parseNote(file, raw, resolve)]));
  const directories = [...new Set([...notes.keys()].map((file) => file.split('/')[0]).filter((entry) => !isNote(entry)))];
  const projectDir = directories.find((dir) => /^Projets$/i.test(stripNumber(dir)));
  const resourceDir = directories.find((dir) => /^Ressources$/i.test(stripNumber(dir)));
  const sectionDirsOf = (dir) => [...new Set([...notes.keys()].filter((file) => file.startsWith(`${dir}/`))
    .map((file) => file.split('/').slice(0, 2).join('/')).filter((folder) => numbered.test(path.basename(folder)) && !isNote(folder)))];
  const moduleDirs = directories.filter((dir) => dir !== projectDir && dir !== resourceDir &&
    numbered.test(dir) && sectionDirsOf(dir).length);
  if (!moduleDirs.length || !projectDir) {
    throw new Error('Parties ou dossier des projets introuvables dans le coffre Famille B.');
  }

  const exercises = [];
  const usedNotes = new Set();
  const assetAnnexes = [];
  const chapterAssets = new Set();
  const modules = [...moduleDirs, projectDir].map((dir, index) => {
    const num = index + 1;
    const id = `M${num}`;
    const projects = dir === projectDir;
    const tier = projects ? 3 : Math.min(3, Math.ceil(num / 2));
    const sectionDirs = sectionDirsOf(dir);
    const flatProjects = projects && !sectionDirs.length;
    if (flatProjects) {
      const prefixes = [...notes.keys()].filter((file) => path.dirname(file) === dir)
        .map((file) => path.basename(file).match(/^Projet \d+ - /i)?.[0].trim()).filter(Boolean);
      sectionDirs.push(...[...new Set(prefixes)].map((prefix) => path.join(dir, prefix + ' Dossier')));
    }
    if (!sectionDirs.length) throw new Error(`Module vide : ${dir}`);
    const sections = sectionDirs.map((sectionDir) => {
      const sectionNumber = path.basename(sectionDir).match(numbered)[1];
      const sectionId = `${num}.${Number(sectionNumber)}`;
      const requiredModuleId = projects ? projectPrerequisites?.[Number(sectionNumber) - 1] : undefined;
      if (projects && projectPrerequisites && !moduleDirs.some((_, i) => requiredModuleId === `M${i + 1}`)) {
        throw new Error(`Prérequis de projet invalide : ${sectionDir}`);
      }
      const sectionNotes = [...notes.values()].filter((note) => flatProjects
        ? path.dirname(note.filePath) === dir && path.basename(note.filePath).startsWith(`Projet ${sectionNumber} - `)
        : path.dirname(note.filePath) === sectionDir);
      const overview = sectionNotes.find((note) => path.basename(note.filePath).startsWith('00 - ')) ??
        sectionNotes.find((note) => /index des TP/i.test(note.filePath)) ??
        (projects ? sectionNotes.find((note) => /Cahier des charges\.md$/i.test(note.filePath)) ??
          sectionNotes.find((note) => !projectCorrection(note))
          : inlineExercises ? sectionNotes.find((note) => / - Cours\.md$/i.test(note.filePath)) : sectionNotes[0]);
      if (!overview) throw new Error(`Parcours introuvable : ${sectionDir}`);
      const chapterFiles = [...files.keys()].filter((file) =>
        file.startsWith(`${sectionDir}/`) && !isNote(file));
      const assetNote = {
        filePath: `${sectionDir}/Fichiers du parcours.md`,
        title: `Fichiers · ${stripNumber(path.basename(sectionDir))}`,
        contentMd: 'Téléchargez les fichiers en conservant les chemins et l’arborescence indiqués.',
      };
      if (chapterFiles.length) {
        assetAnnexes.push(withFiles(assetNote, sectionDir, files));
        for (const file of chapterFiles) chapterAssets.add(file);
      }
      const challenges = [];
      const prompts = inlineExercises
        ? new Map(sectionNotes.flatMap((note) => {
          const number = path.basename(note.filePath, '.md').match(tpNumber)?.[1];
          return number ? [[number, note]] : [];
        }))
        : numberedNotes(notes, sectionDir, chapterFolders, tpNumber);
      const solutions = inlineExercises
        ? new Map(sectionNotes.flatMap((note) => {
          const number = path.basename(note.filePath, '.md').match(correctionNumber)?.[1];
          return number ? [[number, note]] : [];
        }))
        : numberedNotes(notes, sectionDir, correctionFolders, correctionNumber);
      const courseIndex = sectionNotes.filter((note) => !inlineExercises ||
        (!tpNumber.test(path.basename(note.filePath, '.md')) && !correctionNumber.test(path.basename(note.filePath, '.md'))))
        .findIndex((note) => / - Cours\.md$/i.test(note.filePath));
      const orderedPrompts = [...prompts].sort(([a], [b]) => Number(a) - Number(b));
      for (const [index, [tpNumber, prompt]] of orderedPrompts.entries()) {
        const solution = solutions.get(tpNumber);
        if (!solution) throw new Error(`Corrigé introuvable : ${prompt.filePath}`);
        const tpId = `CH${sectionNumber}-TP${tpNumber}`;
        const assets = chapterFiles.filter((file) => path.basename(file).startsWith(`${tpId}-`));
        const code = (suffix) => {
          const match = assets.find((file) => path.basename(file, path.extname(file)) === `${tpId}-${suffix}`
            && starterExtensions?.includes(path.extname(file)));
          return starterExtensions ? requireContent(files.get(match), `${tpId}-${suffix}`) : '';
        };
        const stars = Number(tpNumber) >= 6 ? 3 : Number(tpNumber) >= 3 ? 2 : 1;
        const solutionCode = code('solution');
        challenges.push({
          id: tpId, language: exerciseLanguage, moduleId: id, sectionId,
          title: prompt.title.replace(/^.*?TP [\d.-]+\s*[—–-]\s*/i, ''),
          stars, xp: 20 + 15 * stars, sectionRefs: [`${sectionId}.${courseIndex >= 0 ? courseIndex + 1 : 1}`],
          pedagogicalRole: index < 2 ? 'core' : 'practice', sourcePath: prompt.filePath, solutionPath: solution.filePath,
          promptMd: prompt.contentMd, solutionMd: solution.contentMd,
          checklists: prompt.checklists, solutionChecklists: solution.checklists,
          starterCode: code('depart'), solutionCodes: solutionCode ? [solutionCode] : [],
          filesAnnexId: chapterFiles.length ? assetNote.filePath : undefined,
        });
        usedNotes.add(prompt.filePath);
        usedNotes.add(solution.filePath);
      }
      if (!projects && (!prompts.size || prompts.size !== solutions.size)) {
        throw new Error(`TP ou corrigés manquants dans ${sectionDir}`);
      }
      if (projects) {
        const solution = sectionNotes.find(projectCorrection);
        challenges.push({
          id: `PROJET-${sectionNumber}`, language: exerciseLanguage, moduleId: id, sectionId,
          ...(requiredModuleId && { requiredModuleId }),
          title: flatProjects ? overview.title : stripNumber(path.basename(sectionDir)), stars: 3, xp: 150, sectionRefs: [`${sectionId}.1`],
          sourcePath: overview.filePath, solutionPath: solution?.filePath,
          promptMd: overview.contentMd, solutionMd: solution?.contentMd ?? '',
          checklists: overview.checklists, solutionChecklists: solution?.checklists ?? [],
          starterCode: '', solutionCodes: [], project: true, pedagogicalRole: 'milestone',
          filesAnnexId: chapterFiles.length ? assetNote.filePath : undefined,
        });
      }
      exercises.push(...challenges);
      return {
        id: sectionId, moduleId: id, filePath: overview.filePath, title: overview.title,
        ...(requiredModuleId && { requiredModuleId }),
        overviewMd: '', checklists: [], roles: ['dev'], m8Priority: null,
        subsections: sectionNotes.filter((note) => !inlineExercises || (!prompts.has(path.basename(note.filePath, '.md').match(tpNumber)?.[1]) &&
          !solutions.has(path.basename(note.filePath, '.md').match(correctionNumber)?.[1]))).map((note, noteIndex) => {
          usedNotes.add(note.filePath);
          return {
            ...note, id: `${sectionId}.${noteIndex + 1}`,
            sectionId, moduleId: id, xp: XP.lesson,
            title: note === overview ? 'Parcours' : stripNumber(path.basename(note.filePath, '.md')),
            contentMd: note === overview && chapterFiles.length
              ? `${note.contentMd}\n\n[[/${withoutMd(assetNote.filePath)}|Télécharger les fichiers du parcours]]`
              : note.contentMd,
          };
        }),
        exerciseIds: challenges.map((ex) => ex.id),
      };
    });
    const shortTitle = stripNumber(dir);
    return {
      id, num, dir, shortTitle, fullTitle: shortTitle, tier, level: ['Débutant', 'Intermédiaire', 'Avancé'][tier - 1],
      masteryBonusXp: 100 + 50 * tier, prerequisites: projects && projectPrerequisites ? ['M1'] : index ? [`M${index}`] : [],
      estimatedHours: `${sections.length} ${projects ? 'projets' : 'chapitres'}`,
      readmePath: [...notes.keys()].find((file) => path.dirname(file) === dir && path.basename(file).startsWith('00 - ')) ??
        sections[0].filePath, sections,
    };
  });

  const annexes = [...notes.values()].filter((note) => !usedNotes.has(note.filePath))
    .map((note) => ({ id: note.filePath, ...note }));
  const resourceFiles = [...files].filter(([file]) => !isNote(file) && !chapterAssets.has(file));
  for (const folder of new Set(resourceFiles.map(([file]) => path.dirname(file)))) {
    const note = annexes.find((annex) => path.dirname(annex.filePath) === folder);
    const group = resourceFiles.filter(([file]) => path.dirname(file) === folder)
      .map(([file, text]) => ({ filePath: path.basename(file), text }));
    if (note) note.files = group;
    else annexes.push({
      id: path.join(folder, 'Fichiers.md'), filePath: path.join(folder, 'Fichiers.md'),
      title: `Fichiers · ${folder}`, contentMd: 'Téléchargez les fichiers du dossier.', files: group,
    });
  }
  annexes.push(...assetAnnexes);
  const subsections = modules.flatMap((mod) => mod.sections.flatMap((sec) => sec.subsections));
  const checklistFiles = [...notes.values()].filter((note) => note.checklists.length).length;
  return {
    ...course, xp: XP, modules, exercises, annexes, glossary: [], dockerNoteMd: '',
    maxTheoreticalXp: subsections.length * XP.lesson + checklistFiles * XP.checklist +
      exercises.reduce((sum, ex) => sum + ex.xp, 0) +
      modules.reduce((sum, mod) => sum + mod.masteryBonusXp + XP.perfectQuiz, 0),
    counts: {
      modules: modules.length, directories: directories.length,
      sections: modules.reduce((sum, mod) => sum + mod.sections.length, 0),
      subsections: subsections.length, exercises: exercises.length,
      checklistFiles, annexes: annexes.length, glossaryEntries: 0,
    },
  };
}
