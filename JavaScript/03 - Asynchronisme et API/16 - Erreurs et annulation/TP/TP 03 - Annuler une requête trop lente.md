# TP 16-03 — Annuler une requête trop lente

**Difficulté :** Intermédiaire · **Durée conseillée :** 30 minutes

## Mission

Écrire une fonction qui interrompt un fetch lorsque sa durée dépasse une limite.

## Consignes précises

Créer un AbortController, un timer et un finally qui libère le timer. Tester avec /api/slow?ms=500.

## Résultat attendu

La demande de 500 ms est interrompue avec une limite de 30 ms.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP03-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH16-TP03-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP03-solution.js`.



## Critères de validation

- [ ] La demande de 500 ms est interrompue avec une limite de 30 ms.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Le signal se transmet via fetch(url, {signal}).

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 03 - Annuler une requête trop lente|Ouvrir le corrigé]]
