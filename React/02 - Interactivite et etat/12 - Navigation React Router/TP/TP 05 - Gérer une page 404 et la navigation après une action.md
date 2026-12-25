# TP 05 — Gérer une page 404 et la navigation après une action

**Chapitre 12** · **Niveau :** Autonomie · **Durée indicative :** 55 à 75 min

## Objectif / mission

Afficher une page introuvable pour toutes les URL non déclarées ; après l’ajout d’une tâche, rediriger vers `/taches`.

## Contraintes

Route `path="*"`, lien accessible vers l’accueil ; `useNavigate` appelé dans un composant situé sous `BrowserRouter`.

## Travail demandé

1. Repartir de l'exemple du chapitre ou créer un composant dédié dans une branche de travail.
2. Identifier l'état et les valeurs dérivées avant de coder.
3. Écrire le code, puis vérifier les interactions dans le navigateur.
4. Corriger les cas limites et vérifier la saisie au clavier.
5. Rédiger trois lignes : choix technique, bogue rencontré, solution.

## Résultat attendu et recette

`/xyz` affiche le 404 ; après une création valide, le navigateur affiche `/taches`.

## Auto-évaluation

- [ ] L'interface répond aux interactions prévues.
- [ ] Le code est lisible, sans mutation d'état ni Hook dans une condition.
- [ ] Les cas limites et la navigation au clavier sont vérifiés.
- [ ] Je peux expliquer le fonctionnement du code sans regarder le corrigé.

**Corrigé :** [[02 - Interactivite et etat/12 - Navigation React Router/Corriges/Corrige 05 - Gérer une page 404 et la navigation après une action|ouvrir après ma tentative]].
