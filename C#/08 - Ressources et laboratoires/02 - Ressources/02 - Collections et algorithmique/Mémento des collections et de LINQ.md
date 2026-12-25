# Mémento — Collections et LINQ

Ce document sert à retrouver rapidement une syntaxe **après** l'avoir apprise dans son chapitre. Il ne remplace pas les explications ni les ateliers.

| Besoin | Syntaxe essentielle | Chapitre |
|---|---|---|
| Tableau fixe | `int[] valeurs = { 1, 2, 3 };` | 10 |
| Longueur d'un tableau | `valeurs.Length` | 10 |
| Matrice | `int[,] grille = new int[2, 3];` | 10 |
| Dimensions | `grille.GetLength(0)` et `grille.GetLength(1)` | 10 |
| Valeur nullable | `int? note = null;` et `note.HasValue` | 10 |
| Liste dynamique | `List<int> nombres = new();` | 11 |
| Ajouter et retirer | `nombres.Add(5);` et `nombres.Remove(5);` | 11 |
| Trier une liste | `nombres.Sort();` | 11 |
| Dictionnaire | `Dictionary<string,int> durees = new();` | 12 |
| Recherche sûre | `durees.TryGetValue(cle, out int minutes)` | 12 |
| Ensemble sans doublons | `HashSet<string> noms = new(StringComparer.OrdinalIgnoreCase);` | 12 |
| Filtrer | `valeurs.Where(x => x >= 10)` | 13 |
| Transformer | `valeurs.Select(x => x * 2)` | 13 |
| Trier sans changer la source | `valeurs.OrderBy(x => x).ToList()` | 13 |
| Grouper | `tickets.GroupBy(t => t.Equipe)` | 13 |
| Tester la présence | `valeurs.Any(x => x > 10)` | 13 |
| Recherche simple | Boucle de gauche à droite, premier indice trouvé | 14 |
| Recherche dichotomique | Réduire l'intervalle dans un **tableau trié** | 14 |

## Choisir la collection

- **Tableau :** nombre de places fixe et accès par indice.
- **Liste :** ajout et suppression fréquents, ordre et doublons autorisés.
- **Dictionnaire :** associer une clé unique à une valeur.
- **Ensemble :** conserver des valeurs uniques et tester leur appartenance.

## Obsidian et opérateurs

Écris les opérateurs dans des backticks : `=`, `==`, `=>`, `>=`. Dans un programme C#, utilise un bloc de code avec le langage `csharp`. Les expressions DataviewJS doivent rester dans leur propre bloc `dataviewjs` dans le tableau de bord ; **aucun exercice ne nécessite DataviewJS**.

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
