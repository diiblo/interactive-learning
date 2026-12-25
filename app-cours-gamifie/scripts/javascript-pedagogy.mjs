const guidedPractice = (text) => text
  .replace(/TP 01 à 06/g, 'TP 01 et 02 essentiels')
  .replace(/\b(?:les |mes )?(?:six|6) TP(?= dans l’ordre| de ce chapitre| (?:\*\*)?sans | et comparé| dans un dossier|\.$)/gim, 'les deux TP essentiels')
  .replace(/TP 0[34] et 06/g, 'TP 01 et 02')
  .replace(/le TP 06|le dernier atelier/g, 'le TP 02')
  .replace(/^(- \[ \] )(?=(?:\[\[\/[^\n]*?\|)?TP 0[3-6](?:\s|\]))/gm, '$1Entraînement facultatif · ')
  .replace(/^\| (0[3-6]) \|(?=[^\n]*\/TP\/)/gm, '| $1 (facultatif) |');

const timerSetup = `## Préparer les ateliers sur les timers

Une promesse représente un résultat qui arrivera plus tard. Le constructeur \`new Promise\` exécute immédiatement la fonction qu’on lui donne. Appeler \`resolve(valeur)\` depuis le callback du timer rend cette valeur disponible à \`.then\`. Pour signaler une entrée invalide, \`Promise.reject(erreur)\` crée une promesse rejetée.

\`\`\`js
const mesure = new Promise((resolve) => {
  setTimeout(() => resolve(42), 0);
});
mesure.then((valeur) => console.log(valeur));
\`\`\`

Dans les fichiers \`.cjs\` de ces ateliers, \`module.exports = { nomDeLaFonction }\` rend une fonction accessible au fichier de test, qui la charge avec \`require\`. L’export se place après la définition de la fonction. Un bloc \`if (require.main === module)\` s’exécute uniquement quand on lance ce fichier directement avec Node.js.`;

// Les projets complets du coffre exigent respectivement M2, M3, M4 et M5.
const projectStages = [
  {
    scope: 'Gestion de tâches en mémoire, dans un script exécuté avec Node.js.',
    mission: 'Écris un script qui ajoute des tâches, les marque terminées et affiche le nombre de tâches restantes. Chaque tâche est un objet avec un identifiant numérique, un titre et un état booléen.',
    plan: 'Crée un tableau de tâches dans `tasklite.js`. Écris une fonction pour ajouter un titre et une autre pour terminer une tâche par son identifiant. Utilise une boucle pour afficher les tâches restantes. Exécute plusieurs scénarios avec `node tasklite.js`.',
    checks: ['Après deux ajouts, les identifiants sont différents.', 'Terminer la deuxième tâche laisse la première active.', 'Un identifiant inconnu laisse le tableau intact.'],
    solution: 'Attribue un compteur croissant à chaque tâche lors de l’ajout. Pour terminer une tâche, parcours le tableau et compare `tache.id === id`. À la première correspondance, affecte `true` à `tache.faite` et renvoie `true`. À la fin de la boucle, renvoie `false`. Utilise une seconde boucle pour compter les tâches dont `faite` vaut `false`.',
  },
  {
    scope: 'Catalogue de livres local avec formulaire et rendu DOM.',
    mission: 'Crée une page qui affiche un catalogue fourni sous forme de tableau, recherche par titre et ajoute un livre depuis un formulaire. Le jeu initial doit contenir au moins trois livres.',
    plan: 'Relie `catalogue.js` à `index.html` avec `defer`. Isole le filtre dans une fonction. À chaque saisie ou ajout, recalcule les résultats et reconstruis la liste avec `createElement` et `textContent`.',
    checks: ['Chercher une partie d’un titre retrouve le livre voulu.', 'Effacer la recherche restaure la liste complète.', 'Un titre vide affiche un message et laisse la liste intacte.'],
    solution: 'Normalise le texte recherché avec `trim()` et `toLowerCase()`, puis applique `filter` au tableau original. Sur `submit`, appelle `preventDefault()`, valide le titre et ajoute le livre au tableau. Relance le rendu à partir du filtre courant. Affecte les titres à `textContent` pour qu’ils soient affichés comme du texte.',
  },
  {
    scope: 'Tableau à trois colonnes alimenté par un chargement asynchrone.',
    mission: 'Construis un tableau « À faire », « En cours », « Terminé ». Charge un jeu initial de cartes depuis un fichier JSON local et permets de déplacer chaque carte vers la colonne suivante.',
    plan: 'Prépare `cartes.json` puis ouvre la page depuis le serveur local utilisé dans les TP DOM. Fais lire le fichier à une fonction `async` avec `fetch`. Sépare le chargement, le changement de statut et le rendu. Annonce le chargement et traite l’échec de la requête.',
    checks: ['Les cartes du JSON apparaissent dans la bonne colonne.', 'Une carte peut changer de colonne par son identifiant, sans doublon.', 'Un fichier absent déclenche un message visible et laisse la page utilisable.'],
    solution: 'Attends la réponse `fetch`, contrôle `response.ok`, puis attends `response.json()`. Représente chaque colonne par une valeur de statut. Lors d’un clic, cherche la carte par identifiant, change son statut et relance le rendu, qui groupe les cartes avec `filter`. Affiche un état d’erreur dans `catch`.',
  },
  {
    scope: 'Suivi de projets en modules ES, avec dépôt en mémoire et tests métier.',
    mission: 'Construis une page qui ajoute un projet, change son état et filtre les projets actifs. Le service métier doit pouvoir être vérifié indépendamment de la page.',
    plan: 'Définis un dépôt en mémoire dans `depot.mjs` et passe-le au service dans `projets.mjs`. Le service valide les titres et décide des transitions autorisées. Branche la page sur le service. Lance `node --test` sur un fichier `projets.test.mjs` qui utilise un dépôt vide à chaque test.',
    checks: ['Un titre blanc est refusé et le dépôt reste vide.', 'Le service permet de terminer un projet existant.', 'Le filtre des projets actifs masque les projets terminés sans effacer leurs données.'],
    solution: 'Fais retourner au dépôt des copies des objets stockés. Le service vérifie le titre avant de créer le projet et applique le changement d’état par identifiant. Le filtre des actifs est une fonction pure. Teste le résultat et l’état du dépôt avec `node:test` et `node:assert/strict`, puis vérifie la page au navigateur.',
  },
];

function alignProjectStage(manifest, section, stage) {
  const project = manifest.exercises.find((exercise) => exercise.id === section.exerciseIds[0]);
  const assets = manifest.annexes.find((annex) => annex.id === project.filesAnnexId);
  const removedChecklists = section.subsections.filter((note) => note.checklists.length).length;
  manifest.counts.checklistFiles -= removedChecklists;
  manifest.maxTheoreticalXp -= removedChecklists * manifest.xp.checklist;
  for (const note of section.subsections) {
    assets.files.push({ filePath: `Version complète/${note.filePath.split('/').at(-1)}`, text: note.contentMd });
  }
  assets.title = `Version complète · ${project.title}`;
  assets.contentMd = `Le projet complet s’appuie sur les acquis de M${Number(section.requiredModuleId.slice(1)) + 1}. Les documents et les fichiers de départ et de solution sont disponibles ci-dessous.`;

  const brief = `# ${project.title}\n\n${stage.scope}\n\n${stage.mission}`;
  const checks = stage.checks.map((text) => `- ${text}`).join('\n');
  const lessons = [
    ['Parcours', brief],
    ['Plan de travail', `# Plan de travail\n\n${stage.plan}`],
    ['Vérification', `# Vérification\n\n${checks}`],
    ['Bilan', '# Bilan\n\nChoisis un exemple qui a échoué au premier essai. Note le résultat observé, la correction que tu as testée et le prochain cas que tu vérifieras.'],
    ['Limites', '# Limites\n\nRelance ton travail avec des données différentes. Repère ce qui doit rester fiable et ce qui dépend du jeu de données initial.'],
    ['Livrable', '# Livrable\n\nConserve ton code et les étapes pour reproduire la recette. Indique, pour chaque scénario, le résultat attendu et le résultat observé.'],
  ];
  section.subsections.forEach((note, i) => {
    [note.title, note.contentMd] = lessons[i];
    note.checklists = [];
  });
  project.promptMd = `${brief}\n\n## Mise en œuvre\n\n${stage.plan}\n\n## Critères de réussite\n\n${checks}`;
  project.solutionMd = `## Corrigé commenté\n\n${stage.solution}`;
  project.checklists = [];
  project.solutionChecklists = [];
  delete project.filesAnnexId;
}

export function alignJavascriptGuidance(manifest) {
  const lessons = manifest.modules.slice(0, -1).flatMap((mod) => mod.sections.flatMap((section) => section.subsections));
  const guide = manifest.annexes.find((annex) => annex.filePath === '03 - Guide de travail.md');
  for (const note of [...lessons, ...(guide ? [guide] : [])]) {
    note.contentMd = guidedPractice(note.contentMd);
    note.checklists = note.checklists.map((item) => ({ ...item, text: guidedPractice(`- [ ] ${item.text}`).slice(6) }));
    if (note.sectionId === '3.13' && note.title === 'Cours') note.contentMd += `\n\n${timerSetup}`;
  }
  const projects = manifest.modules.at(-1);
  projectStages.forEach((stage, i) => alignProjectStage(manifest, projects.sections[i], stage));
  const projectIndex = manifest.annexes.find((annex) => annex.filePath === projects.readmePath);
  const projectList = projects.sections.map((section, i) =>
    `${i + 1}. [[/${section.filePath}|${section.title}]] · ${section.requiredModuleId} · ${projectStages[i]?.scope ?? 'Application complète avec Node.js et SQLite.'}`,
  ).join('\n');
  projectIndex.contentMd = `# Les cinq projets JavaScript\n\n${projectList}\n\nLes versions complètes des quatre premiers projets sont disponibles dans les ressources du cours.`;
  const programme = manifest.annexes.find((annex) => annex.filePath === '02 - Programme.md');
  programme.contentMd = programme.contentMd.replace(/^## Projets \(jalons\)[\s\S]*$/m, `## Projets (jalons)\n\n${projectList}`);
  return manifest;
}
