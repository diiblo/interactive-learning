# Guide de travail

## Séquence recommandée

1. Lire les objectifs du chapitre.
2. Suivre le cours en **tapant soi-même le code**.
3. Reproduire la démonstration ; noter ce qui se passe.
4. Faire les **6 TP du chapitre** dans l'ordre, sans ouvrir le corrigé.
5. Comparer ton résultat et le corrigé ; expliquer au moins une différence.
6. Cocher les TP terminés dans [[01 - Tableau de bord]].

## Comment valider un TP ?

- Le programme démarre ou l'analyse demandée est argumentée.
- Les critères de réussite sont vérifiés, pas seulement le code copié.
- Tu peux refaire l'exercice sans regarder le corrigé.

## Règles du parcours

- **Lot 01 : JavaScript natif d'abord, puis React.** Nous n'abordons pas les Hooks d'état en détail avant le chapitre 07.
- Les commandes sont données pour un terminal PowerShell, bash ou équivalent.
- `node` exécute les fichiers JavaScript `.mjs` ; `npm` gère les dépendances.
- Une erreur fait partie de l'apprentissage : lis la première ligne d'erreur utile et vérifie le dossier courant.

## Mise à jour des lots

Une future archive cumulative remplacera ou complétera le même dossier racine. Sauvegarde `01 - Tableau de bord.md` si tu as coché des exercices. Aucun second tableau de bord ne doit être créé.

## Lot 02 — ReactLab V2

Reprends ton portfolio V1 en suivant les trois chapitres dans l’ordre. Le projet de référence du lot 02 est **autonome** : tu peux le lancer depuis `Ressources/Code/ReactLab-Lot02` avec `npm install`, puis `npm run dev`. Essaie de construire ta propre version avant de comparer les fichiers. Les interactions avec `useState` et les événements arriveront seulement au lot 03.

## Lot 03 — ReactLab V3

Pour les TP, tu peux travailler dans une **copie** du projet V2 et remplacer temporairement `src/App.jsx` par le composant donné dans chaque corrigé. Les TP sont indépendants : restaure ton travail après chacun. Pour découvrir la combinaison finale, lance `Ressources/Code/ReactLab-Lot03` avec `npm install`, puis `npm run dev`.

Le chapitre 07 enseigne les événements et les états ; le 08 les formulaires contrôlés ; le 09 la remontée d'état et les callbacks. Pas de `useEffect`, de routeur, de stockage persistant ni de backend avant les chapitres prévus.

## Lot 06 — ShopFlow

Reprends les compétences du lot 05 avant de commencer. Lis les chapitres 16 à 18 dans l'ordre, puis réalise le projet 02. Le projet de référence `Projets/02 - ShopFlow/Code` est **autonome**, mais nécessite **deux terminaux** : `npm run api` et `npm run dev` après `npm install`. Ne saisis aucune donnée personnelle réelle : les commandes sont fictives, l'API ne conserve rien au redémarrage.


## Lot 07 — Identité et tableaux de bord

Lance deux terminaux dans `Ressources/Code/ReactLab-Lot07` : `npm run api` et `npm run dev` après installation. Les identifiants sont fictifs (voir le README du code). La progression suit **session (19) → contrôle d’accès serveur (20) → reporting autorisé (21)**. Le projet 03 — TeamSpace n’arrivera qu’à la fin du lot 08. N'utilise aucun vrai compte ni mot de passe.

## Lot 10 — Dernière partie de la formation

- **Chapitre 28** : lance `Ressources/Code/NextRender-Lot10` avec `npm install` puis `npm run dev` ; distingue les composants serveur/client.
- **Chapitre 29** : applique `Ressources/Code/Deploiement-Lot10` dans une **copie** d'une application Vite. Ne confonds pas frontend statique et API.
- **Chapitre 30** : réalise [[Projets/04 - WorkBoard Pro/00 - Vue d ensemble|WorkBoard Pro]] avant d'ouvrir sa correction ; termine par le [[Projets/05 - Projet autonome/00 - Vue d ensemble|projet autonome]].

**Respect du suivi :** le tableau de bord du coffre est unique. Sauvegarde le tien s'il contient déjà des cases cochées avant de remplacer les fichiers par une archive cumulative.
