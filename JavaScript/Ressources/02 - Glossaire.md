# Glossaire — Lot 01

- **JavaScript** : langage de programmation utilisé notamment par les navigateurs et Node.js.
- **Moteur JavaScript** : programme qui exécute le code JavaScript.
- **Environnement d’exécution** : contexte qui fournit des API supplémentaires, comme le DOM dans le navigateur.
- **Node.js** : environnement d’exécution JavaScript hors navigateur.
- **Console** : outil qui présente messages, valeurs et erreurs.
- **Stack trace** : suite d’appels indiquant l’emplacement d’une erreur.
- **Instruction** : élément de code exécuté par un programme.
- **Variable** : nom lié à une valeur ; `let` réaffectable, `const` non réaffectable.
- **Type** : catégorie de valeur, par exemple `string`, `number`, `boolean`.
- **Conversion** : changement explicite de représentation, par exemple `Number("12")`.
- **NaN** : valeur numérique signalant un résultat non valide.
- **Condition** : expression évaluée pour choisir un chemin d’exécution.
- **Valeur falsy** : valeur considérée fausse dans un test conditionnel.
- **Égalité stricte** : `===`, comparaison sans conversion implicite de types.


## Notions du lot 02

- **Boucle `for` :** répète une instruction avec un compteur contrôlé.
- **Boucle `while` :** répète tant qu’une condition est vraie.
- **Accumulateur :** variable qui agrège progressivement un résultat.
- **`break` :** sort immédiatement de la boucle courante.
- **`continue` :** passe à l’itération suivante.
- **Fonction :** bloc de code réutilisable prenant des arguments et pouvant retourner une valeur.
- **Paramètre :** variable définie dans la signature d’une fonction ; **argument** : valeur fournie à l’appel.
- **Callback :** fonction transmise comme argument à une autre fonction.
- **Portée (scope) :** zone du programme où une variable est accessible.
- **Tableau :** collection ordonnée de valeurs accessibles par indice.
- **Objet :** ensemble de propriétés nommées représentant une entité.
- **Référence :** lien vers une même instance d’objet ; deux variables peuvent désigner cette instance.

## Notions du lot 03

- **`map`** : transforme chaque élément en un élément d'un nouveau tableau.
- **`filter`** : conserve seulement les éléments qui satisfont une condition.
- **`find`** : retourne le premier élément correspondant, ou `undefined`.
- **`reduce`** : combine une collection en une seule valeur à partir d'un accumulateur.
- **Destructuration** : extrait des propriétés ou des éléments vers des variables.
- **Spread** : développe les éléments ou propriétés pour créer une nouvelle structure (copie superficielle).
- **Rest** : rassemble plusieurs valeurs restantes dans une collection.
- **DOM** : arbre d'objets représentant la structure d'une page HTML.
- **`textContent`** : lit ou définit du texte sans analyser les balises HTML.
- **`createElement`** : crée un élément DOM.
- **`addEventListener`** : enregistre un écouteur d'événement.
- **Délégation d'événement** : traitement des événements d'enfants par un écouteur sur un parent.
- **`preventDefault`** : empêche le comportement par défaut de l'événement lorsqu'il est annulable.

## Lot 05 — Asynchronisme et HTTP

- **Pile d'appels** : suite des fonctions en cours d'exécution.
- **Event Loop** : mécanisme de coordination de l'exécution avec les événements et les files d'attente.
- **Tâche** : travail planifié, par exemple un callback de timer.
- **Microtâche** : réaction de Promise traitée en priorité à un point de contrôle de la boucle.
- **Promise** : valeur future, accomplie ou rejetée.
- **async/await** : syntaxe de traitement des Promises.
- **HTTP** : protocole d'échange client/serveur.
- **JSON** : format texte de données structurées.
- **Fetch** : interface de requêtes HTTP asynchrones.
- **response.ok** : indicateur de statut de réponse HTTP dans l'intervalle 200–299.
