# TP 16-06 — Construire un panneau de chargement robuste

**Difficulté :** Mini-défi · **Durée conseillée :** 45 minutes

## Mission

Assembler actualisation, messages de chargement, erreur et annulation dans une interface.

## Consignes précises

Ajouter Actualiser et Annuler, gérer la requête en cours avec AbortController et restaurer les boutons.

## Résultat attendu

Le panneau ne reste pas bloqué sur Chargement après une annulation ou une erreur.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP06-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Navigateur** : lancer `node Ressources/Tests/api-lot06.cjs` depuis la racine du coffre, puis ouvrir l’URL :

`http://127.0.0.1:5616/f/03%20-%20Asynchronisme%20et%20API/16%20-%20Erreurs%20et%20annulation/Code/CH16-TP06-index.html`

Le fichier `-corrige.html` charge la solution seulement après l’essai.



## Critères de validation

- [ ] Le panneau ne reste pas bloqué sur Chargement après une annulation ou une erreur.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Pour une annulation voulue, afficher Annulé plutôt qu’une erreur technique.

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 06 - Construire un panneau de chargement robuste|Ouvrir le corrigé]]
