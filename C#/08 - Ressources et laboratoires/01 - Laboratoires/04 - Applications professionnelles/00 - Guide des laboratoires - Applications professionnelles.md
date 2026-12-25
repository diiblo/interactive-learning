# Guide des laboratoires — Applications professionnelles

Les laboratoires contiennent de **vrais fichiers `Program.cs` et `.csproj`**. Ils sont indépendants les uns des autres : ouvre **un seul dossier** à la fois. Pour chaque exercice autonome, écris ta propre variante après avoir d'abord exécuté le laboratoire.

## Prérequis

1. Installe le [SDK .NET 10](https://dotnet.microsoft.com/download/dotnet/10.0) ; vérifie `dotnet --version`.
2. Depuis le dossier du chapitre, lance `dotnet run` dans un terminal. Le SDK restaure les dépendances si nécessaire.
3. Pour Windows Forms, exécute **sur Windows** ; ce n'est pas une application console.
4. Pour SQL Server, exécute d’abord **`Initialiser_Helpdesk.sql`** dans SSMS, puis renseigne la variable `HELPDESK_SQL_CONNECTION` (chapitre 28).

| Chapitre | Dossier | Environnement |
|---|---|---|
| 22 | `Chapitre 22 - Fichiers` | Console .NET 10 |
| 23 | `Chapitre 23 - JSON` | Console .NET 10 |
| 24 | `Chapitre 24 - Evenements` | Console .NET 10 |
| 25 | `Chapitre 25 - FenetreWinForms` | Windows 10/11 |
| 26 | `Chapitre 26 - DialogueWinForms` | Windows 10/11 |
| 27 | `Chapitre 27 - AnnulationAsynchrone` | Console .NET 10 |
| 28 | `Chapitre 28 - LectureSqlServer` | SQL Server + NuGet |
| 29 | `Chapitre 29 - GrilleWinForms` | Windows 10/11 |
| 30 | `Chapitre 30 - Cultures` | Console .NET 10 |
| 31 | `Chapitre 31 - Verifications` | Console .NET 10 |
| 32 | `Chapitre 32 - ProprietesCSharp14` | Console .NET 10 |

## Exécution illustrée

```powershell
cd "Chapitre 22 - Fichiers"
dotnet run
```

Depuis un dossier extérieur, utilise `dotnet run --project "chemin/du/DemoChapitre22.csproj"`.

> [!warning] Tests déclarés
> Ces sources n’ont pas été compilées dans l’environnement de création faute de SDK .NET 10. Les vérifications statiques ne remplacent pas `dotnet build`, en particulier pour WinForms et `Microsoft.Data.SqlClient`. Si le build échoue, commence par vérifier la version .NET, le système Windows, la restauration NuGet et la chaîne de connexion.

## SQL Server et protection des données

La base du laboratoire se nomme **`LBD_Helpdesk`**. Les scripts d’initialisation utilisent `IF NOT EXISTS` et ne détruisent aucune table existante. Ne teste pas ces commandes sur une instance de production. Les requêtes d’insertion des ateliers peuvent ajouter des lignes : pour retrouver trois lignes initiales, utilise une instance de laboratoire neuve plutôt que de supprimer les données d'un autre utilisateur.

En PowerShell, pour une instance locale de test Windows autorisant l'authentification intégrée :

```powershell
$env:HELPDESK_SQL_CONNECTION = 'Server=localhost;Database=LBD_Helpdesk;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;'
```

N’utilise `TrustServerCertificate=True` que dans ce laboratoire local : en production, vérifie la chaîne de confiance du certificat. Les projets de démonstration ne contiennent aucun mot de passe.

[[00 - Sommaire des applications professionnelles|Sommaire]] · [[00 - Accueil|Accueil]]
