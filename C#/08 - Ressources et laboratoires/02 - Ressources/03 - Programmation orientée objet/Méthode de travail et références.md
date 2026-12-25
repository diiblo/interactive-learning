# Méthode de travail et références

## Une leçon, un test concret

1. Lis l'objectif et les prérequis.
2. Copie une **démonstration entière à la fois** dans `Program.cs` ; certains blocs redéfinissent volontairement la même classe et ne doivent pas être collés ensemble.
3. Exécute avec `dotnet run` depuis le dossier du projet.
4. Ferme le bloc de correction, réalise l'atelier et vérifie les sorties.
5. Après un échec, relis la section qui explique la notion en cause et ouvre seulement l'indice nécessaire.
6. Coche la validation du chapitre uniquement après les tests demandés.

## Prérequis techniques

- .NET SDK 10 installé, `dotnet --version` fonctionnel.
- Un éditeur texte / VS Code / Visual Studio (au choix).
- Aucune dépendance réseau ni base de données pour les laboratoires 15–20.
- Le chapitre 21 utilise plusieurs projets locaux. Le projet de tests xUnit est **facultatif** et nécessite la restauration de packages NuGet ; la console de vérification obligatoire fonctionne sans cela.

## Références techniques officielles

- [Classes, objets, records et structures](https://learn.microsoft.com/fr-fr/dotnet/csharp/fundamentals/object-oriented/)
- [Héritage en C#](https://learn.microsoft.com/fr-fr/dotnet/csharp/fundamentals/object-oriented/inheritance)
- [Interfaces](https://learn.microsoft.com/fr-fr/dotnet/csharp/fundamentals/types/interfaces)
- [Exceptions C#](https://learn.microsoft.com/fr-fr/dotnet/csharp/fundamentals/exceptions/)
- [CLI .NET — référencer un projet](https://learn.microsoft.com/fr-fr/dotnet/core/tools/dotnet-add-reference)
- [CLI .NET — solutions](https://learn.microsoft.com/fr-fr/dotnet/core/tools/dotnet-sln)

Ces pages Microsoft servent de références techniques ; la progression, les ateliers et les mises en situation sont rédigés pour ce parcours.

## Vérifier un résultat

Les exemples isolés montrent des sorties attendues et les laboratoires fournissent un programme exécutable. Si tu rencontres un écart, vérifie d'abord que tu n'as pas collé **deux exemples alternatifs contenant la même classe** dans un seul fichier. Lorsque l'exercice utilise plusieurs projets, suis les noms des fichiers.

[[00 - Sommaire de la programmation orientée objet|Sommaire]]
