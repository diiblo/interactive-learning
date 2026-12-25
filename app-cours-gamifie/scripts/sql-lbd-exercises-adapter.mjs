import fs from 'node:fs/promises';
import path from 'node:path';

const ADVENTURE_WORKS = 'AdventureWorks2025';
const LAB = 'LBD_GestionCommerciale';

// Entries with several destinations follow the atelier numbers in the chapter.
const SECTIONS = {
  1: ['1.2', '1.4', '1.4', '1.3'],
  2: '3.1',
  3: ['3.3', '3.1', '3.3', '3.3'],
  4: '3.2', 5: '3.2', 6: '3.2', 7: '3.1',
  8: ['3.4', '3.4', '3.5', '3.5', '3.5', '3.4', '3.5', '3.5'],
  9: '4.1', 10: '4.1', 11: '4.2', 12: '4.4',
  13: '4.6',
  14: '4.3', 15: '4.5',
  16: ['2.2', '2.3', '2.3', '2.2', '2.1', '2.2', '2.3'],
  17: ['2.2', '2.2', '2.3', '2.3', '2.3', '2.3', '2.3', '2.2'],
  18: '2.4',
  19: ['2.5', '2.5', '2.5', '2.5', '2.5', '2.6', '2.6', '2.5'],
  20: ['2.2', '2.2', '2.5', '2.3', '5.4', '5.4', '5.4', '5.4'],
  21: ['6.2', '6.2', '6.2', '6.1', '6.1', '6.2', '6.1', '6.1'],
  22: '5.1', 23: '5.2', 24: '5.5', 25: '5.6', 26: '5.3', 27: '5.7', 28: '5.8',
  29: ['2.2', '5.1', '2.2', '7.1', '5.1', '5.1', '5.1', '2.2'],
  30: ['7.4', '7.3', '7.1', '7.1', '7.6', '7.3', '7.5', '7.6'],
  31: '8.4',
  32: ['2.4', '2.4', '2.4', '2.4', '2.4', '2.4', '8.4', '8.5'],
};

const REVIEW_SECTIONS = ['1.2', '3.1', '3.3', '3.2', '3.2', '3.2', '3.1', '3.5', '4.1', '4.1', '4.2'];
const REVIEW_LABELS = [
  'Connexion, schéma et première lecture', 'Projection et alias', 'Tri et pagination',
  'Bornes et valeurs littérales', 'Priorité des opérateurs', 'Motifs, intervalles et valeurs manquantes',
  'Expressions sans modification des données', 'Agrégats et cardinalité', 'Cardinalité d’une jointure',
  'Comptage après jointure externe', 'Tester l’existence sans dupliquer les lignes',
];
const REVIEW_ANSWERS = {
  9: 'La jointure renvoie trois lignes pour cette commande. La clé de commande correspond à trois lignes de détail.',
  10: 'La jointure externe conserve une ligne pour la sous-catégorie seule. `COUNT(*)` compte cette ligne. `COUNT(p.ProductID)` ignore sa clé produit `NULL` et renvoie zéro.',
  11: '`EXISTS` teste si au moins une ligne de commande correspond à chaque produit. La requête externe conserve sa granularité d’une ligne par produit, même si plusieurs lignes de détail correspondent.',
};
const REVIEW_EXPLANATIONS = [
  'La connexion, la base active et le schéma identifient trois niveaux distincts. Le tri est une propriété de la requête.',
  'La projection décide quelles colonnes apparaissent dans le résultat. Un alias modifie leur libellé et une valeur NULL reste une absence de donnée.',
  'Le tri doit départager les ex æquo avant de limiter les lignes. La pagination applique ensuite un décalage sur cet ordre.',
  'Une colonne, une valeur littérale et un opérateur de comparaison jouent des rôles différents dans le prédicat. Le contenu de la base détermine quelles lignes y répondent.',
  'La priorité des opérateurs et la logique à trois valeurs définissent le résultat, même si l’optimiseur choisit un autre ordre d’évaluation.',
  'Les motifs et les intervalles définissent la portée du filtre. Traite explicitement les valeurs absentes et la dernière borne d’un intervalle de dates.',
  'Une expression dans SELECT calcule chaque cellule de sortie. Une conversion impossible ou une division sans dénominateur valide doit être représentée explicitement.',
  'WHERE filtre les lignes avant le regroupement. HAVING filtre les groupes après le calcul, et un ORDER BY stable définit les groupes retenus par TOP.',
  'La cardinalité du détail fixe la granularité du résultat. Identifie la clé de la commande et celle de sa ligne avant de compter.',
  'La colonne comptée doit représenter le côté facultatif de la jointure pour compter les correspondances plutôt que les lignes affichées.',
  'Ce cas relève d’un test de présence. Le nombre de lignes de détail n’entre pas dans le résultat attendu.',
];

function cleanMarkdown(markdown) {
  return markdown
    .replace(/^\uFEFF?---[ \t]*\n(?=[\w-]+:)[\s\S]*?\n---[ \t]*\n/, '')
    .replace(/^(?:> ?)*[ \t]*```dataview(?:js)?\b[^\n]*\n[\s\S]*?^(?:> ?)*[ \t]*```[ \t]*$/gim, '')
    .replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1')
    .trim();
}

function unquote(markdown, depth) {
  const prefix = new RegExp(`^(?:> ?){${depth}}`);
  return markdown.split('\n').map((line) => line.replace(prefix, '')).join('\n').trim();
}

function calloutBody(markdown, depth) {
  const prefix = new RegExp(`^(?:> ?){${depth}}`);
  return unquote(markdown.split('\n').slice(1).filter((line) => prefix.test(line)).join('\n'), depth);
}

function splitCorrection(correction, hint, checks) {
  const codeBlocks = [...correction.matchAll(/^```(?:sql|tsql)[ \t]*\n([\s\S]*?)^```[ \t]*$/gim)];
  const solutionSql = codeBlocks.map((code) => code[1].trim()).join('\n');
  const explanationMarker = /^\*\*Pourquoi(?: cela fonctionne)?\s*:\*\*\s*/im;
  const marker = correction.match(explanationMarker);
  const lastCode = codeBlocks.at(-1);
  const end = lastCode ? lastCode.index + lastCode[0].length : 0;
  if (marker && marker.index >= end) {
    return {
      solutionMd: correction.slice(0, marker.index).trim() || correction,
      solutionSql,
      explanationMd: correction.slice(marker.index + marker[0].length).trim(),
    };
  }
  if (lastCode && correction.slice(end).trim()) {
    return { solutionMd: correction.slice(0, end).trim(), solutionSql, explanationMd: correction.slice(end).trim() };
  }
  return { solutionMd: correction.trim(), solutionSql, explanationMd: checks || hint };
}

function progressiveHints(nativeHint, checks, solutionSql, solutionMd, sectionId) {
  const tables = [...new Set([...solutionSql.matchAll(/\b(?:FROM|JOIN)\s+((?:\w+\.)\w+)/gi)].map((match) => match[1]))];
  const direction = tables.length
    ? `Repère d’abord ce que représente une ligne dans ${tables.map((table) => `\`${table}\``).join(', ')} et dans le résultat attendu.`
    : `Relis le §${sectionId} et identifie la règle à appliquer avant de formuler ta réponse.`;
  const scaffold = solutionSql
    ? solutionSql.replace(/\b(SELECT|FROM|JOIN|WHERE|GROUP BY|HAVING|ORDER BY|CREATE|DECLARE|SET|RETURN|INSERT|UPDATE|DELETE|VALUES|WITH|OVER|BEGIN|EXEC)\b/gi, '____')
    : solutionMd.split(/(?<=[.!?])\s+/)[0].replace(/`[^`]+`/g, '____');
  return [direction, nativeHint || checks || 'Justifie chaque réponse à partir du résultat ou de la règle SQL en jeu.', scaffold];
}

function exerciseNode({ chapter, number, title, prompt, hint, correction, file, review }) {
  const destinations = SECTIONS[chapter];
  const sectionId = review ? REVIEW_SECTIONS[chapter - 1]
    : typeof destinations === 'string' ? destinations : destinations?.[number - 1];
  const moduleId = `M${sectionId?.split('.')[0]}`;
  const id = `lbd-${String(chapter).padStart(2, '0')}-${review ? 'bilan' : number}`;
  const checks = prompt.split('\n').find((line) =>
    /^\*\*(?:Vérification|Contrôles|Tests|Résultat (?:attendu|et contrôles))/i.test(line)) ?? '';
  const { solutionMd, solutionSql, explanationMd } = splitCorrection(correction, hint, checks);
  const targetDatabase = chapter <= 16 ? ADVENTURE_WORKS : LAB;
  const stars = review ? 2 : number <= 2 ? 1 : number <= 5 ? 2 : 3;
  const readOnly = !review && chapter <= 15 && Boolean(solutionSql);
  const executableSql = readOnly
    ? solutionSql.replace(/^\s*USE\s+\[?AdventureWorks2025\]?\s*;?[ \t]*$/gim, '').trim()
    : solutionSql;

  if (![sectionId, title, prompt, solutionMd, explanationMd].every(Boolean)) {
    throw new Error(`Exercice Vault LBD incomplet : ${file} (${id}).`);
  }

  return {
    id, moduleId, sectionId, title, stars,
    xp: [20, 35, 55][stars - 1],
    source: 'vault-lbd', pedagogicalRole: 'practice', targetDatabase, sourcePath: `SQL Server/${file}`, language: 'sql',
    exerciseClass: readOnly ? 'B' : solutionSql ? 'D' : 'A',
    ordered: readOnly && /\bORDER BY\b/i.test(executableSql),
    readOnly, manualReview: !readOnly,
    promptMd: prompt,
    starterSql: `-- ${title}\n`,
    solutionMd, solutionSql: executableSql, explanationMd,
    sectionRefs: [`§${sectionId}`], nativeHint: hint || null,
    hints: progressiveHints(hint, checks, executableSql, solutionMd, sectionId),
  };
}

function extractAteliers(markdown, chapter, file) {
  // The early chapters nest tip/success in the question. Later chapters put
  // those callouts alongside it, beneath an atelier heading.
  return [...markdown.matchAll(/^> \[!question\]-? Atelier (?:(\d+)\.)?(\d+)\s+—\s+(.+)$/gm)].map((match) => {
    const [, chapterInTitle, number, title] = match;
    const tail = markdown.slice(match.index + match[0].length);
    const block = tail.split(/^(?:#{1,3} |\s*> \[!question\])/m, 1)[0].trim();
    const [prompt, tip, success] = block.split(/(?=^(?:> ?){1,2}\[!(?:tip|success)\])/m);
    const depth = tip?.startsWith('> >') ? 2 : 1;
    if ((chapterInTitle && Number(chapterInTitle) !== chapter) || !tip || !success) {
      throw new Error(`Atelier Vault LBD incomplet : ${file} (${title}).`);
    }
    return exerciseNode({
      chapter, number: Number(number), title, file,
      prompt: unquote(prompt, 1),
      hint: calloutBody(tip, depth),
      correction: calloutBody(success, depth),
    });
  });
}

function extractReview(markdown, chapter, file) {
  if (!REVIEW_SECTIONS[chapter - 1]) return [];
  const sections = markdown.split(/^## /m).slice(1);
  const paired = sections.find((section) => /^> \[!success\]- Réponses\b/m.test(section));
  const section = paired ?? sections.find((part) => part.startsWith('Défi de compréhension\n'));
  if (!section) return [];

  const [before, success] = section.split(/(?=^> \[!success\])/m);
  const lines = before.trim().split('\n').slice(1);
  const questions = lines.filter((line) => /^\d+\. /.test(line));
  const prompt = questions.length ? questions.join('\n') :
    lines.filter((line) => line.trim() && (line.startsWith('**') || !paired)).join('\n');
  const answer = success ? calloutBody(success, 1) : REVIEW_ANSWERS[chapter];
  return [exerciseNode({
    chapter, number: 0, review: true, file, title: REVIEW_LABELS[chapter - 1], prompt,
    hint: 'Reprends les exemples du chapitre et justifie chaque réponse par une règle SQL ou une observation.',
    correction: `${answer}\n\n**Pourquoi :** ${REVIEW_EXPLANATIONS[chapter - 1]}`,
  })];
}

export async function buildSqlLbdExercises(root) {
  const folders = (await fs.readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && /^0[1-5] - /.test(entry.name))
    .map((entry) => entry.name).sort();
  const exercises = [];
  const chapters = new Set();

  for (const folder of folders) {
    const files = (await fs.readdir(path.join(root, folder))).filter((file) => /^Chapitre \d{2} - .+\.md$/.test(file)).sort();
    for (const file of files) {
      const chapter = Number(file.slice(9, 11));
      const sourcePath = `${folder}/${file}`;
      const markdown = cleanMarkdown((await fs.readFile(path.join(root, sourcePath), 'utf8')).replace(/\r\n/g, '\n'));
      const ateliers = extractAteliers(markdown, chapter, sourcePath);
      if (!ateliers.length || chapters.has(chapter)) throw new Error(`Chapitre Vault LBD inattendu : ${file}.`);
      chapters.add(chapter);
      exercises.push(...ateliers, ...extractReview(markdown, chapter, sourcePath));
    }
  }

  if (chapters.size !== Object.keys(SECTIONS).length ||
      new Set(exercises.map(({ id }) => id)).size !== exercises.length) {
    throw new Error('Les chapitres ou identifiants des exercices Vault LBD sont incomplets.');
  }
  return exercises.sort((a, b) => a.stars - b.stars);
}

const PROJECT_SECTIONS = [
  '3.3', '3.2', '3.5', '4.1', '4.2', '4.4', '4.3', '4.5',
  '2.2', '2.4', '2.6', '2.3', '6.2',
  '5.1', '5.2', '5.5', '5.6', '5.3', '5.7', '5.8',
  '7.3', '7.6', '8.4', '8.5',
];

// Zero-based column positions for each result set in the eight SELECT corrections.
const PROJECT_SORT_KEYS = [
  [[3, 0], [0], [0]],
  [[4, 0], [0], [0], [0]],
  [[], [], [1, 0], [0], [1, 0]],
  [[0], [0], [0], [2, 0]],
  [[0], [0], [], [], [], [0], [2, 0]],
  [[0], [0], [0], [0]],
  [[0], [0], [0], [0], []],
  [[2, 0], [0, 3], [0, 2, 1], [0, 2, 1]],
];

// From step 09 onward the notes reference complete scripts and often show only an excerpt.
const PROJECT_SCRIPTS = {
  9: [31, 32, 34], 10: [33, 35], 11: [39], 12: [42], 13: [44],
  14: [47], 15: [51], 16: [53], 17: [56], 18: [60], 19: [63], 20: [65],
  21: [70], 22: [72, 74], 23: [78], 24: [80, 81, 82],
  final: [72, 73, 74, 75, 78, 79, 80, 81, 82, 83],
};

const sqlFence = (sql) => `\`\`\`sql\n${sql}\n\`\`\``;

function extractProjectNote(markdown, file) {
  const heading = markdown.match(/^# (.+)$/m);
  if (!heading) throw new Error(`Titre de projet introuvable : ${file}.`);
  const [, title] = heading;
  const callouts = {};
  const prompt = markdown
    .slice(heading.index + heading[0].length)
    .replace(/^(?:> ?)?\[\[[^\]\n]+\]\](?: · \[\[[^\]\n]+\]\])*[ \t]*$/gm, '')
    .replace(/^- \[[ xX]\][^\n]*#suivi-[^\n]*$/gm, '')
    .replace(/^> \[!(info|question|tip|success)\]-?[^\n]*\n?((?:^>[^\n]*\n?)*)/gm, (_, kind, content) => {
      const body = unquote(content, 1);
      if (kind === 'info' || kind === 'question') return body ? `${body}\n\n` : '';
      callouts[kind] = body;
      return '';
    });
  return {
    title,
    promptMd: cleanMarkdown(prompt),
    nativeHint: cleanMarkdown(callouts.tip ?? ''),
    correction: cleanMarkdown(callouts.success ?? ''),
  };
}

function projectHints(nativeHint, solutionSql, solutionMd, sectionId) {
  const levels = nativeHint.split(/^\*\*\d+\.\*\*\s*/m).map((part) => part.trim()).filter(Boolean);
  if (levels.length >= 3) return [levels[0], levels[1], levels.slice(2).join('\n\n')];
  const [direction, structure, scaffold] = progressiveHints(nativeHint, '', solutionSql, solutionMd, sectionId);
  return [direction, structure, sqlFence(scaffold)];
}

export async function buildSqlLbdProjects(root) {
  const stepsFolder = '07 - Projet fil rouge';
  const finalFolder = '08 - Projet final';
  const sqlFolder = '09 - Ressources et laboratoires/SQL';
  const [steps, finals, scriptNames] = await Promise.all(
    [stepsFolder, finalFolder, sqlFolder].map((folder) => fs.readdir(path.join(root, folder))),
  );
  const stepFiles = steps.filter((file) => /^Étape \d{2} - .+\.md$/.test(file)).sort();
  const finalFiles = finals.filter((file) => /^Projet final - .+\.md$/.test(file));
  if (stepFiles.length !== PROJECT_SECTIONS.length ||
      stepFiles.some((file, index) => Number(file.slice(6, 8)) !== index + 1) ||
      finalFiles.length !== 1) {
    throw new Error('Le fil rouge doit comporter les étapes 01 à 24 et un projet final.');
  }

  const notes = [...stepFiles.map((file) => `${stepsFolder}/${file}`), `${finalFolder}/${finalFiles[0]}`];
  return Promise.all(notes.map(async (file, index) => {
    const number = index + 1;
    const final = index === PROJECT_SECTIONS.length;
    const sectionId = final ? '8.5' : PROJECT_SECTIONS[index];
    const readOnly = number <= 8;
    const { title, promptMd, nativeHint, correction } = extractProjectNote(
      (await fs.readFile(path.join(root, file), 'utf8')).replace(/\r\n/g, '\n'),
      file,
    );
    const inline = splitCorrection(correction, '', '');
    const scripts = await Promise.all((PROJECT_SCRIPTS[final ? 'final' : number] ?? []).map(async (id) => {
      const names = scriptNames.filter((name) => name.startsWith(`${id} - `) && name.endsWith('.sql'));
      if (names.length !== 1) throw new Error(`Script ${id} introuvable ou ambigu pour ${file}.`);
      const sql = (await fs.readFile(path.join(root, sqlFolder, names[0]), 'utf8')).trim();
      if (!sql) throw new Error(`Script SQL vide : ${names[0]}.`);
      return { name: names[0], sql };
    }));
    const solutionSql = readOnly
      ? inline.solutionSql.replace(/^[ \t]*USE\s+\[?AdventureWorks2025\]?\s*;?[ \t]*$/gim, '').trim()
      : scripts.map(({ sql }) => sql).join('\nGO\n');
    const scriptBlocks = scripts.map(({ name, sql }) => `**${name}**\n\n${sqlFence(sql)}`);
    const solutionMd = readOnly ? inline.solutionMd : [
      ...scriptBlocks,
      ...(inline.solutionSql ? [`**Extrait commenté de la fiche**\n\n${inline.solutionMd}`] : []),
    ].join('\n\n');
    const explanationMd = readOnly ? inline.explanationMd
      : correction.replace(/^\`\`\`(?:sql|tsql)[ \t]*\n[\s\S]*?^\`\`\`[ \t]*$/gim, '').trim();
    const hints = projectHints(nativeHint, scripts.at(-1)?.sql ?? solutionSql, solutionMd, sectionId);
    if (![title, promptMd, nativeHint, solutionMd, solutionSql, explanationMd, ...hints].every(Boolean)) {
      throw new Error(`Étape du projet incomplète : ${file}.`);
    }

    return {
      id: final ? 'fil-rouge-final' : `fil-rouge-${String(number).padStart(2, '0')}`,
      moduleId: `M${sectionId.split('.')[0]}`, sectionId, title,
      stars: readOnly ? 2 : 3, xp: readOnly ? 35 : 55,
      source: 'fil-rouge', pedagogicalRole: 'milestone', sourcePath: `SQL Server/${file}`, language: 'sql',
      targetDatabase: readOnly ? ADVENTURE_WORKS : LAB,
      exerciseClass: readOnly ? 'B' : 'D',
      ordered: readOnly, sortKeysByResult: PROJECT_SORT_KEYS[index], readOnly, manualReview: !readOnly,
      promptMd, starterSql: `-- ${title}\n`,
      solutionMd, solutionSql, explanationMd, sectionRefs: [`§${sectionId}`], nativeHint, hints,
    };
  }));
}
