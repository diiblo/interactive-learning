# Mémento — C# fondamentaux

| Besoin | Code / commande | Enseigné |
|---|---|---|
| Créer un projet | `dotnet new console -n Essai --framework net10.0` | 01 |
| Exécuter | `dotnet run` | 01 |
| Afficher une ligne | `Console.WriteLine("Bonjour");` | 01 |
| Lire du texte | `string texte = Console.ReadLine() ?? "";` | 02 |
| Créer un entier | `int nombre = 3;` | 03 |
| Montant | `decimal prix = 12.50m;` | 03 |
| Calculer | `decimal total = prix * nombre;` | 04 |
| Condition | `if (nombre > 0) { ... }` | 05 |
| Lire un entier sans planter | `int.TryParse(texte, out int nombre)` | 05 |
| Répéter | `for (int i = 1; i <= 3; i++) { ... }` | 06 |
| Méthode | `static int Doubler(int n) { return n * 2; }` | 07 |
| Nettoyer le texte | `texte.Trim().ToUpperInvariant()` | 08 |
| Définir une date | `new DateOnly(2026, 11, 15)` | 09 |

Ce mémento sert à retrouver une syntaxe **déjà enseignée** : ne saute pas les chapitres pour mémoriser des exemples hors contexte.
