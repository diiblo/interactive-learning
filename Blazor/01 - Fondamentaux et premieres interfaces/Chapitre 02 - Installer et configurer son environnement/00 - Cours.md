---
type: cours
parcours: blazor
chapitre: 2
partie: 1
statut: a-faire
tags: [blazor, cours, environnement]
---
# Chapitre 02 — Installer et configurer l'environnement de développement

> **Objectif pratique :** disposer d'un environnement reproductible et diagnostiquer les problèmes d'installation sans changer de méthode à chaque atelier.
>
> **Prérequis :** chapitre 01. **Livrable :** dossier `BlazorLab`, application compilée, ouverte dans un navigateur, code initial sous Git.

## 1. Les quatre outils du laboratoire

1. **SDK .NET 10** : crée, compile et lance les projets. Le SDK inclut les outils nécessaires au développement ; le runtime seul ne suffit pas pour compiler.
2. **Éditeur / IDE** : Visual Studio avec la charge de travail **Développement ASP.NET et web**, ou Visual Studio Code avec C# Dev Kit.
3. **Navigateur moderne** : pour vérifier les pages et les messages du navigateur.
4. **Git** : pour conserver une version stable du laboratoire avant les exercices suivants.

**Choix de simplicité :** toutes les manipulations indispensables pourront être réalisées en terminal avec `dotnet`, même si tu utilises Visual Studio.

## 2. Vérifier l'installation

Ouvre PowerShell, Windows Terminal, ou un terminal intégré à ton éditeur.

```powershell
dotnet --info
dotnet --list-sdks
dotnet --version
```

**Résultat attendu :** au moins un SDK `10.0.xxx`. Le numéro exact du correctif varie ; ce n'est pas une erreur. `dotnet --list-sdks` liste les SDK **installés**, tandis que `dotnet --version` affiche celui **sélectionné** pour le dossier courant. Si une autre version apparaît, vérifie la présence d'un éventuel `global.json` et le répertoire d'exécution.

Si la commande est inconnue, installe le SDK officiel puis ferme et rouvre le terminal. Ne télécharge pas des exécutables trouvés sur un site non officiel.

**Téléchargement :** https://dotnet.microsoft.com/download/dotnet/10.0

## 3. Comprendre le modèle que nous utiliserons

La commande `dotnet new` instancie un modèle de projet. Le modèle recommandé pour notre laboratoire est `blazor`, c'est-à-dire une **Blazor Web App**. Les anciens modèles `blazorserver` ne sont plus le chemin de départ standard avec .NET moderne.

```powershell
dotnet new list blazor
dotnet new blazor --help
```

La commande ci-dessous servira de référence durant les 30 chapitres :

```powershell
dotnet new blazor -n BlazorLab -o BlazorLab -f net10.0 -int Server -au None --all-interactive
```

- `-n BlazorLab` : nom du projet et de son espace de noms.
- `-o BlazorLab` : dossier à créer.
- `-f net10.0` : framework ciblé.
- `-int Server` : composants interactifs côté serveur.
- `-au None` : pas d'authentification au démarrage.
- `--all-interactive` : rend le routeur et les pages interactifs globalement dans ce laboratoire.

Ne lance pas cette commande plusieurs fois dans un dossier contenant déjà un projet, sauf si tu maîtrises les conflits de fichiers. **Le projet est créé une seule fois**, puis enrichi chapitre après chapitre.

## 4. Compiler avant de lancer

```powershell
cd BlazorLab
dotnet restore
dotnet build
```

`restore` récupère les dépendances, `build` vérifie que le code peut être compilé. Le message normal de fin de compilation indique que la génération a réussi ; une version de build réussie ne prouve pas encore que l'application répond dans le navigateur.

> Si un proxy ou un réseau bloque NuGet, corrige l'accès au réseau plutôt que de supprimer au hasard des dépendances. La plupart des exemples des trois premiers chapitres utilisent les composants livrés avec ASP.NET Core.

## 5. Exécuter et observer

```powershell
dotnet run
```

Observe l'adresse affichée par le terminal (`https://localhost:...` ou `http://localhost:...` selon la configuration), puis ouvre **cette** adresse dans le navigateur. Le numéro du port est attribué à ton environnement ; ne le devine pas.

Pour travailler avec mise à jour automatique lors de modifications :

```powershell
dotnet watch run
```

Arrête avec `Ctrl + C` avant de lancer une autre session sur les mêmes ports. En cas d'avertissement sur le certificat local HTTPS, la commande suivante peut être utilisée **sur ton poste de développement** :

```powershell
dotnet dev-certs https --trust
```

N'emploie pas un certificat de développement en production.

## 6. Se repérer dans le projet créé

Structure indicative générée par le modèle Blazor Web App .NET 10 ; vérifie tes fichiers réels au lieu de supposer que toutes les versions des modèles sont identiques :

```text
BlazorLab/
├── BlazorLab.csproj
├── Program.cs
├── appsettings.json
├── Components/
│   ├── App.razor
│   ├── Routes.razor
│   ├── _Imports.razor
│   ├── Layout/
│   └── Pages/
├── wwwroot/
└── Properties/launchSettings.json
```

- `Program.cs` configure l'application web, les services et les points d'entrée.
- `Components/Pages` accueille les pages routables.
- `Components/Layout` organise le cadre visuel (navigation, barre latérale...).
- `wwwroot` stocke les ressources servies au navigateur (images, styles...).
- `.csproj` déclare notamment le framework ciblé.

Ne modifie pas encore `Program.cs` : nous découvrirons les dépendances et l'architecture plus tard.

## 7. Sauvegarder avec Git

Dans le dossier `BlazorLab` :

```powershell
git init
git status
```

Crée si nécessaire un fichier `.gitignore` contenant au minimum :

```gitignore
bin/
obj/
.vs/
.vscode/
```

Ne mets jamais des mots de passe ni des secrets dans les commits. Pour enregistrer le point de départ :

```powershell
git add .
git commit -m "chore: initialiser le laboratoire Blazor"
```

Si Git demande ton identité, configure `user.name` et `user.email` conformément aux informations que tu souhaites associer à tes commits. Git est une sauvegarde locale, pas automatiquement une publication distante.

## 8. Diagnostiquer les erreurs courantes

| Symptôme | Piste de vérification | Action contrôlée |
|---|---|---|
| `dotnet` inconnu | SDK et PATH | Réinstaller le SDK officiel, redémarrer le terminal |
| `net10.0` non pris en charge | SDK sélectionné | `dotnet --list-sdks`, vérifier `global.json` |
| Échec `restore` | réseau, proxy, source NuGet | Lire l'erreur exacte, vérifier la connectivité |
| Port déjà utilisé | autre exécution encore active | `Ctrl+C` dans l'ancienne session |
| Erreur HTTPS locale | certificat de développement | `dotnet dev-certs https --trust` |
| `git` inconnu | Git non installé | Installer Git, rouvrir le terminal |

Une erreur de compilation (`build`) ne se résout pas en changeant la couleur d'un bouton. Lis la première erreur utile et le chemin du fichier concerné.

## 9. Validation de fin de chapitre

Tu dois pouvoir recréer `BlazorLab` avec les options convenues, expliquer le rôle des fichiers principaux, compiler sans erreur et afficher la page du modèle dans ton navigateur. Une capture facultative, le résultat de `dotnet --version` et le dernier commit suffisent comme preuves.

### Passage à la pratique

Réalise les six ateliers. Ne commence le chapitre 03 qu'après un `dotnet build` réussi et une ouverture du site dans le navigateur.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 01 - Comprendre Blazor et son ecosysteme/00 - Cours|← Chapitre 01]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|Chapitre 03 →]]
