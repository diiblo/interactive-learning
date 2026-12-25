# TP 16-05 — Réessayer une lecture temporairement indisponible

**Difficulté :** Avancé · **Durée conseillée :** 40 minutes

## Mission

Créer retryGET qui recommence les lectures ayant reçu HTTP 503.

## Consignes précises

Maximum 3 tentatives ; ne pas recommencer un 400 ; accepter un fetch injectable pour tester.

## Résultat attendu

Une succession 503, 503, 200 réussit à la troisième tentative ; 400 échoue immédiatement.

## Méthode de travail

1. Copier le fichier `Code/CH16-TP05-depart.js` dans ton espace personnel.
2. Décrire les données d'entrée et le résultat attendu avant d’écrire le code.
3. Faire fonctionner le cas nominal, puis un cas limite ou un échec.
4. Expliquer les branches d'erreur et la valeur affichée.
5. Consulter le corrigé seulement lorsque le comportement attendu est obtenu ou que tu as identifié ton blocage.

## Lancer et vérifier

**Node.js** : exécuter `node Code/CH16-TP05-depart.js` depuis le dossier du chapitre.

Pour comparer après essai : `node Code/CH16-TP05-solution.js`.



## Critères de validation

- [ ] Une succession 503, 503, 200 réussit à la troisième tentative ; 400 échoue immédiatement.
- [ ] Le code affiche un message compréhensible lorsque l’opération ne fonctionne pas.
- [ ] Je peux expliquer chaque méthode JS utilisée sans suivre le corrigé ligne par ligne.

## Indice, uniquement si nécessaire

<details><summary>Afficher un indice</summary>

Limiter les retries aux opérations idempotentes et erreurs temporaires.

</details>

[[03 - Asynchronisme et API/16 - Erreurs et annulation/00 - Parcours|Retour au chapitre]] · [[03 - Asynchronisme et API/16 - Erreurs et annulation/Corriges/Corrige 05 - Réessayer une lecture temporairement indisponible|Ouvrir le corrigé]]
