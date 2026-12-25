# Extraits TeamDesk — intégration progressive

Les fichiers du répertoire **ne constituent pas une application autonome**. Ils supposent un projet `TeamDesk` généré avec `dotnet new blazor` (.NET 10), mode Interactive Server, *Individual accounts*, puis le provider EF Core choisi.

1. Génère la Blazor Web App et vérifie le login Identity.
2. Installe le provider `Microsoft.EntityFrameworkCore.Sqlite` (version compatible avec EF Core 10).
3. Copie `Domain/`, `Data/`, `Services/` et la page `Components/Pages/MyTasks.razor` dans le projet serveur TeamDesk. `@rendermode InteractiveServer` suppose le mode configuré et l'import `@using static Microsoft.AspNetCore.Components.Web.RenderMode` fourni par le modèle.
4. Intègre **seulement** les lignes de `Program-ajouts.cs.txt` au `Program.cs` existant. Ne remplace pas le code d'authentification généré.
5. Fournis la chaîne `ConnectionStrings:TeamDeskBusiness` via configuration locale hors versionnage, puis crée et applique les migrations du **contexte métier**. Le contexte Identity utilise ses propres migrations.
6. Connecte-toi, crée un projet avec `CreateProjectAsync`, puis une tâche avec `CreateTaskAsync`, en passant le `ClaimsPrincipal` obtenu côté serveur via `AuthenticationStateProvider`. Ajoute toi-même les formulaires, l'adhésion à un projet et le dashboard.

`MyTasks.razor` montre seulement la **lecture sécurisée** ; compléter la saisie, les membres et les tableaux de bord dans les étapes du projet. Il peut y avoir des ajustements de namespaces, imports et configuration selon le modèle généré et les packages installés.

**Sécurité :** ne jamais exposer une opération `ProjectAccessService` dans une API sans vérifier le `ClaimsPrincipal` authentifié issu du serveur ; ne jamais faire confiance au user ID transmis par le navigateur. Les extraits n'ont pas été compilés dans cette session. Utiliser le cahier de recette pour les valider réellement.
