# TP 16-02 — Afficher les états d’un chargement

**Difficulté :** Simple · **Durée conseillée :** 25 minutes

## Mission

Créer une page avec un bouton Actualiser, un statut et une liste de titres.

## Consignes précises

Au clic, afficher Chargement…, désactiver le bouton pendant la requête puis afficher les titres ou une erreur.

## Résultat attendu

Le bouton se réactive même lorsque le serveur renvoie une erreur.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP02-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP02-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.



## Critères de validation

- [ ] Le bouton se réactive même lorsque le serveur renvoie une erreur.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Mettre la remise en état du bouton dans finally.

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 02 - Afficher les états d’un chargement|Ouvrir le corrigé]]
