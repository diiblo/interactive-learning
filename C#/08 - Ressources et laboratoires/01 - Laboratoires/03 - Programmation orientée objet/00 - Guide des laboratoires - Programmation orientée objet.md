# Guide des laboratoires — Programmation orientée objet

Les laboratoires proposent un **programme de démonstration par chapitre**, sans reprendre intégralement les corrigés des ateliers. Ils servent à découvrir la syntaxe puis à la modifier.

## Utilisation

1. Ouvre un terminal dans le dossier de laboratoire voulu.
2. Vérifie `dotnet --version` (SDK .NET 10 attendu).
3. Exécute `dotnet run`. Chaque dossier 15 à 20 contient un seul `.csproj` et un seul `Program.cs`.
4. Modifie une donnée ; prédis le résultat puis exécute de nouveau.

## Dossiers

- **15 — Premiers objets :** instances et liste de tickets.
- **16 — Données protégées :** création contrôlée et validation des durées.
- **17 — Héritages :** calculs de coûts polymorphes.
- **18 — Interfaces :** notifications console et mémoire.
- **19 — Types génériques et records :** copie descriptive sans mutation.
- **20 — Exceptions :** débit refusé sans altération du solde.
- **21 — Bibliothèque et vérifications :** **trois projets distincts** ; exécute depuis ce dossier :

```powershell
 dotnet run --project Helpdesk.Console/Helpdesk.Console.csproj
 dotnet run --project Helpdesk.Verifications/Helpdesk.Verifications.csproj
```

La console de vérification doit afficher `9 vérifications réussies`. Les projets référencent explicitement `Helpdesk.Metier` dans leurs fichiers `.csproj` : aucune commande de création supplémentaire n'est requise pour cette démonstration.

> [!warning] Attention aux copies de code
> Les exemples d’un même chapitre redéfinissent parfois `Ticket`, `Intervention` ou `INotification`. Ce sont des **alternatives indépendantes**, à lancer séparément. Ne colle pas tous les blocs à la suite dans le même `Program.cs`.

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
