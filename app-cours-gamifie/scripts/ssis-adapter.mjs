import fs from 'node:fs/promises';
import path from 'node:path';

const SSIS_MODULES = [
  { id: 'M1', num: 1, dir: '01 - Fondamentaux et premiers packages', shortTitle: 'Fondamentaux et premiers packages', level: 'Débutant', tier: 1, masteryBonusXp: 150, prerequisites: [], estimatedHours: '8–10 h' },
  { id: 'M2', num: 2, dir: '02 - Transformations et qualité des données', shortTitle: 'Transformations et qualité des données', level: 'Débutant–Intermédiaire', tier: 1, masteryBonusXp: 150, prerequisites: ['M1'], estimatedHours: '10–12 h' },
  { id: 'M3', num: 3, dir: '03 - Automatisation et orchestration', shortTitle: 'Automatisation et orchestration', level: 'Intermédiaire', tier: 2, masteryBonusXp: 200, prerequisites: ['M2'], estimatedHours: '9–11 h' },
  { id: 'M4', num: 4, dir: '04 - Fiabilité, déploiement et exploitation', shortTitle: 'Fiabilité, déploiement et exploitation', level: 'Avancé', tier: 3, masteryBonusXp: 200, prerequisites: ['M3'], estimatedHours: '9–11 h' },
  { id: 'M5', num: 5, dir: '05 - Data Warehouse et pratiques avancées', shortTitle: 'Data Warehouse et pratiques avancées', level: 'Avancé', tier: 3, masteryBonusXp: 200, prerequisites: ['M4'], estimatedHours: '8–10 h' },
  { id: 'M6', num: 6, dir: '06 - Projets et défis', shortTitle: 'Projets guidés SSIS', level: 'Projets progressifs', tier: 3, masteryBonusXp: 200, prerequisites: ['M1'], estimatedHours: '10–14 h' },
];

const PROJECT_REQUIRED_MODULE = ['M1', 'M2', 'M3', 'M4', 'M5'];

function stripYaml(md) {
  return md.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n)?/, '');
}

function stripDataview(md) {
  return md.replace(/^(?:>\s?)*```dataview(?:js)?[\s\S]*?```\s*$/gim, '');
}

function cleanTagsAndNav(md) {
  return stripDataview(stripYaml(md))
    .replace(/#suivi-[\w-]+/g, '')
    .replace(/\s*✅\s*\d{4}-\d{2}-\d{2}/g, '')
    // Strip top/bottom navigation-only wikilink bars that may point to excluded Lot-1 files
    .replace(/^\*\*Suite\s*:\*\*.*$/gm, '')
    .replace(/^\*\*Après avoir cherché\s*:\*\*.*$/gm, '')
    .replace(/^\[\[Accueil\|Accueil\]\].*$/gm, '')
    .replace(/^\[\[Chapitre \d+[^\]]*\]\]\s*·.*$/gm, '')
    // Flatten any remaining [[Target|Label]] or [[Target]] to clean readable text so zero broken wikilinks exist
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractChecklists(md, fileRelPath) {
  const items = [];
  let inFence = false;
  for (const line of md.split('\n')) {
    if (/^\s*(?:>\s?)*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const m = !inFence && line.match(/^\s*-\s*\[([ xX])\]\s+(.+)$/);
    if (m) {
      items.push({ id: `${fileRelPath}#chk-${items.length}`, text: m[2].trim() });
    }
  }
  return items;
}

function unquote(block) {
  return block
    .split('\n')
    .map((line) => line.replace(/^>\s?/, ''))
    .join('\n')
    .trim();
}

function extractInlineAteliers(rawMd, moduleId, sectionId, fileRelPath) {
  const cleaned = stripDataview(stripYaml(rawMd));
  const lines = cleaned.split('\n');
  const exercises = [];
  const lessonLines = [];

  let i = 0;
  while (i < lines.length) {
    const m = lines[i].match(/^>\s*\[!question\]-?\s*Atelier\s+([\d.]+)\s*[—–-]\s*(.+)$/);
    if (!m) {
      lessonLines.push(lines[i]);
      i++;
      continue;
    }
    const numId = m[1].replace(/\./g, '-');
    const title = m[2].trim();
    const qBlock = [];
    i++;
    while (i < lines.length && (lines[i].startsWith('>') || lines[i].trim() === '')) {
      if (lines[i].trim() === '' && (i + 1 >= lines.length || !lines[i + 1].startsWith('>'))) break;
      qBlock.push(lines[i]);
      i++;
    }

    const body = unquote(qBlock.join('\n'));
    const tipMatch = body.match(/>\s*\[!tip\]-?[^\n]*\n([\s\S]*?)(?=>\s*\[!success\]|$)/);
    const solMatch = body.match(/>\s*\[!success\]-?[^\n]*\n([\s\S]*)$/);

    const promptRaw = body.split(/>\s*\[!(?:tip|success)\]/)[0].trim();
    const tipText = tipMatch ? cleanTagsAndNav(unquote(tipMatch[1])) : '';
    const solRaw = solMatch ? unquote(solMatch[1]) : '';
    const solParts = solRaw.split(/\*\*Pourquoi cette solution\s*:\*\*/i);
    const solutionMd = cleanTagsAndNav(solParts[0] || solRaw || 'Vérifie la cohérence du flux ETL et des contrôles attendus.');
    const explanationMd = cleanTagsAndNav(solParts[1] || 'Relie chaque composant SSIS à son rôle exact dans le pipeline ETL.');
    const promptMd = cleanTagsAndNav(promptRaw);

    const idx = exercises.length;
    const stars = idx === 0 ? 1 : idx === 1 ? 2 : 3;
    const role = idx < 2 ? 'core' : 'practice';
    const sqlBlocks = [...solutionMd.matchAll(/```sql\s*([\s\S]*?)```/gi)].map((x) => x[1].trim());

    exercises.push({
      id: `SSIS-AT-${numId}`,
      language: 'ssis',
      moduleId,
      sectionId,
      title: `Atelier ${m[1]} — ${title}`,
      stars,
      xp: stars === 1 ? 40 : stars === 2 ? 75 : 120,
      pedagogicalRole: role,
      promptMd,
      solutionMd,
      explanationMd,
      starterCode: `-- Notes, expressions SSIS ou requêtes de contrôle pour Atelier ${m[1]}\n`,
      solutionCodes: sqlBlocks,
      sectionRefs: [`§${sectionId}`],
      hints: [
        tipText || `Relis les notions clés de la section ${sectionId} avant de formuler ta réponse.`,
        'Distingue bien le Control Flow (orchestration) du Data Flow (traitement des lignes) et les contrôles de qualité.',
        solutionMd.split('\n')[0] || 'Compare étape par étape avec le corrigé officiel.',
      ],
      sourcePath: fileRelPath,
    });
  }

  return {
    lessonMd: cleanTagsAndNav(lessonLines.join('\n')),
    exercises,
  };
}

async function listDirSafe(dirPath) {
  try {
    return await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return [];
  }
}

export async function buildSsisManifest(vaultRoot) {
  const modules = [];
  const exercises = [];
  const annexes = [];
  let checklistFilesCount = 0;

  // 1. Learning Modules M1..M5 (v3 chapter subfolders only — ignores Lot-1 root duplicates)
  for (const meta of SSIS_MODULES.slice(0, 5)) {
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
      const rawLesson = await fs.readFile(path.join(chPath, lessonFile.name), 'utf8');
      const secId = `${meta.num}.${chNum}`;
      const subId = `${secId}.1`;
      const cleanTitle = chDir.name.replace(/^\d{2}\s*-\s*/, '').trim();

      const ateliersDir = path.join(chPath, 'Ateliers');
      const corrigesDir = path.join(chPath, 'Corrigés');
      const atelierFiles = (await listDirSafe(ateliersDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      const corrigeFiles = (await listDirSafe(corrigesDir))
        .filter((f) => f.isFile() && f.name.endsWith('.md'))
        .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

      let lessonMd = '';
      const secExerciseIds = [];

      if (atelierFiles.length > 0) {
        lessonMd = cleanTagsAndNav(rawLesson);
        for (let idx = 0; idx < atelierFiles.length; idx++) {
          const af = atelierFiles[idx];
          const aRel = path.posix.join(meta.dir, chDir.name, 'Ateliers', af.name);
          const aRaw = await fs.readFile(path.join(ateliersDir, af.name), 'utf8');
          const codeMatch = af.name.match(/Atelier\s+(\d+-\d+)/i);
          const code = codeMatch ? codeMatch[1] : `${String(chNum).padStart(2, '0')}-${String(idx + 1).padStart(2, '0')}`;
          const cf = corrigeFiles.find((c) => c.name.includes(code)) || corrigeFiles[idx];
          const cRaw = cf ? await fs.readFile(path.join(corrigesDir, cf.name), 'utf8') : '';

          const hintMatch = aRaw.match(/<details>[\s\S]*?<\/summary>\s*([\s\S]*?)<\/details>/i);
          const nativeHint = hintMatch ? cleanTagsAndNav(hintMatch[1]) : '';
          const promptMd = cleanTagsAndNav(aRaw.replace(/<details>[\s\S]*?<\/details>/gi, ''));
          const solutionMd = cleanTagsAndNav(cRaw) || 'Vérifie la configuration du composant SSIS et le contrôle SQL des données chargées.';
          const sqlBlocks = [...solutionMd.matchAll(/```sql\s*([\s\S]*?)```/gi)].map((x) => x[1].trim());
          const exTitle = af.name.replace(/\.md$/i, '').replace(/^Atelier\s+[\d-]+\s*-\s*/i, '').trim();
          const stars = idx === 0 ? 1 : idx === 1 ? 2 : 3;
          const role = idx < 2 ? 'core' : 'practice';
          const exId = `SSIS-AT-${code}`;

          exercises.push({
            id: exId,
            language: 'ssis',
            moduleId: meta.id,
            sectionId: secId,
            title: `Atelier ${code} — ${exTitle}`,
            stars,
            xp: stars === 1 ? 40 : stars === 2 ? 75 : 120,
            pedagogicalRole: role,
            promptMd,
            solutionMd,
            explanationMd: `Consolidation pratique de la section ${secId} (${cleanTitle}).`,
            starterCode: `-- Notes, configuration SSIS ou requête SQL de vérification (${code})\n`,
            solutionCodes: sqlBlocks,
            sectionRefs: [`§${secId}`],
            hints: [
              nativeHint || `Relis le chapitre ${chNum} (${cleanTitle}) pour identifier le bon composant SSIS.`,
              'Vérifie le niveau (Control Flow vs Data Flow), les types de données et le test de contrôle SQL.',
              solutionMd.split('\n').find((l) => l.trim() && !l.startsWith('#')) || 'Compare avec le corrigé détaillé.',
            ],
            sourcePath: aRel,
          });
          secExerciseIds.push(exId);
        }
      } else {
        const extracted = extractInlineAteliers(rawLesson, meta.id, secId, relLessonPath);
        lessonMd = extracted.lessonMd;
        for (const ex of extracted.exercises) {
          exercises.push(ex);
          secExerciseIds.push(ex.id);
        }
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
            xp: 15,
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

  // 2. Progressive Projects Module M6 (06 - Projets et défis/01 - Projets guidés)
  const m6Meta = SSIS_MODULES[5];
  const projDir = path.join(vaultRoot, m6Meta.dir, '01 - Projets guidés');
  const projCorrDir = path.join(vaultRoot, m6Meta.dir, '02 - Corrigés des projets');
  const projFiles = (await listDirSafe(projDir))
    .filter((f) => f.isFile() && f.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  const projCorrFiles = (await listDirSafe(projCorrDir))
    .filter((f) => f.isFile() && f.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));

  const m6Sections = [];
  for (let idx = 0; idx < projFiles.length; idx++) {
    const pf = projFiles[idx];
    const pRel = path.posix.join(m6Meta.dir, '01 - Projets guidés', pf.name);
    const pRaw = await fs.readFile(path.join(projDir, pf.name), 'utf8');
    const pMd = cleanTagsAndNav(pRaw);
    const numStr = String(idx + 1).padStart(2, '0');
    const cf = projCorrFiles.find((c) => c.name.includes(`Projet ${numStr}`));
    const cRaw = cf ? await fs.readFile(path.join(projCorrDir, cf.name), 'utf8') : '';
    const title = pf.name.replace(/\.md$/i, '').replace(/^Projet\s+\d+\s*-\s*/i, '').trim();
    const secId = `6.${idx + 1}`;
    const subId = `${secId}.1`;
    const reqMod = PROJECT_REQUIRED_MODULE[idx] || 'M5';
    const exId = `SSIS-PROJET-${numStr}`;
    const chk = extractChecklists(pMd, pRel);
    if (chk.length > 0) checklistFilesCount++;

    const solutionMd = cleanTagsAndNav(cRaw) ||
      `Recette de validation du Projet ${numStr} : vérifier l'ensemble des conditions de réussite listées dans l'énoncé (volume importé, idempotence sur relance, gestion d'incident et contrôle SQL dans SSIS_Lab).`;
    const sqlBlocks = [...(pMd + '\n' + solutionMd).matchAll(/```sql\s*([\s\S]*?)```/gi)].map((x) => x[1].trim());

    exercises.push({
      id: exId,
      language: 'ssis',
      moduleId: 'M6',
      sectionId: secId,
      requiredModuleId: reqMod,
      title: `Projet ${numStr} — ${title}`,
      stars: 3,
      xp: 120,
      pedagogicalRole: 'milestone',
      project: true,
      promptMd: pMd,
      solutionMd,
      explanationMd: `Jalon de synthèse SSIS débloqué après la maîtrise de ${reqMod}.`,
      starterCode: `-- Notes de livraison et requêtes de contrôle SQL pour Projet ${numStr}\n`,
      solutionCodes: sqlBlocks,
      sectionRefs: [`§${secId}`],
      hints: [
        `Ce projet consolide les acquis de ${reqMod}. Commence par vérifier le schéma cible dans SSIS_Lab.`,
        'Teste toujours deux exécutions consécutives (idempotence) et un scénario d’incident volontaire.',
        'Consigne tes preuves de contrôle SQL avant de valider le jalon.',
      ],
      sourcePath: pRel,
    });

    m6Sections.push({
      id: secId,
      moduleId: 'M6',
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
          moduleId: 'M6',
          title: `Projet ${numStr} — ${title}`,
          filePath: pRel,
          xp: 15,
          contentMd: pMd,
          checklists: chk,
        },
      ],
      exerciseIds: [exId],
    });
  }

  modules.push({
    ...m6Meta,
    fullTitle: `${m6Meta.id} — ${m6Meta.shortTitle}`,
    readmePath: `${m6Meta.dir}/README.md`,
    sections: m6Sections,
  });

  // 3. Annexes & v3 Root Guides
  const rootDocs = ['Accueil.md', 'Programme.md', 'Guide du laboratoire.md', 'À propos de la formation.md'];
  for (const name of rootDocs) {
    try {
      const raw = await fs.readFile(path.join(vaultRoot, name), 'utf8');
      annexes.push({
        id: name.replace(/\.md$/i, ''),
        title: name.replace(/\.md$/i, ''),
        filePath: name,
        contentMd: cleanTagsAndNav(raw),
      });
    } catch {}
  }

  for (const refDir of ['07 - Ressources', '08 - Références et annexes']) {
    const abs = path.join(vaultRoot, refDir);
    const items = await listDirSafe(abs);
    for (const item of items.sort((a, b) => a.name.localeCompare(b.name, 'fr'))) {
      if (!item.isFile() || !item.name.endsWith('.md')) continue;
      const rel = path.posix.join(refDir, item.name);
      const raw = await fs.readFile(path.join(abs, item.name), 'utf8');
      annexes.push({
        id: rel,
        title: item.name.replace(/\.md$/i, ''),
        filePath: rel,
        contentMd: cleanTagsAndNav(raw),
      });
    }
  }

  const totalSections = modules.reduce((acc, m) => acc + m.sections.length, 0);
  const totalSubsections = modules.reduce(
    (acc, m) => acc + m.sections.reduce((sAcc, s) => sAcc + s.subsections.length, 0),
    0
  );
  const maxTheoreticalXp =
    totalSubsections * 15 +
    checklistFilesCount * 20 +
    modules.length * 125 +
    exercises.filter((e) => e.pedagogicalRole === 'core' || e.pedagogicalRole === 'milestone').reduce((a, e) => a + e.xp, 0) +
    modules.reduce((a, m) => a + m.masteryBonusXp, 0);

  return {
    courseId: 'ssis',
    title: 'SSIS — SQL Server Integration Services',
    targetVersion: 'SQL Server 2022/2025 + SSIS',
    coreDurationLabel: '~45–60 h (30 chapitres + 5 projets)',
    fullDurationLabel: 'Tous les ateliers et projets guidés',
    maxTheoreticalXp,
    counts: {
      modules: modules.length,
      directories: 8,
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
