import { buildVault30Manifest } from './vault30-adapter.mjs';

// Quote Builder needs forms and DI, Product Manager needs migrations,
// TimeFlow needs Identity and ownership, and both final projects need testing and delivery.
const projectPrerequisites = ['M2', 'M3', 'M4', 'M5', 'M5'];
const projectResources = { QuoteBuilder: 'M2', ProductManager: 'M3', TimeFlow: 'M4', TeamDesk: 'M5' };
const hintSection = /^## Indice[^\n]*\n([\s\S]*?)(?=^#{1,2} |(?![\s\S]))/m;
const preparation = {
  'CH03-TP01': ['1.2.1', 'Si BlazorLab n’existe pas encore, crée et compile le projet en suivant l’exemple du chapitre 02.'],
  'CH05-TP01': ['1.3.1', 'Si la page Parcours n’existe pas encore, crée une page minimale à la route `/parcours` comme dans le chapitre 03.'],
  'CH14-TP01': ['3.13.1', 'Vérifie le thème, les imports et les services Radzen avec l’exemple du chapitre 13 avant de créer la grille.'],
  'CH18-TP01': ['3.17.1', 'Reprends les entités, le contexte et la configuration de développement de l’exemple du chapitre 17 si ton laboratoire n’est pas encore configuré.'],
  'CH19-TP02': ['3.17.1', 'Si tu travailles en mémoire, reprends les catégories Logiciel et Matériel présentées au chapitre 17.'],
  'CH23-TP02': ['4.23.1', 'Si tu n’as pas encore de service de temps, utilise le service minimal présenté dans le cours avec une opération de démonstration.'],
  'CH26-TP02': ['4.22.1', 'Tu peux utiliser IdentityLab et un jeu de saisies fictives associé à deux comptes de test.'],
};

export async function buildBlazorManifest(root) {
  const manifest = await buildVault30Manifest(root, {
    courseId: 'blazor', provider: 'dotnet-blazor-csharp', title: 'Blazor Web Apps',
    targetVersion: 'Blazor Web App · .NET 10',
    coreDurationLabel: '30 chapitres et cinq projets', fullDurationLabel: 'Tous les TP et projets',
    exerciseLanguage: 'blazor', projectPrerequisites,
  });

  for (const mod of manifest.modules.slice(0, -1)) {
    for (const section of mod.sections) {
      const lesson = section.subsections[0];
      lesson.contentMd = lesson.contentMd
        .replace(/^## (?:Ateliers à réaliser|Ateliers progressifs|Les six ateliers du chapitre|\d+\. Six ateliers du chapitre)\s*\n(?=\s*- \[\[)/gmi,
          '## Mise en pratique\n\nCommence par les deux ateliers essentiels affichés sous cette leçon. Les exercices complémentaires approfondissent le chapitre.\n\n')
        .replace(/^\s*- \[\[\/[^\n]*\/01 - Ateliers\/[^\n]*\n/gm, '')
        .replace(/les six (ateliers|exercices|TP)/gi, 'les deux $1 essentiels')
        .replace(/\*\*À faire :\*\* (?:les )?6 TP/g, '**À faire :** les deux TP essentiels');
    }
  }

  for (const section of manifest.modules.at(-1).sections) {
    const exercise = manifest.exercises.find(({ id }) => id === section.exerciseIds[0]);
    const recipe = section.subsections.find(({ filePath }) =>
      filePath === exercise.solutionPath || (!exercise.solutionPath && filePath.endsWith('/02 - Grille de validation.md')));
    if (!recipe) throw new Error(`Référence de validation manquante : ${section.filePath}`);
    exercise.solutionPath = recipe.filePath;
    exercise.solutionMd = recipe.contentMd;
    exercise.solutionChecklists = recipe.checklists;
    exercise.solutionIsRecipe = exercise.id === 'PROJET-05';
    // Keep the correction in the challenge, outside the required lessons.
    section.subsections = section.subsections.filter((sub) => sub !== recipe);
  }

  for (const exercise of manifest.exercises) {
    const nativeHint = exercise.promptMd.match(hintSection)?.[1]?.trim();
    if (nativeHint) exercise.promptMd = exercise.promptMd.replace(hintSection, '');
    exercise.hints = [
      nativeHint || (exercise.project
        ? 'Découpe le projet en parcours utilisateur. Commence par un seul scénario vérifiable de bout en bout.'
        : 'Reviens à l’exemple du cours, puis isole la première étape dans ton laboratoire. Note le résultat attendu avant de la tester.'),
      exercise.project
        ? 'Exécute le même parcours avec une entrée invalide ou un état vide. Compare ce que tu observes aux critères de recette.'
        : 'Compare un cas nominal et le cas limite de l’énoncé. Note la première différence observable avant de consulter le corrigé.',
    ];
    const setup = preparation[exercise.id];
    if (setup) {
      const [reference, instructions] = setup;
      if (!exercise.sectionRefs.includes(reference)) exercise.sectionRefs.push(reference);
      exercise.promptMd = exercise.promptMd.replace(/^(# [^\n]+)\n/m, `$1\n\n> **Point de départ.** ${instructions}\n`);
    }

    exercise.promptMd = exercise.promptMd
      .replace('Reprends la même application `BlazorLab` et le résultat du TP précédent.', 'Reprends la même application `BlazorLab` et l’exemple du cours si nécessaire.')
      .replace('et les TP précédents. Continue', 'et les exemples des chapitres précédents. Continue')
      .replace('`IdentityLab` / `TimeFlowLab` (au chapitre 24 pour le stockage)', '`IdentityLab`');

    if (/^CH(?:28-TP06|30-TP0[26])$/.test(exercise.id)) {
      const useExistingLab = (md) => md.replace(/\[\[[^\]]+\]\]|TeamDesk/g, (token) =>
        token === 'TeamDesk' ? 'IdentityLab' : token);
      exercise.promptMd = useExistingLab(exercise.promptMd);
      exercise.solutionMd = useExistingLab(exercise.solutionMd);
      exercise.title = useExistingLab(exercise.title);
      exercise.sectionRefs.push('4.21.1');
    }
  }

  for (const annex of manifest.annexes) {
    if (annex.filePath === '03 - Guide de travail.md') {
      annex.contentMd = annex.contentMd
        .replace(/^3\. .+\n4\. .+\n5\. .+\n6\. .+$/m, [
          '3. Réalise les deux TP essentiels. Ouvre « S’entraîner davantage » pour prolonger la pratique.',
          '4. Exécute la recette dans ton laboratoire, puis utilise le corrigé pour comparer le résultat.',
          '5. Valide le défi dans l’application après avoir consigné ton observation dans l’éditeur.',
          '6. Note ce que tu as observé, ce que tu en déduis et ce que tu testeras la prochaine fois dans le Carnet.',
        ].join('\n'));
    }
    if (annex.filePath === '01 - Tableau de bord.md') {
      annex.contentMd = annex.contentMd.replace(/^> \*\*Une seule source de progression\..+$/m,
        '> Consulte ta progression dans le parcours Blazor. Ce document répertorie les chapitres et projets du coffre.')
        .replace(/^- \[[ xX]\] /gm, '- ');
      annex.checklists = [];
    }
    const resource = annex.filePath.match(/(?:^|\/)(QuoteBuilder|ProductManager|TimeFlow|TeamDesk)(?:\/|$)/)?.[1];
    const lot = Number(annex.filePath.match(/lot[ -]0?(\d+)/i)?.[1] ??
      annex.contentMd.split('\n')[0].match(/lot[ -]0?(\d+)/i)?.[1]);
    const requiredModuleId = projectResources[resource] ??
      (lot >= 3 && lot <= 10 ? `M${Math.ceil(lot / 2) - 1}` : undefined);
    if (requiredModuleId) annex.requiredModuleId = requiredModuleId;
  }
  const removedLessons = projectPrerequisites.length;
  manifest.counts.subsections -= removedLessons;
  manifest.counts.checklistFiles -= 1;
  manifest.maxTheoreticalXp -= removedLessons * manifest.xp.lesson + manifest.xp.checklist;
  return manifest;
}
