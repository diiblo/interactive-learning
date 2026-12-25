import fs from 'node:fs/promises';
import path from 'node:path';

const FRANCAIS_100J_MODULES = [
  { id: 'M1', num: 1, dir: '01 - Accords nominaux et sujet-verbe', shortTitle: 'Accords nominaux & sujet-verbe', level: 'Fondations', tier: 1, masteryBonusXp: 150, prerequisites: [], estimatedHours: '4–5 h' },
  { id: 'M2', num: 2, dir: '02 - Temps simples, modes et orthographe verbale', shortTitle: 'Temps simples & orthographe verbale', level: 'Fondations', tier: 1, masteryBonusXp: 200, prerequisites: ['M1'], estimatedHours: '5–6 h' },
  { id: 'M3', num: 3, dir: '03 - Familles irrégulières, participes et concordance', shortTitle: 'Irréguliers, participes & concordance', level: 'Intermédiaire', tier: 2, masteryBonusXp: 225, prerequisites: ['M2'], estimatedHours: '5–6 h' },
  { id: 'M4', num: 4, dir: '04 - Homophones, syntaxe, accords particuliers et typographie', shortTitle: 'Homophones, syntaxe & typographie', level: 'Avancé', tier: 3, masteryBonusXp: 250, prerequisites: ['M3'], estimatedHours: '6–8 h' },
  { id: 'M5', num: 5, dir: '05 - Projets de relecture zéro faute', shortTitle: 'Projets zéro faute', level: 'Projets progressifs', tier: 3, masteryBonusXp: 250, prerequisites: ['M1'], estimatedHours: '4–5 h' },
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

export async function buildFrancais100jManifest(vaultRoot) {
  const modules = [];
  const exercises = [];
  const annexes = [];
  let checklistFilesCount = 0;

  const expectedChapters = { M1: [1, 2], M2: [3, 4], M3: [5, 6], M4: [7, 8, 9, 10] };

  for (const meta of FRANCAIS_100J_MODULES.slice(0, 4)) {
    const modDir = path.join(vaultRoot, meta.dir);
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
        const explanationMd = (solParts[1] || `Consolidation orthographique et grammaticale du chapitre ${chNum} (${cleanTitle}).`).trim();
        const exTitle = af.name.replace(/\.md$/i, '').replace(/^Atelier\s+[\d-]+\s*-\s*/i, '').trim();
        const stars = idx === 0 ? 1 : idx === 1 ? 2 : 3;
        const role = idx < 2 ? 'core' : 'practice';
        const exId = `FR100-AT-${code}`;

        exercises.push({
          id: exId,
          language: 'francais-100j',
          moduleId: meta.id,
          sectionId: secId,
          title: `Atelier ${code} — ${exTitle}`,
          stars,
          xp: stars === 1 ? 50 : stars === 2 ? 80 : 120,
          pedagogicalRole: role,
          promptMd,
          solutionMd,
          explanationMd,
          starterCode: `# Réponses et justifications pour Atelier ${code}\n`,
          solutionCodes: [],
          sectionRefs: [`§${secId}`],
          hints: [
            nativeHint || `Relis le chapitre ${chNum} (${cleanTitle}) pour vérifier la règle applicable.`,
            'Repère la classe grammaticale et le donneur d’accord avant d’écrire.',
            solutionMd.split('\n').find((l) => l.trim() && !l.startsWith('#')) || 'Compare chaque correction avec le corrigé commenté.',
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
  const m5Meta = FRANCAIS_100J_MODULES[4];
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
    const exId = `FR100-PROJET-${numStr}`;
    const chk = extractChecklists(pMd, pRel);
    if (chk.length > 0) checklistFilesCount++;

    exercises.push({
      id: exId,
      language: 'francais-100j',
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
      explanationMd: `Atelier de relecture éditoriale débloqué après la maîtrise de ${reqMod}.`,
      starterCode: `# Version corrigée et justifications pour Projet ${numStr}\n`,
      solutionCodes: [],
      sectionRefs: [`§${secId}`],
      hints: [
        `Ce projet consolide les règles acquises jusqu'à ${reqMod}. Relis phrase par phrase en vérifiant d'abord les accords.`,
        'Justifie chaque correction par sa règle grammaticale plutôt que par intuition.',
        'Effectue une seconde passe dédiée aux pièges orthographiques et homophones.',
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
  const maxTheoreticalXp =
    totalSubsections * 20 +
    checklistFilesCount * 20 +
    modules.length * 125 +
    exercises.reduce((a, e) => a + e.xp, 0) +
    modules.reduce((a, m) => a + m.masteryBonusXp, 0);

  return {
    courseId: 'francais-100j',
    xp: { lesson: 20, checklist: 20, quiz: 100, perfectQuiz: 125 },
    title: '100 jours pour ne plus faire de fautes — Bénédicte Gaillard',
    targetVersion: 'Bénédicte Gaillard · Grammaire, Orthographe, Conjugaison',
    coreDurationLabel: '10 chapitres (100 jours) + 4 projets de relecture',
    fullDurationLabel: 'Tous les ateliers et projets zéro faute',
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
