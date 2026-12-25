---
title: "Méthode de travail et validation"
type: guide
parcours: sql-server-lbd
---

# Méthode de travail et validation

Ce cours est construit pour apprendre **en manipulant SQL Server**, pas pour simplement lire des requêtes.

## Une séance efficace

1. **Comprends la notion.** Lis l'explication en prenant le temps de distinguer ce que chaque mot-clé change.
2. **Observe la démonstration.** Exécute le code dans SSMS, puis explique ce qui apparaît dans la grille.
3. **Refais sans regarder.** Ferme l'exemple, essaie de le reconstruire seul.
4. **Réalise les ateliers dans l'ordre.** Les consignes reposent sur les notions déjà introduites.
5. **Vérifie la sortie.** Consulte les nombres de lignes, colonnes ou identifiants annoncés.
6. **Ouvre l'indice si nécessaire.** La correction complète vient seulement après un véritable essai.
7. **Coche la validation du chapitre** quand tu sais refaire les ateliers et expliquer le résultat.

## Comment lire les niveaux de pratique

- **Démonstration :** requête expliquée ligne par ligne ; tu la recopies et tu la testes.
- **Atelier :** tu construis toi-même une petite requête à partir d'un besoin métier.
- **Fil rouge :** tu combines plusieurs acquis dans un livrable qui peut être partagé.

Les corrigés sont une aide pour apprendre. Deux requêtes différentes peuvent être correctes si elles satisfont la consigne **et** les contraintes de la leçon.

## Ce qu'il ne faut pas anticiper

Si une solution trouvée en ligne utilise `WHERE`, une jointure ou une procédure stockée alors que tu étudies seulement `SELECT` (chapitres 01 à 03), **ne la prends pas comme modèle obligatoire**. Le bon exercice est celui que tu peux résoudre avec les mécanismes enseignés.

## Dataview dans Obsidian

Le fichier `01 - Tableau de bord.md` utilise un bloc `dataviewjs`. Pour l'activer :

- installe et active le plugin communautaire **Dataview** dans Obsidian ;
- autorise l'exécution des requêtes JavaScript de Dataview dans ses réglages ;
- ouvre le tableau de bord en mode Lecture / Live Preview compatible.

Chaque chapitre et jalon obligatoire possède une seule case dédiée avec le marqueur `#suivi-sql-server-lbd`. Le tableau de bord ignore les autres listes de tâches et signale les cas où une case de validation manque ou a été dupliquée.

> [!warning] Opérateurs et parsing Obsidian
> Dans les explications, les syntaxes telles que `=`, `==`, `>=` et `=>` doivent être placées dans des **backticks** ou des blocs de code, afin de ne pas créer d'ambiguïté avec la syntaxe des plugins. Cette consigne vaut également pour tes notes personnelles.

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]]
