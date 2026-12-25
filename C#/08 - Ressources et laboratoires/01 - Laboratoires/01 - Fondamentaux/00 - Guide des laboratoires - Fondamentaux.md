# Démarrer les laboratoires C#

Un petit projet console **complet** accompagne chacun des neuf chapitres. Leur rôle est de te permettre de lancer une démonstration sans devoir reconstituer un projet `.csproj`. Les **ateliers restent à faire par toi-même** : les programmes de démonstration ne constituent pas tous leurs corrigés.

## Prérequis

Installe le SDK .NET 10, puis vérifie `dotnet --version`.

## Exécuter un laboratoire

Ouvre un terminal **dans le dossier du laboratoire choisi** (`01 - Premier programme` par exemple), puis lance :

```powershell
dotnet build
dotnet run
```

Les laboratoires avec saisie te demanderont des réponses au clavier. Leur nom suit l'ordre du sommaire. Chaque exemple utilise des **instructions de premier niveau**, compatibles avec les projets console C# modernes.

## Pour résoudre un atelier

Ne remplace pas le code du laboratoire original si tu souhaites le conserver : crée un projet séparé avec `dotnet new console -n MonAtelier --framework net10.0` ou copie le dossier du laboratoire sous un autre nom. Un seul fichier `Program.cs` avec des instructions de premier niveau suffit dans chaque projet.

**Limite de contrôle :** la structure et la syntaxe apparente des programmes ont été contrôlées sans compilation réelle dans l'environnement de production, où le SDK .NET n'est pas installé. Exécute `dotnet build` sur ta machine et signale toute erreur rencontrée.
