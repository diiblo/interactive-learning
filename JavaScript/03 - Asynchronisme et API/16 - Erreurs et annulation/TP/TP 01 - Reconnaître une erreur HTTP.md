# TP 16-01 — Reconnaître une erreur HTTP

**Difficulté :** Débutant · **Durée conseillée :** 20 minutes

## Mission

Créer une fonction qui lit une réponse Fetch et signale un statut non réussi.

## Consignes précises

Node.js ; simuler deux réponses, 200 et 404 ; utiliser response.ok, status et une erreur explicite.

## Résultat attendu

La réponse 200 est décodée ; la 404 devient une erreur avec son statut.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP01-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH16-TP01-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP01-solution.js`.



## Critères de validation

- [ ] La réponse 200 est décodée ; la 404 devient une erreur avec son statut.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Un 404 ne rejette pas fetch : vérifier .ok avant .json().

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 01 - Reconnaître une erreur HTTP|Ouvrir le corrigé]]
