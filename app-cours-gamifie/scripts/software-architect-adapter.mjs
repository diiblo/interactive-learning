import fs from 'node:fs/promises';
import path from 'node:path';

const ARCHITECT_MODULES = [
  { id: 'M1', num: 1, dir: '01 - Software Architect Capability Model', shortTitle: 'Modèle de capacités', level: 'Fondations', tier: 1, masteryBonusXp: 150, prerequisites: [], estimatedHours: '3–4 h' },
  { id: 'M2', num: 2, dir: '02 - Software Architecture Career Planning', shortTitle: 'Carrière & auto-évaluation', level: 'Intermédiaire', tier: 1, masteryBonusXp: 200, prerequisites: ['M1'], estimatedHours: '8–10 h' },
  { id: 'M3', num: 3, dir: '03 - Software Architecture Toolbox', shortTitle: 'Boîte à outils d’architecture (MSAC)', level: 'Avancé', tier: 2, masteryBonusXp: 225, prerequisites: ['M2'], estimatedHours: '10–12 h' },
  { id: 'M4', num: 4, dir: '04 - Architecture Interview Preparation', shortTitle: 'Préparation aux entretiens', level: 'Avancé', tier: 3, masteryBonusXp: 200, prerequisites: ['M3'], estimatedHours: '6–8 h' },
  { id: 'M5', num: 5, dir: '05 - Architecture and Interview Capstones', shortTitle: 'Projets de synthèse', level: 'Projets progressifs', tier: 3, masteryBonusXp: 250, prerequisites: ['M1'], estimatedHours: '6–8 h' },
];

const CHAPTER_TITLES_FR = {
  1: 'Modèle de capacités de l’architecte logiciel',
  2: 'Types d’architectes logiciels',
  3: 'Planification de carrière de l’architecte logiciel',
  4: 'Auto-évaluation de l’architecte logiciel',
  5: 'Mobiliser ses talents innés',
  6: 'Construction de l’environnement d’architecture',
  7: 'Construction structurelle multidimensionnelle (MSAC)',
  8: 'Préparer un entretien d’architecture',
  9: 'Questions d’entretien d’architecture logicielle',
};

const PROJECT_TITLES_FR = {
  '01': 'Modèle personnel de capacités d’architecte logiciel',
  '02': 'Feuille de route de carrière et auto-évaluation 360°',
  '03': 'Conception d’architecture multidimensionnelle (Environnement & MSAC)',
  '04': 'Dossier complet d’entretien blanc d’architecte logiciel',
};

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

export async function buildSoftwareArchitectManifest(vaultRoot) {
  const modules = [];
  const exercises = [];
  const annexes = [];
  let checklistFilesCount = 0;

  for (const meta of ARCHITECT_MODULES.slice(0, 4)) {
    const modDir = path.join(vaultRoot, meta.dir);
    const entries = (await listDirSafe(modDir))
      .filter((e) => e.isDirectory() && /^\d{2}\s*-\s*/.test(e.name))
      .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

    const sections = [];
    for (const chDir of entries) {
      const chNum = Number(chDir.name.slice(0, 2));
      const chPath = path.join(modDir, chDir.name);
      const chFiles = await listDirSafe(chPath);
      const lessonFile = chFiles.find((f) => f.isFile() && f.name.endsWith('.md') && /^Chapitre\s+\d+/i.test(f.name));
      if (!lessonFile) continue;

      const relLessonPath = path.posix.join(meta.dir, chDir.name, lessonFile.name);
      const lessonMd = (await fs.readFile(path.join(chPath, lessonFile.name), 'utf8')).trim();
      const secId = `${meta.num}.${chNum}`;
      const subId = `${secId}.1`;
      const cleanTitle = CHAPTER_TITLES_FR[chNum] || chDir.name.replace(/^\d{2}\s*-\s*/, '').trim();

      const ateliersDir = path.join(chPath, 'Ateliers');
      const corrigesDir = path.join(chPath, 'Corrigés');
      const atelierFiles = (await listDirSafe(ateliersDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      const corrigeFiles = (await listDirSafe(corrigesDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

      const secExerciseIds = [];
      for (let idx = 0; idx < atelierFiles.length; idx++) {
        const af = atelierFiles[idx];
        const aRel = path.posix.join(meta.dir, chDir.name, 'Ateliers', af.name);
        const aRaw = await fs.readFile(path.join(ateliersDir, af.name), 'utf8');
        const codeMatch = af.name.match(/Atelier\s+(\d+-\d+)/i);
        const code = codeMatch ? codeMatch[1] : `${String(chNum).padStart(2, '0')}-${String(idx + 1).padStart(2, '0')}`;
        const cf = corrigeFiles.find((c) => c.name.includes(code)) || corrigeFiles[idx];
        const cRaw = cf ? await fs.readFile(path.join(corrigesDir, cf.name), 'utf8') : '';

        const hintMatch = aRaw.match(/<details>[\s\S]*?<\/summary>\s*([\s\S]*?)<\/details>/i);
        const nativeHint = hintMatch ? hintMatch[1].trim() : '';
        const promptMd = aRaw.replace(/<details>[\s\S]*?<\/details>/gi, '').trim();
        const solParts = cRaw.split(/\*\*Pourquoi cette solution\s*:\*\*/i);
        const solutionMd = (solParts[0] || cRaw).trim();
        const explanationMd = (solParts[1] || `Consolidation pratique du chapitre ${chNum} (${cleanTitle}).`).trim();
        const exTitle = af.name.replace(/\.md$/i, '').replace(/^Atelier\s+[\d-]+\s*-\s*/i, '').trim();
        const stars = idx === 0 ? 1 : idx === 1 ? 2 : 3;
        const role = idx < 2 ? 'core' : 'practice';
        const exId = `ARCH-AT-${code}`;

        exercises.push({
          id: exId,
          language: 'software-architect',
          moduleId: meta.id,
          sectionId: secId,
          title: `Atelier ${code} — ${exTitle}`,
          stars,
          xp: stars === 1 ? 50 : stars === 2 ? 80 : 120,
          pedagogicalRole: role,
          promptMd,
          solutionMd,
          explanationMd,
          starterCode: `# Architecture notes, ADR & trade-offs pour Atelier ${code}\n`,
          solutionCodes: [],
          sectionRefs: [`§${secId}`],
          hints: [
            nativeHint || `Relis le chapitre ${chNum} (${cleanTitle}) pour mobiliser le bon modèle d'architecture.`,
            'Relie toujours tes décisions techniques aux exigences métier, NFR et trade-offs mesurables.',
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

    modules.push({
      ...meta,
      fullTitle: `${meta.id} — ${meta.shortTitle}`,
      readmePath: `${meta.dir}/README.md`,
      sections,
    });
  }

  // M5 Capstones
  const m5Meta = ARCHITECT_MODULES[4];
  const projDir = path.join(vaultRoot, m5Meta.dir);
  const projCorrDir = path.join(projDir, 'Corrigés');
  const projFiles = (await listDirSafe(projDir))
    .filter((f) => f.isFile() && f.name.endsWith('.md'))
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
    const cMd = cf ? (await fs.readFile(path.join(projCorrDir, cf.name), 'utf8')).trim() : '';
    const rawTitle = pf.name.replace(/\.md$/i, '').replace(/^Projet\s+\d+\s*-\s*/i, '').trim();
    const title = PROJECT_TITLES_FR[numStr] || rawTitle;
    const secId = `5.${idx + 1}`;
    const subId = `${secId}.1`;
    const reqMod = PROJECT_REQUIRED_MODULE[idx] || 'M4';
    const exId = `ARCH-PROJET-${numStr}`;
    const chk = extractChecklists(pMd, pRel);
    if (chk.length > 0) checklistFilesCount++;

    exercises.push({
      id: exId,
      language: 'software-architect',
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
      explanationMd: `Capstone d'architecture logicielle débloqué après la maîtrise de ${reqMod}.`,
      starterCode: `# Dossier d'architecture, ADR et synthèse pour Projet ${numStr}\n`,
      solutionCodes: [],
      sectionRefs: [`§${secId}`],
      hints: [
        `Ce capstone consolide les acquis jusqu'à ${reqMod}. Commence par clarifier les contraintes métier et NFR.`,
        'Présente toujours au moins 2 options crédibles et leurs compromis (trade-offs) avant de conclure.',
        'Vérifie que ta proposition reste réaliste pour la taille d’équipe et le budget donnés.',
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
  const maxTheoreticalXp =
    totalSubsections * 20 +
    checklistFilesCount * 20 +
    modules.length * 125 +
    exercises.reduce((a, e) => a + e.xp, 0) +
    modules.reduce((a, m) => a + m.masteryBonusXp, 0);

  return {
    courseId: 'software-architect',
    xp: { lesson: 20, checklist: 20, quiz: 100, perfectQuiz: 125 },
    title: 'Software Architect (Michael Bell)',
    targetVersion: 'Wiley 2023 · Capability Model, MSAC & Interviews',
    coreDurationLabel: '~30–40 h (9 chapitres + 4 capstones)',
    fullDurationLabel: 'Tous les ateliers et capstones d’architecture',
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
