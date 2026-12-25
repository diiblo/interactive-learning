# TP 16-04 — Éviter les résultats de recherche périmés

**Difficulté :** Intermédiaire · **Durée conseillée :** 35 minutes

## Mission

Faire une recherche à chaque saisie sans afficher un ancien résultat plus tardif.

## Consignes précises

Annuler la recherche précédente avant de démarrer la suivante ; ignorer les erreurs d’annulation.

## Résultat attendu

Seule la recherche la plus récente met à jour la liste.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP04-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP04-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.



## Critères de validation

- [ ] Seule la recherche la plus récente met à jour la liste.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Garder le contrôleur dans une variable hors du callback.

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 04 - Éviter les résultats de recherche périmés|Ouvrir le corrigé]]
