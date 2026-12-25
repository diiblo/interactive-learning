const flashDistractors = [
  [
    ['Node.js est un langage différent de JavaScript.', 'JavaScript est une bibliothèque fournie par Node.js.'],
    ['Il renvoie une chaîne sans rien afficher.', 'Il insère le message dans le document HTML.'],
    ['Le mode strict supprime document.', 'Il faut installer JavaScript pour déclarer document.'],
    ['Le fichier package.json et sa clé scripts.', 'Le fichier CSS et une règle @import.'],
    ['À connaître la taille du fichier.', 'À afficher les arguments d’une fonction qui a réussi.'],
  ],
  [
    ['Chaque fois que la variable doit être réaffectée.', 'Uniquement pour les chaînes.'],
    ['"null", comme pour tout type primitif.', '"undefined", car null représente une absence.'],
    ['3 est converti en booléen.', 'L’opérateur + est interdit sur des types différents.'],
    ['0.', 'Une exception SyntaxError.'],
    ['NaN.', 'undefined.'],
  ],
  [
    ['Elle compare uniquement les types.', 'Elle convertit toujours les deux valeurs en chaînes.'],
    ['Majeur ou possède un billet.', 'Mineur et ne possède pas de billet.'],
    ['3.', '0.'],
    ['La condition est vraie.', 'La comparaison déclenche une exception.'],
    ['Pour convertir tous les nombres en chaînes.', 'Pour que la TVA soit calculée avant les sous-totaux.'],
  ],
  [
    ['Les deux conditions excluent 10.', 'Seule la première condition inclut 10.'],
    ['Pour le remettre à zéro à chaque tour.', 'Pour éviter une comparaison stricte.'],
    ['Uniquement pour parcourir un tableau de taille connue.', 'Lorsque le compteur est obligatoirement incrémenté de 1.'],
    ['Il saute uniquement le reste du tour.', 'Il termine toujours la fonction entière.'],
    ['Il arrête la boucle définitivement.', 'Il redémarre la boucle à sa première valeur.'],
    ['La condition devient fausse au deuxième tour.', 'Le moteur ajoute automatiquement un incrément.'],
  ],
  [
    ['Ils renvoient tous les deux la même valeur à l’appelant.', 'console.log termine la fonction.'],
    ['Elle renvoie null.', 'Elle renvoie automatiquement la dernière variable calculée.'],
    ['Lorsque l’argument vaut null.', 'Lorsque l’argument est une chaîne vide.'],
    ['À rendre la valeur visible depuis tous les fichiers.', 'À empêcher tout changement de valeur.'],
    ['Pour exécuter la fonction avant de la transmettre.', 'Pour convertir le résultat en chaîne.'],
    ['Oui, un callback s’exécute toujours après un timer.', 'Oui, il est obligatoirement enveloppé dans une promesse.'],
  ],
  [
    ['1.', '-1.'],
    ['Pour trier le tableau implicitement.', 'Parce que .length renvoie la somme des éléments.'],
    ['Un booléen.', 'Un nombre entier.'],
    ['Dans une seule chaîne sans séparateur.', 'Dans un booléen pour chaque fiche.'],
    ['Une copie de référence duplique toutes les propriétés imbriquées.', 'Un nouvel objet partage toujours la même identité que l’ancien.'],
    ['Avant de rechercher le produit.', 'Dès que la vente est demandée.'],
  ],
];

function mcq(id, sectionRef, prompt, answer, wrong, explanation = answer, position = 0) {
  const options = wrong.map((label, index) => ({ id: `wrong-${index}`, label, correct: false }));
  options.splice(position, 0, { id: 'answer', label: answer, correct: true });
  return { id, sectionRef, type: 'mcq', prompt, explanation, options };
}

function flashQuestions(module) {
  return module.sections.flatMap((section, chapterIndex) => {
    const bilan = section.subsections.find((sub) => sub.title === 'Bilan et validation');
    const flash = bilan?.contentMd.match(/^## Questions flash[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1];
    if (!flash) throw new Error(`Questions flash manquantes : ${section.filePath}`);
    const prompts = [...flash.matchAll(/^\d+\. (.+)$/gm)];
    const answers = [...flash.matchAll(/^> \d+\. (.+)$/gm)];
    if (prompts.length !== answers.length || prompts.length !== flashDistractors[chapterIndex].length) {
      throw new Error(`Questions et réponses désynchronisées : ${bilan.filePath}`);
    }
    return prompts.map(([, prompt], i) => mcq(
      `js-flash-${chapterIndex + 1}-${i + 1}`, bilan.id, prompt, answers[i][1],
      flashDistractors[chapterIndex][i], answers[i][1], (chapterIndex + i) % 3,
    ));
  });
}

function order(id, sectionRef, prompt, explanation, steps) {
  const items = steps.map((label, index) => ({ id: `step-${index}`, label }));
  return { id, sectionRef, type: 'logical_order', prompt, explanation, items, expectedOrder: items.map((item) => item.id) };
}

function match(id, sectionRef, prompt, explanation, entries) {
  return {
    id, sectionRef, type: 'matching', prompt, explanation,
    pairs: entries.map(([left, right], index) => ({ leftId: `left-${index}`, left, rightId: `right-${index}`, right })),
  };
}

const questions = {
  M1: [
    order('js-m1-order', '1.6.2', 'Ordonnez les étapes pour calculer la moyenne d’un tableau non vide.',
      'Vérifiez la taille, additionnez les valeurs, puis divisez par le nombre d’éléments.',
      ['Vérifier que le tableau contient des éléments', 'Additionner les valeurs', 'Diviser la somme par la longueur']),
    match('js-m1-match', '1.4.2', 'Associez chaque instruction au changement de contrôle.',
      'break quitte la boucle, continue passe au tour suivant et return quitte la fonction.',
      [['break', 'Sortir de la boucle'], ['continue', 'Passer au tour suivant'], ['return', 'Quitter la fonction']]),
  ],
  M2: [
    mcq('js-m2-map', '2.7.2', 'Quel appel produit un nouveau tableau avec un prix TTC pour chaque prix HT ?',
      'map()', ['filter()', 'find()'], 'map() transforme chaque élément et conserve le nombre d’éléments.', 1),
    mcq('js-m2-text', '2.8.2', 'Quelle propriété utiliser pour afficher une saisie comme du texte ?',
      'textContent', ['innerHTML', 'className'], 'textContent traite la saisie comme du texte.', 2),
    order('js-m2-form', '2.9.2', 'Ordonnez la prise en charge d’un formulaire JavaScript.',
      'Interceptez la soumission, validez la saisie, puis affichez le résultat.',
      ['Intercepter la soumission', 'Valider les valeurs', 'Mettre à jour la vue']),
    match('js-m2-modules', '2.11.2', 'Associez chaque opération à son rôle.',
      'Un export nommé s’importe avec des accolades, un export par défaut sans accolades.',
      [['export const', 'Expose une valeur nommée'], ['import { nom }', 'Importe une valeur nommée'], ['import nom', 'Importe la valeur par défaut']]),
  ],
  M3: [
    mcq('js-m3-fetch', '3.15.2', 'Comment distinguer une réponse HTTP 404 d’une réponse réussie après fetch() ?',
      'Examiner response.ok ou response.status.', ['Attendre systématiquement un rejet de fetch().', 'Tester le type MIME de la requête.'],
      'Une réponse HTTP 404 fournit normalement un objet Response dont ok vaut false.', 1),
    mcq('js-m3-abort', '3.16.2', 'Quel objet permet d’annuler une requête fetch() en cours ?',
      'AbortController', ['MutationObserver', 'URLSearchParams'], 'Transmettez controller.signal à fetch puis appelez controller.abort().', 2),
    order('js-m3-order', '3.13.2', 'Quel est l’ordre des affichages avec console.log("A"), un timer pour "B", puis une microtâche pour "C" ?',
      'La pile synchrone se vide avant les microtâches, puis les tâches de timer peuvent être traitées.',
      ['A', 'C', 'B']),
    match('js-m3-rest', '3.17.2', 'Associez chaque méthode à son usage courant dans une API CRUD.',
      'GET lit, POST crée dans cet exemple et DELETE supprime.',
      [['GET', 'Lire une ressource'], ['POST', 'Créer une ressource'], ['DELETE', 'Supprimer une ressource']]),
  ],
  M4: [
    mcq('js-m4-closure', '4.19.2', 'Que conserve une fermeture créée dans une fonction ?',
      'Un accès à son environnement lexical.', ['Une copie figée de toutes les variables globales.', 'Un accès permanent aux arguments de tous les appelants.'],
      'La fermeture conserve un accès aux variables de la portée où elle est créée.', 1),
    mcq('js-m4-copy', '4.21.2', 'Que copie { ...produit } si produit possède un objet imbriqué ?',
      'Les propriétés propres énumérables au premier niveau.', ['Tous les objets imbriqués sous forme de nouvelles références.', 'Seulement le prototype.'],
      'Le spread réalise une copie superficielle. Les références imbriquées restent partagées.', 2),
    order('js-m4-debug', '4.24.2', 'Ordonnez les étapes d’une correction vérifiable.',
      'Un cas reproductible permet d’isoler la cause et de confirmer la correction.',
      ['Reproduire le défaut sur un exemple minimal', 'Isoler puis corriger la cause', 'Relancer le cas et les tests voisins']),
    match('js-m4-collections', '4.22.2', 'Associez les outils à leur usage.',
      'Map indexe des valeurs par clé, Set déduplique et RegExp vérifie des motifs.',
      [['Map', 'Associer des clés à des valeurs'], ['Set', 'Conserver des valeurs uniques'], ['RegExp', 'Reconnaître un motif textuel']]),
  ],
  M5: [
    mcq('js-m5-env', '5.25.2', 'Où un programme Node.js lit-il ses variables d’environnement ?',
      'process.env', ['document.env', 'import.meta.env dans tout script Node.js'], 'process.env expose les variables disponibles au processus Node.js.', 2),
    mcq('js-m5-sql', '5.28.2', 'Comment transmettre une valeur utilisateur à une requête SQLite ?',
      'La lier à un paramètre de la requête.', ['La concaténer au SQL entre guillemets.', 'La transformer en JSON avant de concaténer.'],
      'Une requête paramétrée sépare l’instruction de ses valeurs.', 1),
    order('js-m5-release', '5.30.2', 'Ordonnez les vérifications d’une publication automatisée.',
      'Installez les dépendances, lancez les vérifications, puis publiez si elles réussissent.',
      ['Installer les dépendances verrouillées', 'Exécuter les vérifications et les tests', 'Publier l’artefact validé']),
    match('js-m5-http', '5.27.2', 'Associez chaque statut HTTP à son sens dans une API.',
      '201 indique une création, 400 une requête invalide et 404 une ressource introuvable.',
      [['201', 'Ressource créée'], ['400', 'Requête invalide'], ['404', 'Ressource introuvable']]),
  ],
  M6: [
    mcq('js-m6-tasklite', '6.1.1', 'Quel identifiant utiliser pour supprimer une tâche après avoir filtré la liste TaskLite ?',
      'L’identifiant stable de la tâche.', ['Sa position dans la liste filtrée.', 'Son titre modifiable.'],
      'La vue peut être filtrée ou triée. L’identifiant stable désigne toujours la même tâche.', 1),
    mcq('js-m6-kanban', '6.3.1', 'Quelle partie de KanbanJS teste-t-on facilement sans navigateur ?',
      'La logique de déplacement d’une carte entre deux colonnes.', ['Le rendu CSS des colonnes.', 'L’ordre de tabulation du document.'],
      'La logique métier pure se teste indépendamment du rendu.', 2),
    order('js-m6-recipe', '6.5.1', 'Ordonnez les étapes de recette du projet autonome.',
      'Définissez un résultat observable, exécutez le scénario, puis comparez et consignez le résultat.',
      ['Définir le résultat attendu', 'Exécuter le scénario', 'Comparer puis consigner le résultat']),
    match('js-m6-projects', '6.2.1', 'Associez chaque projet à son contexte.',
      'TaskLite manipule un tableau en mémoire, BookShelf affiche son catalogue dans le DOM et ProjectHub sépare le service métier du dépôt.',
      [['TaskLite', 'Script de gestion de tâches'], ['BookShelf', 'Catalogue interactif dans le DOM'], ['ProjectHub', 'Service métier et dépôt en mémoire']]),
  ],
};

export function buildJavascriptQuizBank(manifest) {
  return { ...questions, M1: [...questions.M1, ...flashQuestions(manifest.modules[0])] };
}
