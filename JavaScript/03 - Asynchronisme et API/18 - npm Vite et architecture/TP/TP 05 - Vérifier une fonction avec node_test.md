# TP 18-05 — Vérifier une fonction avec node:test

**Difficulté :** Avancé · **Durée conseillée :** 40 minutes

## Mission

Ajouter un test indépendant de l’interface pour une fonction de filtrage.

## Consignes précises

Écrire une fonction pure filtrerLivres et deux tests de recherche (avec et sans résultat).

## Résultat attendu

node --test affiche deux réussites.

## Méthode de travail

1. Copier le fichier `Code/CH18-TP05-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH18-TP05-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH18-TP05-solution.js`.

Exécuter `node --test Code/CH18-TP05-test.mjs` dans le dossier du chapitre.

## Critères de validation

- [ ] node --test affiche deux réussites.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Les fonctions pures se testent sans DOM ni serveur.

</details>

[[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/18 - npm Vite et architecture/Corriges/Corrige 05 - Vérifier une fonction avec node:test|Ouvrir le corrigé]]
