# Exécuter les laboratoires — Collections et algorithmique

Ce dossier contient cinq petits programmes **autonomes**, chacun associé à un chapitre. Ils permettent de reproduire les démonstrations et d'observer des résultats connus. Ils ne remplacent pas les ateliers à résoudre seul.

## Préparer l'environnement

1. Installer le **SDK .NET 10**, déjà nécessaire pour la partie Fondamentaux.
2. Vérifier l'installation avec `dotnet --version`.
3. Ouvrir un terminal **dans le dossier du laboratoire choisi**, là où se trouve son fichier `.csproj`.
4. Exécuter `dotnet run`. Si plusieurs `.csproj` sont présents au même niveau, préciser `dotnet run --project NomDuProjet.csproj`.

| Chapitre | Laboratoire | Résultats principaux |
|---|---|---|
| 10 | `10 - Tableaux et matrices` | 190 minutes au total ; techniciens 3 et 6 |
| 11 | `11 - Listes dynamiques` | Liste mise à jour ; durées `20, 35` |
| 12 | `12 - Dictionnaires et ensembles` | 3 tickets, 1 doublon ; 2 noms distincts |
| 13 | `13 - Requêtes LINQ` | Total 140 ; Réseau 80, Support 60 |
| 14 | `14 - Recherches et tri` | Quatre tests `OK` ; tri `1, 3, 7, 9` |

Le séparateur décimal varie avec la culture de ta machine. Les tests de chaînes doivent comparer les **valeurs** plutôt qu'une mise en forme régionale non imposée.

## Si l'exécution échoue

- SDK non reconnu : vérifier que le **SDK**, pas uniquement le runtime, est installé.
- `NETSDK1045` : le SDK est trop ancien pour `net10.0`.
- Deux fichiers `Program.cs` dans le même projet : n'ouvre qu'un dossier de laboratoire à la fois.
- `InvalidOperationException` pendant un `foreach` : vérifie qu'aucun élément de la liste n'est ajouté/supprimé dans cette boucle.

> [!note] Tests effectués pour le livrable
> L'archive a été contrôlée statiquement ; l'environnement de fabrication n'avait pas de moteur .NET. Les commandes ci-dessus sont destinées à une exécution locale réelle.

[[00 - Sommaire des collections et de l'algorithmique|Sommaire]]
