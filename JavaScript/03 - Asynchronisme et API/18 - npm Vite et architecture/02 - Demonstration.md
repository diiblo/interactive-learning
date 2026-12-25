# Démonstration — Chapitre 18

**Objectif :** Assembler une application outillée avec npm et vite.

**Préparation** : depuis la racine du coffre, lancer `node Ressources/Tests/api-lot06.cjs` pour les appels à l’API locale. Si un port est occupé, arrêter l’ancien serveur avant de relancer. Le serveur est local et ne conserve pas les données après redémarrage.

## Étapes

1. Lire [[03 - Asynchronisme et API/18 - npm Vite et architecture/01 - Cours|le cours]] et recopier le premier exemple sans regarder les TP.
2. Repérer les **données entrantes**, l’action déclenchée et la **sortie attendue**.
3. Lancer les exemples Node avec `node Code/CH18-TP01-solution.js` depuis le dossier du chapitre, ou les exemples navigateur via l’URL HTTP des TP.
4. Provoquer au moins un échec : statut HTTP incorrect, formulaire vide ou adresse inaccessible.
5. Comparer le comportement à la correction et expliquer à voix haute chaque garde (`response.ok`, validation ou `try/catch`).

## Ce que tu dois pouvoir refaire

Construire une petite fonction isolée, vérifier son résultat nominal et son comportement d’erreur, puis l’intégrer à une interface sans copier tout le projet.

[[03 - Asynchronisme et API/18 - npm Vite et architecture/00 - Parcours|Retour au parcours]]
