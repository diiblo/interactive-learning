# Carte des prérequis — Collections et algorithmique

Cette carte permet de vérifier qu'un atelier n'introduit pas subrepticement une notion non présentée.

| Chapitre | Prérequis déjà acquis | Nouvelles notions enseignées avant les ateliers | Activités associées |
|---|---|---|---|
| 10 | Types, calculs, boucles, méthodes, conditions | `T[]`, `Length`, indices, `for`, `foreach`, `[,]`, `GetLength`, `int?`, `HasValue`, `Value` | Ateliers 10.1 à 10.4, projet 04, jalon 06 |
| 11 | Chapitre 10 | `List<T>`, `Count`, `Add`, `Insert`, `Remove`, `RemoveAt`, `Contains`, `Sort`, copie, itération descendante | Ateliers 11.1 à 11.4, jalon 07 |
| 12 | Chapitre 11 | `Dictionary<TKey,TValue>`, `Add`, `ContainsKey`, `TryGetValue`, `StringComparer.OrdinalIgnoreCase`, `HashSet<T>` | Ateliers 12.1 à 12.4, projet 05, jalon 08 |
| 13 | Chapitre 12 | lambda `=>`, `IEnumerable<T>`, `Where`, `Select`, `ToList`, `OrderBy`, `ThenBy`, `Count`, `Sum`, `Any`, `Average`, tuple nommé, `GroupBy` | Ateliers 13.1 à 13.4, projet 06, jalon 09 |
| 14 | Chapitre 13 | recherche linéaire, dichotomie sur tableau trié, tri par sélection, coût O(n), O(log n), O(n²) | Ateliers 14.1 à 14.4, projet 07, jalon 10 |

## Règles pédagogiques

- Les tableaux de taille fixe précèdent les listes de taille variable.
- Les dictionnaires et ensembles sont étudiés avant les regroupements LINQ.
- La syntaxe des tuples et des expressions lambda est expliquée **dans le chapitre 13**, avant son utilisation dans les projets.
- La recherche dichotomique est présentée **après** l'explication de l'ordre de tri et des indices.
- Le mot-clé `out` n'est utilisé dans un projet qu'en complément de son enseignement préalable au travers de `TryParse` et `TryGetValue`.
- Aucun exercice obligatoire n'exige des classes, des fichiers, de l'asynchronisme, des bases de données ou de tests automatisés externes.

## Raccord avec les fondamentaux

La deuxième partie suppose les neuf chapitres précédents, de l'installation .NET aux dates et durées. Les instructions du fil rouge font référence aux étapes Helpdesk 01 à 05 pour le **contexte**, mais leurs programmes restent indépendants afin de ne pas imposer une architecture de classes avant la partie 3.

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
