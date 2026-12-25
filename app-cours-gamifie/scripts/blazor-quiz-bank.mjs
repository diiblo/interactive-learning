const questions = {
  M1: [
    ['1.2.1', 'mcq', 'Quelle commande vérifie la présence d’un SDK .NET ?', 'dotnet --list-sdks', ['dotnet --list-runtimes', 'dotnet build'], 'La liste des SDK confirme la présence des outils nécessaires à la compilation.'],
    ['1.4.1', 'matching', 'Associe chaque fichier à sa responsabilité.', [['Program.cs', 'Configurer les services et démarrer l’application'], ['Routes.razor', 'Déterminer le composant associé à l’URL'], ['_Imports.razor', 'Partager les directives Razor']], 'La configuration du démarrage, le routage et les imports ont des responsabilités distinctes.'],
    ['1.3.1', 'logical_order', 'Ordonne la vérification d’une nouvelle page en développement.', ['Ajouter le composant avec sa directive de route', 'Compiler le projet', 'Démarrer le serveur', 'Ouvrir l’URL et observer le contenu'], 'Vérifie d’abord la compilation, puis le comportement de la route dans le navigateur.'],
    ['1.5.1', 'blazor_antipattern', 'Ce composant reflète-t-il la valeur de nomFormation ?', '<p>nomFormation</p>\n\n@code { string nomFormation = "Blazor"; }', '<p>@nomFormation</p>\n\n@code { string nomFormation = "Blazor"; }', 'En balisage Razor, @ introduit l’expression C# à afficher.'],
  ],
  M2: [
    ['2.11.1', 'mcq', 'Où enregistrer l’état temporaire propre à un circuit Interactive Server ?', 'Dans un service Scoped', ['Dans un Singleton partagé', 'Dans un service Transient recréé à chaque injection'], 'Une instance Scoped est partagée dans le circuit courant.'],
    ['2.9.1', 'matching', 'Associe chaque mécanisme de communication à son usage.', [['Parameter', 'Passer une valeur du parent à l’enfant'], ['EventCallback<T>', 'Signaler une action de l’enfant au parent'], ['RenderFragment', 'Laisser le parent fournir du balisage']], 'Le parent conserve l’état et le composant enfant lui transmet les actions.'],
    ['2.10.1', 'logical_order', 'Ordonne le scénario nominal du premier chargement asynchrone.', ['Initialiser l’état de chargement', 'Attendre la lecture des données', 'Affecter les données reçues', 'Terminer l’état de chargement'], 'L’état reste cohérent pendant l’attente et les données s’affichent à la fin.'],
    ['2.7.1', 'blazor_antipattern', 'Blazor peut-il attendre la fin de ce gestionnaire ?', '<button @onclick="Charger">Charger</button>\n@code { async void Charger() { await Task.Delay(100); } }', '<button @onclick="Charger">Charger</button>\n@code { async Task Charger() { await Task.Delay(100); } }', 'Un gestionnaire async Task représente la fin de l’action et permet de gérer les exceptions.'],
  ],
  M3: [
    ['3.17.1', 'mcq', 'Quel mode de lecture EF Core choisir pour un affichage sans modification ?', 'AsNoTracking()', ['SaveChangesAsync()', 'Add()'], 'AsNoTracking évite de suivre des entités destinées à l’affichage.'],
    ['3.16.1', 'matching', 'Associe chaque résultat HTTP au bon traitement.', [['200', 'Afficher le résultat désérialisé'], ['404', 'Signaler une ressource absente'], ['500', 'Afficher un message de service indisponible']], 'L’interface distingue les réponses réussies, les absences et les incidents techniques.'],
    ['3.18.1', 'logical_order', 'Ordonne la mise à jour du schéma puis la vérification du CRUD.', ['Générer une migration', 'Relire la migration', 'Appliquer la migration en développement', 'Exécuter la recette du CRUD'], 'Une migration relue puis appliquée prépare la base à la recette.'],
    ['3.15.1', 'blazor_antipattern', 'Ce composant place-t-il sa règle au bon endroit ?', '@code {\n  async Task Ajouter() {\n    if (produit.Prix <= 0) return;\n    await Depot.AjouterAsync(produit);\n  }\n}', '@code {\n  Task Ajouter() => Service.AjouterAsync(produit);\n  // Le service valide le prix, puis appelle le dépôt.\n}', 'Le service porte la règle de prix et l’applique aussi aux appels qui ne passent pas par la page.'],
  ],
  M4: [
    ['4.23.1', 'mcq', 'Que montrer au membre lorsqu’un incident technique survient ?', 'Un message compréhensible et un moyen de reprendre', ['La trace complète de l’exception', 'Le contenu de la configuration du serveur'], 'Le journal serveur conserve les détails utiles au diagnostic et l’interface indique comment poursuivre.'],
    ['4.22.1', 'matching', 'Associe chaque contrôle à sa question.', [['Identité', 'Qui est connecté ?'], ['Policy', 'Cette action fait-elle partie des permissions ?'], ['Filtre de propriété', 'Cette entrée appartient-elle au compte ?']], 'Une permission d’accéder à une action se combine avec le contrôle sur la donnée ciblée.'],
    ['4.24.1', 'logical_order', 'Ordonne l’enregistrement d’un fichier dans le stockage privé.', ['Vérifier la limite de taille', 'Générer un nom physique sûr', 'Ouvrir le flux avec la taille maximale', 'Copier le flux vers le stockage privé'], 'Le serveur fixe les contraintes et le chemin avant de copier le contenu.'],
    ['4.19.1', 'blazor_antipattern', 'Quel problème pose ce formulaire d’édition ?', '<EditForm Model="produitEf" OnValidSubmit="Enregistrer">\n  <InputText @bind-Value="produitEf.Nom" />\n</EditForm>', '<EditForm Model="saisie" OnValidSubmit="Enregistrer">\n  <DataAnnotationsValidator />\n  <InputText @bind-Value="saisie.Nom" />\n</EditForm>', 'Le DTO de saisie expose les champs éditables. Le service vérifie et reporte les seules valeurs autorisées.'],
  ],
  M5: [
    ['5.25.1', 'mcq', 'Quel mode donne du HTML statique sans gestionnaire de clic Blazor côté composant ?', 'Static SSR', ['Interactive Server', 'Interactive WebAssembly'], 'Static SSR génère le HTML. Les modes interactifs activent les gestionnaires.'],
    ['5.27.1', 'matching', 'Associe chaque niveau de test à une observation.', [['Unitaire', 'Un calcul métier donne la valeur attendue'], ['bUnit', 'Le composant affiche le message issu d’un clic'], ['Recette navigateur', 'L’utilisateur termine le parcours dans l’application déployée']], 'Chaque niveau vérifie un résultat à sa frontière.'],
    ['5.29.1', 'logical_order', 'Ordonne une livraison avec possibilité de retour arrière.', ['Produire un artefact Release', 'Déployer l’artefact avec la configuration cible', 'Exécuter les contrôles de recette', 'Restaurer la version connue si la recette échoue'], 'La recette fournit les observations indispensables à la décision de conserver la livraison.'],
    ['5.28.1', 'blazor_antipattern', 'Cet élément permet-il d’exécuter facilement l’action au clavier ?', '<div @onclick="Enregistrer">Enregistrer</div>', '<button type="button" @onclick="Enregistrer">Enregistrer</button>', 'Le bouton natif fournit le focus et l’activation clavier.'],
  ],
  M6: [
    ['6.1.1', 'mcq', 'Quel résultat doit produire Quote Builder avec un client valide et un devis vide ?', 'Refuser la confirmation tant qu’aucune ligne n’est ajoutée', ['Confirmer avec un total de zéro', 'Créer automatiquement une ligne de devis'], 'La confirmation exige à la fois un client valide et au moins une ligne de devis.'],
    ['6.4.1', 'matching', 'Associe les rôles de TeamDesk à une responsabilité de leur projet.', [['Responsable', 'Ajouter un membre au projet'], ['Contributeur', 'Mettre à jour une tâche autorisée'], ['Lecteur', 'Consulter les données du projet']], 'La permission dépend du rôle dans le projet courant.'],
    ['6.2.1', 'logical_order', 'Ordonne la preuve de persistance d’un nouveau produit.', ['Saisir un produit valide avec sa catégorie', 'Enregistrer la saisie', 'Actualiser entièrement le navigateur', 'Vérifier que le produit est toujours présent'], 'Le rechargement complet permet de distinguer la persistance d’un simple affichage en mémoire.'],
    ['6.3.1', 'blazor_antipattern', 'Ce service TimeFlow isole-t-il les temps du compte connecté ?', 'var lignes = await db.Saisies.ToListAsync();', 'var lignes = await db.Saisies.Where(s => s.OwnerId == utilisateurId).ToListAsync();', 'Utilise l’identité authentifiée côté serveur pour appliquer le filtre avant la lecture des données.'],
  ],
};

export function buildBlazorQuizBank(manifest) {
  return Object.fromEntries(manifest.modules.map((mod) => {
    const sections = new Set(mod.sections.flatMap((section) => section.subsections.map(({ id }) => id)));
    return [mod.id, questions[mod.id].map(([sectionRef, type, prompt, answer, details, explanation], index) => {
      if (!sections.has(sectionRef)) throw new Error(`Référence de quiz Blazor invalide : ${sectionRef}`);
      const question = { id: `blazor-${mod.id.toLowerCase()}-${index + 1}`, type, sectionRef, prompt, explanation: explanation ?? details };
      if (type === 'mcq') {
        const options = details.map((label, i) => ({ id: `d${i}`, label, correct: false }));
        options.splice(mod.num % 3, 0, { id: 'answer', label: answer, correct: true });
        return { ...question, options };
      }
      if (type === 'matching') return { ...question, pairs: answer.map(([left, right], i) =>
        ({ leftId: `l${i}`, left, rightId: `r${i}`, right })) };
      if (type === 'logical_order') {
        const items = answer.map((label, i) => ({ id: `s${i}`, label }));
        return { ...question, items, expectedOrder: items.map(({ id }) => id) };
      }
      return { ...question, snippetCode: answer, correctedCode: details, verdict: 'antipattern' };
    })];
  }));
}
