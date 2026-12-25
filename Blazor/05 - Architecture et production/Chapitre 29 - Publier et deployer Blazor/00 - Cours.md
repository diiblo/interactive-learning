---
type: cours
parcours: blazor
lot: 10
chapitre: 29
tags: [blazor, cours, lot-10]
---


# Chapitre 29 — Publier et déployer une application Blazor

**Objectif :** passer d'un projet qui fonctionne en développement à une application installable, vérifiable et récupérable après incident. Trois cibles sont étudiées : **IIS**, **Docker** et **Azure App Service**.

**Prérequis :** chapitres 21–26 (Identity, données et sécurité). **Laboratoire :** copie de BlazorLab ou de TeamDesk sans secrets réels ; une cible locale suffit pour les premiers exercices.

## 1. Build, publish, déploiement : trois opérations distinctes

`dotnet build` compile ; `dotnet test` vérifie les tests ; `dotnet publish -c Release -o ./publish` prépare les fichiers distribuables. Publier ne signifie pas que le site est démarré ni que ses dépendances (SQL Server, configuration, certificats) sont disponibles.

```bash
dotnet restore
dotnet build -c Release --no-restore
dotnet test -c Release --no-build
dotnet publish ./BlazorLab/BlazorLab.csproj -c Release -o ./out/publish
```

**Adapte les chemins** à ta solution. Si la sortie du publish se trouve sous un dossier de sources inclus par le projet, elle risque d'être recopiée au build : préfère un dossier `out` extérieur au projet. `dotnet test --no-build` suppose que les projets de test ont été compilés dans la même configuration. Vérifier explicitement la présence de la DLL, des ressources statiques et de `web.config` selon la cible.

## 2. Configuration de production

Définis `ASPNETCORE_ENVIRONMENT=Production` et les valeurs de configuration propres à la cible. La chaîne de connexion, les clés d'API et les certificats ne doivent pas être committés dans Git ni intégrés à l'image Docker. Utilise variables d'environnement, secrets de plateforme ou identité managée.

Pour une application Identity, prépare **la gestion durable des clés Data Protection**, les migrations exécutées par une procédure maîtrisée, le HTTPS, les journaux, la politique de sauvegarde/restauration et un point de contrôle de santé. Si des cookies sont invalidés à chaque redémarrage, examine la persistance des clés. Les migrations automatiques au démarrage ne sont pas une stratégie de production universelle.

Exemple de point de santé minimal :

```csharp
builder.Services.AddHealthChecks(); // services, avant builder.Build()
// ... après builder.Build(), avant app.Run()
app.MapHealthChecks("/health/live");
```

Ce contrôle dit seulement que le processus répond : il ne vérifie pas la base. Choisis une autre sonde pour la **readiness** si l'application dépend de SQL Server. Ne publie pas un diagnostic détaillé anonyme.

## 3. IIS (Windows Server)

Sur un serveur Windows de formation : installer IIS et le **.NET Hosting Bundle** adapté à .NET 10, créer un pool d'applications et un site, copier les fichiers du publish, paramétrer le chemin et l'identité du processus, activer HTTPS, puis consulter les journaux en cas d'échec. Ne pas placer les secrets dans `wwwroot`. Vérifier que l'identité IIS possède seulement les droits nécessaires et que la base est joignable.

**Particularité Interactive Server :** les connexions temps réel nécessitent WebSocket/SignalR ou la prise en charge adéquate de leur transport ; vérifie la topologie et les affinités de session selon ton hébergement. Si tu répartis l'application sur plusieurs instances, pense aux clés partagées et à la stratégie de montée en charge.

## 4. Docker : construire et tester une image

Exemple à déposer à la **racine du dépôt** ; suppose un projet serveur `BlazorLab/BlazorLab.csproj` :

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY BlazorLab/BlazorLab.csproj BlazorLab/
RUN dotnet restore BlazorLab/BlazorLab.csproj
COPY BlazorLab/ BlazorLab/
RUN dotnet publish BlazorLab/BlazorLab.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "BlazorLab.dll"]
```

Si ton solution a d'autres projets référencés (ex. `.Client`), le Dockerfile doit **copier leurs `.csproj` et sources aussi**, et restaurer la solution : ne suppose pas que cet exemple fonctionne sans adaptation. Utilise un `.dockerignore` pour exclure `.git`, `bin`, `obj`, les secrets et les dossiers `out`.

```bash
docker build -t blazorlab:local .
docker run --rm --name blazorlab -p 8080:8080 blazorlab:local
```

Teste `http://localhost:8080` puis la route `/health/live`, depuis l'hôte. Pour une base distante, fournir sa chaîne via un mécanisme de secret ; `localhost` **dans un conteneur** désigne le conteneur, pas le SQL Server de ton PC. Ne publie pas SQL Server sur Internet pour résoudre un problème réseau local.

## 5. Azure App Service

Créer un App Service .NET 10 avec HTTPS, un stockage de secrets/configuration adapté, une base de données accessible, puis déployer les fichiers générés par `dotnet publish` ou un workflow GitHub Actions. La région, le plan et les services associés ont un **coût possible** ; ne crée pas une ressource payante pour simplement terminer le TP, utilise un environnement de démonstration si disponible.

Vérifie la configuration `Production`, les journaux, la route de santé, la connexion à la base, les cookies Identity et les fonctionnalités interactives. Sépare **identifiants du dépôt et de l'hébergement** ; préfère l'authentification GitHub → Azure par OpenID Connect à des secrets de longue durée lorsque c'est possible.

## 6. Recette et retour arrière

Avant : compiler, tester, vérifier le schéma SQL, sauvegarder les données, conserver le package N−1. Après : vérifier page publique, connexion, navigation Interactive Server, lecture/écriture autorisée, refus d'accès croisé, journaux et santé. Pour un déploiement raté : basculer vers un package précédent **compatible avec le schéma**, restaurer la configuration si nécessaire et documenter l'incident.

### À retenir

- La commande `publish` **prépare** ; la recette prouve le fonctionnement.
- Docker ne supprime ni le besoin de secrets ni celui de sauvegardes SQL.
- Il faut tester les **pages interactives**, pas seulement le premier HTML.
- IIS, Docker et Azure restent trois cibles différentes ; comparer leurs exigences plutôt que les mélanger.

**À faire :** 6 TP, avec au moins un déploiement local réellement testé. [[01 - Tableau de bord|Suivi central]].

### Documentation officielle

- [Hébergement et déploiement de Blazor (.NET 10)](https://learn.microsoft.com/en-us/aspnet/core/blazor/host-and-deploy/?view=aspnetcore-10.0)
- [ASP.NET Core dans Docker](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/docker/building-net-docker-images?view=aspnetcore-10.0)
- [Publier ASP.NET Core dans IIS](https://learn.microsoft.com/en-us/aspnet/core/tutorials/publish-to-iis?view=aspnetcore-10.0)
- [Azure App Service .NET](https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore)
