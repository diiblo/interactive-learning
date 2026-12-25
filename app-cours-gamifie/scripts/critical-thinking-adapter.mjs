import fs from 'node:fs/promises';
import path from 'node:path';

const CRITICAL_THINKING_MODULES = [
  { id: 'M1', num: 1, dir: '01 - Fondations de la pensée critique', shortTitle: 'Fondations de la pensée critique', level: 'Fondations', tier: 1, masteryBonusXp: 150, prerequisites: [], estimatedHours: '3–4 h' },
  { id: 'M2', num: 2, dir: "02 - Médias, tromperie et science", shortTitle: 'Médias, tromperie et science', level: 'Fondations', tier: 1, masteryBonusXp: 200, prerequisites: ['M1'], estimatedHours: '4–5 h' },
  { id: 'M3', num: 3, dir: '03 - La méthode socratique', shortTitle: 'Méthode socratique', level: 'Intermédiaire', tier: 2, masteryBonusXp: 225, prerequisites: ['M2'], estimatedHours: '4–5 h' },
  { id: 'M4', num: 4, dir: "04 - L'art du questionnement socratique", shortTitle: 'Questionnement socratique', level: 'Avancé', tier: 3, masteryBonusXp: 200, prerequisites: ['M3'], estimatedHours: '4–5 h' },
  { id: 'M5', num: 5, dir: '05 - Projets pensée critique et questionnement', shortTitle: 'Projets de pensée critique', level: 'Projets progressifs', tier: 3, masteryBonusXp: 250, prerequisites: ['M1'], estimatedHours: '4–5 h' },
];

const PROJECT_REQUIRED_MODULE = ['M1', 'M2', 'M3', 'M4'];

function extractChecklists(md, fileRelPath) {
  const items = [];
  let inFence = false;
  for (const line of md.split('\n')) {
    if (/^\s*(?:>\s?)*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const m = !inFence && line.match(/^\s*-\s*\[([ xX])\]\s+(.+)$/);
    if (m) items.push({ id: `${fileRelPath}#chk-${items.length}`, text: m[2].trim() });
  }
  return items;
}

async function listDirSafe(dirPath) {
  try {
    return await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return [];
  }
}

export async function buildCriticalThinkingManifest(vaultRoot) {
  const modules = [];
  const exercises = [];
  const annexes = [];
  let checklistFilesCount = 0;

  for (const meta of CRITICAL_THINKING_MODULES.slice(0, 4)) {
    const modDir = path.join(vaultRoot, meta.dir);
    const expectedChapters = { M1: [1, 2, 3], M2: [4, 5, 6], M3: [7, 8, 9], M4: [10, 11, 12] };
    const entries = (await listDirSafe(modDir))
      .filter((e) => e.isDirectory() && /^\d{2}\s*-\s*/.test(e.name) && expectedChapters[meta.id].includes(Number(e.name.slice(0, 2))))
      .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

    const sections = [];
    for (const chDir of entries) {
      const chNum = Number(chDir.name.slice(0, 2));
      const chPath = path.join(modDir, chDir.name);
      const chFiles = await listDirSafe(chPath);
      const lessonFile = chFiles.find((f) => f.isFile() && f.name.endsWith('.md') && /^Chapitre\s+\d+/i.test(f.name));
      if (!lessonFile) continue;

      const relLessonPath = path.posix.join(meta.dir, chDir.name, lessonFile.name);
      const lessonMd = (await fs.readFile(path.join(chPath, lessonFile.name), 'utf8')).trim().replace(/\]\(\.\.\.\)/g, ']');
      const secId = `${meta.num}.${chNum}`;
      const subId = `${secId}.1`;
      const cleanTitle = chDir.name.replace(/^\d{2}\s*-\s*/, '').trim();

      const ateliersDir = path.join(chPath, 'Ateliers');
      const corrigesDir = path.join(chPath, 'Corrigés');
      const atelierFiles = (await listDirSafe(ateliersDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md') && /^Atelier\s+\d+-\d+/i.test(f.name))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      const corrigeFiles = (await listDirSafe(corrigesDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

      if (atelierFiles.length < 3) throw new Error(`Trois ateliers requis : ${chPath}`);
      const secExerciseIds = [];
      for (let idx = 0; idx < Math.min(atelierFiles.length, 3); idx++) {
        const af = atelierFiles[idx];
        const aRel = path.posix.join(meta.dir, chDir.name, 'Ateliers', af.name);
        const aRaw = await fs.readFile(path.join(ateliersDir, af.name), 'utf8');
        const codeMatch = af.name.match(/Atelier\s+(\d+-\d+)/i);
        const code = codeMatch ? codeMatch[1] : `${String(chNum).padStart(2, '0')}-${String(idx + 1).padStart(2, '0')}`;
        const cf = corrigeFiles.find((c) => c.name.includes(code)) || corrigeFiles[idx];
        if (!cf) throw new Error(`Corrigé manquant : ${aRel}`);
        const cRaw = await fs.readFile(path.join(corrigesDir, cf.name), 'utf8');

        const hintMatch = aRaw.match(/<details>[\s\S]*?<\/summary>\s*([\s\S]*?)<\/details>/i);
        const nativeHint = hintMatch ? hintMatch[1].trim() : '';
        const promptMd = aRaw.replace(/<details>[\s\S]*?<\/details>/gi, '').trim();
        const solParts = cRaw.split(/\*\*Pourquoi cette solution\s*:\*\*/i);
        const solutionMd = (solParts[0] || cRaw).trim();
        const explanationMd = (solParts[1] || `Consolidation pratique du chapitre ${chNum} (${cleanTitle}).`).trim();
        const exTitle = af.name.replace(/\.md$/i, '').replace(/^Atelier\s+[\d-]+\s*-\s*/i, '').trim();
        const stars = idx === 0 ? 1 : idx === 1 ? 2 : 3;
        const role = idx < 2 ? 'core' : 'practice';
        const exId = `CRIT-AT-${code}`;

        exercises.push({
          id: exId,
          language: 'critical-thinking',
          moduleId: meta.id,
          sectionId: secId,
          title: `Atelier ${code} — ${exTitle}`,
          stars,
          xp: stars === 1 ? 50 : stars === 2 ? 80 : 120,
          pedagogicalRole: role,
          promptMd,
          solutionMd,
          explanationMd,
          starterCode: `# Analyse critique et questionnement socratique pour Atelier ${code}\n`,
          solutionCodes: [],
          sectionRefs: [`§${secId}`],
          hints: [
            nativeHint || `Relis le chapitre ${chNum} (${cleanTitle}) pour préparer ton analyse.`,
            'Identifie la question, les présupposés et les preuves pertinentes.',
            solutionMd.split('\n').find((l) => l.trim() && !l.startsWith('#')) || 'Compare étape par étape avec le corrigé officiel.',
          ],
          sourcePath: aRel,
        });
        secExerciseIds.push(exId);
      }

      const chk = extractChecklists(lessonMd, relLessonPath);
      if (chk.length > 0) checklistFilesCount++;

      sections.push({
        id: secId,
        moduleId: meta.id,
        title: `Chapitre ${String(chNum).padStart(2, '0')} — ${cleanTitle}`,
        filePath: relLessonPath,
        overviewMd: lessonMd,
        checklists: chk,
        roles: ['dev', 'analyst', 'dba'],
        m8Priority: null,
        subsections: [
          {
            id: subId,
            sectionId: secId,
            moduleId: meta.id,
            title: cleanTitle,
            filePath: relLessonPath,
            xp: 20,
            contentMd: lessonMd,
            checklists: chk,
          },
        ],
        exerciseIds: secExerciseIds,
      });
    }

    if (sections.length !== expectedChapters[meta.id].length) throw new Error(`Chapitres incomplets : ${meta.dir}`);
    modules.push({
      ...meta,
      fullTitle: `${meta.id} — ${meta.shortTitle}`,
      readmePath: `${meta.dir}/README.md`,
      sections,
    });
  }

  // M5 Capstones
  const m5Meta = CRITICAL_THINKING_MODULES[4];
  const projDir = path.join(vaultRoot, m5Meta.dir);
  const projCorrDir = path.join(projDir, 'Corrigés');
  const projFiles = (await listDirSafe(projDir))
    .filter((f) => f.isFile() && /^Projet\s+0[1-4]\b.*\.md$/i.test(f.name))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  const projCorrFiles = (await listDirSafe(projCorrDir))
    .filter((f) => f.isFile() && f.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

  const m5Sections = [];
  for (let idx = 0; idx < projFiles.length; idx++) {
    const pf = projFiles[idx];
    const pRel = path.posix.join(m5Meta.dir, pf.name);
    const pMd = (await fs.readFile(path.join(projDir, pf.name), 'utf8')).trim();
    const numStr = String(idx + 1).padStart(2, '0');
    const cf = projCorrFiles.find((c) => c.name.includes(`Projet ${numStr}`));
    if (!cf) throw new Error(`Corrigé manquant : ${pRel}`);
    const cMd = (await fs.readFile(path.join(projCorrDir, cf.name), 'utf8')).trim();
    const title = pf.name.replace(/\.md$/i, '').replace(/^Projet\s+\d+\s*-\s*/i, '').trim();
    const secId = `5.${idx + 1}`;
    const subId = `${secId}.1`;
    const reqMod = PROJECT_REQUIRED_MODULE[idx] || 'M4';
    const exId = `CRIT-PROJET-${numStr}`;
    const chk = extractChecklists(pMd, pRel);
    if (chk.length > 0) checklistFilesCount++;

    exercises.push({
      id: exId,
      language: 'critical-thinking',
      moduleId: 'M5',
      sectionId: secId,
      requiredModuleId: reqMod,
      title: `Projet ${numStr} — ${title}`,
      stars: 3,
      xp: 150,
      pedagogicalRole: 'milestone',
      project: true,
      promptMd: pMd,
      solutionMd: cMd,
      explanationMd: `Projet de pensée critique débloqué après la maîtrise de ${reqMod}.`,
      starterCode: `# Analyse critique et questionnement socratique pour Projet ${numStr}\n`,
      solutionCodes: [],
      sectionRefs: [`§${secId}`],
      hints: [
        `Ce projet consolide les acquis jusqu'à ${reqMod}. Commence par clarifier la question et les preuves disponibles.`,
        'Formule des questions ouvertes et examine les réponses.',
        'Vérifie que ta conclusion découle des raisons examinées.',
      ],
      sourcePath: pRel,
    });

    m5Sections.push({
      id: secId,
      moduleId: 'M5',
      requiredModuleId: reqMod,
      title: `Projet ${numStr} — ${title}`,
      filePath: pRel,
      overviewMd: pMd,
      checklists: chk,
      roles: ['dev', 'analyst', 'dba'],
      m8Priority: null,
      subsections: [
        {
          id: subId,
          sectionId: secId,
          moduleId: 'M5',
          title: `Projet ${numStr} — ${title}`,
          filePath: pRel,
          xp: 20,
          contentMd: pMd,
          checklists: chk,
        },
      ],
      exerciseIds: [exId],
    });
  }

  if (m5Sections.length !== 4) throw new Error(`Quatre projets requis : ${projDir}`);
  modules.push({
    ...m5Meta,
    fullTitle: `${m5Meta.id} — ${m5Meta.shortTitle}`,
    readmePath: `${m5Meta.dir}/README.md`,
    sections: m5Sections,
  });

  try {
    const accueil = (await fs.readFile(path.join(vaultRoot, '00 - Accueil.md'), 'utf8')).trim();
    annexes.push({ id: '00-accueil', title: 'Présentation & Méthode', filePath: '00 - Accueil.md', contentMd: accueil });
  } catch {}

  const annexDir = path.join(vaultRoot, '06 - Annexes et checklists');
  for (const item of (await listDirSafe(annexDir)).sort((a, b) => a.name.localeCompare(b.name, 'fr'))) {
    if (!item.isFile() || !item.name.endsWith('.md')) continue;
    const rel = path.posix.join('06 - Annexes et checklists', item.name);
    const md = (await fs.readFile(path.join(annexDir, item.name), 'utf8')).trim();
    const chk = extractChecklists(md, rel);
    if (chk.length > 0) checklistFilesCount++;
    annexes.push({
      id: rel,
      title: item.name.replace(/\.md$/i, '').replace(/^\d{2}\s*-\s*/, ''),
      filePath: rel,
      contentMd: md,
      checklists: chk,
    });
  }

  const totalSections = modules.reduce((acc, m) => acc + m.sections.length, 0);
  const totalSubsections = modules.reduce((acc, m) => acc + m.sections.reduce((sAcc, s) => sAcc + s.subsections.length, 0), 0);
  if (totalSections !== 16 || exercises.length !== 40 ||
      exercises.filter((exercise) => exercise.pedagogicalRole === 'core').length !== 24 ||
      exercises.filter((exercise) => exercise.pedagogicalRole === 'practice').length !== 12 ||
      exercises.filter((exercise) => exercise.pedagogicalRole === 'milestone').length !== 4) {
    throw new Error('Parcours Pensée Critique incomplet : 16 sections et 40 exercices requis.');
  }

  const maxTheoreticalXp =
    totalSubsections * 20 +
    checklistFilesCount * 20 +
    modules.length * 125 +
    exercises.reduce((a, e) => a + e.xp, 0) +
    modules.reduce((a, m) => a + m.masteryBonusXp, 0);

  return {
    courseId: 'critical-thinking',
    xp: { lesson: 20, checklist: 20, quiz: 100, perfectQuiz: 125 },
    title: 'Pensée Critique & Questionnement Socratique — Thinknetic',
    targetVersion: 'Thinknetic · Pensée critique et méthode socratique',
    coreDurationLabel: '12 chapitres + 4 projets de pensée critique',
    fullDurationLabel: 'Tous les ateliers et projets de pensée critique',
    maxTheoreticalXp,
    counts: {
      modules: modules.length,
      directories: 6,
      sections: totalSections,
      subsections: totalSubsections,
      exercises: exercises.length,
      checklistFiles: checklistFilesCount,
      annexes: annexes.length,
      glossaryEntries: 0,
    },
    modules,
    exercises,
    annexes,
    glossary: [],
    dockerNoteMd: '',
  };
}
