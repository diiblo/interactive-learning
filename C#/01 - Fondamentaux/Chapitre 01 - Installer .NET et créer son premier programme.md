---
title: "Chapitre 01 — Installer .NET et créer son premier programme"
type: cours
parcours: fondamentaux-csharp
ordre: 1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 01 — Installer .NET et créer son premier programme

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** installer les outils .NET, créer un projet et comprendre son exécution.

**Prérequis :** Aucun.

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Que fait réellement .NET ?

**C#** est un langage : tu écris des instructions compréhensibles par un compilateur. **.NET** est la plateforme qui fournit les outils de compilation et l'environnement nécessaire à l'exécution. Le **SDK** sert à développer ; le **runtime** sert à exécuter. Un SDK comprend le runtime, mais installer uniquement le runtime ne suffit pas pour créer un projet.

Le chemin le plus court entre une idée et un programme est :

`Code C# (.cs) → dotnet build → programme compilé → dotnet run → résultat dans le terminal`.

Un **terminal** est une fenêtre dans laquelle tu saisis des commandes. Le nom du dossier courant compte : les commandes `dotnet build` et `dotnet run` recherchent le projet dans ce dossier, sauf si tu indiques un chemin.

### 2. Installer et vérifier le SDK

Installe le **SDK .NET 10** depuis [dotnet.microsoft.com/download](https://dotnet.microsoft.com/download). Windows, macOS et Linux peuvent exécuter les chapitres 01 à 09. Visual Studio est pratique sur Windows ; VS Code ou un autre éditeur convient également. Pour les fondamentaux, aucun composant WinForms n'est requis.

Ouvre PowerShell, Terminal ou un shell, puis saisis :

```powershell
# Affiche le SDK utilisé dans ce dossier.
dotnet --version
# Affiche tous les SDK installés.
dotnet --list-sdks
# Affiche des informations sur le système et .NET.
dotnet --info
```

**Attendu :** `dotnet --list-sdks` doit contenir un SDK dont la version commence par `10.0.`. La commande `dotnet --version` peut afficher une version **plus récente** si plusieurs SDK sont installés. Si le terminal ne connaît pas `dotnet`, ferme-le, rouvre-le et vérifie que le SDK (pas seulement le runtime) a bien été installé.

### 3. Créer ton premier projet

```powershell
dotnet new console -n BonjourCSharp --framework net10.0
cd BonjourCSharp
dotnet run
```

Décodage : `new console` crée le modèle de projet ; `-n` définit son nom ; `--framework net10.0` choisit la cible ; `cd` entre dans le dossier ; `run` compile si nécessaire puis lance le programme. La console affiche un message de bienvenue.

Ouvre `Program.cs`, remplace son contenu par :

```csharp
Console.WriteLine("Bonjour, je découvre C# !");
```

Relance `dotnet run`. **Résultat :** `Bonjour, je découvre C# !`.

Cette seule ligne est un programme complet. Depuis C# 9, les *instructions de premier niveau* permettent d'éviter d'écrire immédiatement une classe `Program` et une méthode `Main`. Nous étudierons les méthodes au chapitre 07 et les classes plus tard.

### 4. Identifier les fichiers importants

| Élément | Rôle | Dois-tu le modifier maintenant ? |
|---|---|---|
| `Program.cs` | Code de ton programme | Oui |
| `BonjourCSharp.csproj` | Configuration du projet (`TargetFramework`) | Pas nécessaire |
| `obj/` | Fichiers temporaires générés | Non |
| `bin/` | Fichiers compilés | Non |

Un même fichier `Program.cs` ne doit pas contenir plusieurs programmes indépendants collés bout à bout. **Pour chaque exercice**, remplace temporairement son contenu ou crée un projet neuf avec `dotnet new console -n NomDuProjet --framework net10.0`.

### 5. Compiler, exécuter et diagnostiquer

```powershell
dotnet build                 # Vérifie que le code se compile.
dotnet run                   # Exécute le programme.
dotnet clean                 # Nettoie les sorties de compilation.
```

Une **erreur de syntaxe** empêche généralement la compilation. Un **bug logique** peut compiler et donner un résultat incorrect. Le débogueur permet de s'arrêter à un **point d'arrêt** puis de suivre l'exécution. Dans Visual Studio, F5 démarre le débogage ; F10 avance d'une instruction ; F11 entre dans l'appel d'une méthode. Ces raccourcis peuvent varier selon l'éditeur.

> [!warning] Ce que tu ne dois pas confondre
> `dotnet build` ne vérifie pas automatiquement que ton programme donne la bonne réponse. Il vérifie surtout la compilation. Les **tests d'entrées/sorties** feront partie de tous les ateliers du cours.

## Démonstration guidée — Premier programme observable

Place ce code dans `Program.cs` :

```csharp
// Deux lignes affichées dans l'ordre.
Console.WriteLine("=== Mon premier programme ===");
Console.WriteLine("Le programme est exécuté.");
```

**Résultat attendu :**

```text
=== Mon premier programme ===
Le programme est exécuté.
```

Le préfixe `//` introduit un **commentaire** : il sert au lecteur, il n'est pas exécuté. Chaque instruction C# de cet exemple se termine par `;`. Un texte littéral est entouré de guillemets doubles.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 01.1 — Afficher une carte de bienvenue
> **Objectif :** créer et lancer un projet.
>
> **Consigne :** crée un projet `BienvenueAtelier` et affiche exactement trois lignes : `Bienvenue`, `Formation C#`, `Premier lancement réussi`.
>
> **À vérifier :** trois lignes, dans cet ordre, aucune erreur lors de `dotnet run`.
>
> > [!tip]- Indice
> > Utilise trois appels à `Console.WriteLine`, pas un seul texte contenant des sauts de ligne.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine("Bienvenue");
> > Console.WriteLine("Formation C#");
> > Console.WriteLine("Premier lancement réussi");
> > ```
> > Chaque appel écrit son texte puis passe à la ligne suivante. Vérifie les majuscules et les accents en comparant avec l'énoncé.

> [!question]- Atelier 01.2 — Reconnaître les erreurs de compilation
> **Objectif :** diagnostiquer un premier problème sans le confondre avec une erreur métier.
>
> **Consigne :** exécute `Console.WriteLine("Test");`, puis enlève volontairement le `;` et lance `dotnet build`. Répare ensuite le code, relance `dotnet build` puis `dotnet run`.
>
> **À vérifier :** le build échoue lorsque le `;` manque et réussit après correction ; le résultat final est `Test`.
>
> > [!tip]- Indice
> > Lis la ligne et la position que le compilateur signale, sans chercher un problème dans l'installation.
>
> > [!success]- Corrigé expliqué
> > La version correcte est `Console.WriteLine("Test");`. Le point-virgule termine l'instruction. Une erreur de compilation est résolue en corrigeant le code, pas en exécutant `dotnet clean` au hasard.

> [!question]- Atelier 01.3 — Lire un message de débogage
> **Objectif :** distinguer deux traces d'exécution.
>
> **Consigne :** écris un programme qui affiche `Début`, `Traitement`, `Fin`, puis place un point d'arrêt sur la ligne `Traitement` et observe à quel moment il est atteint.
>
> **À vérifier :** les trois mots s'affichent dans le bon ordre lorsque l'exécution reprend.
>
> > [!tip]- Indice
> > Si tu n'as pas de débogueur, utilise les trois affichages comme traces et observe leur ordre.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine("Début");
> > Console.WriteLine("Traitement");
> > Console.WriteLine("Fin");
> > ```
> > Le programme exécute ces instructions dans l'ordre. Le point d'arrêt interrompt **avant** l'exécution de la ligne sur laquelle il est posé.

## Retenir et valider

Tu sais expliquer le rôle du SDK, reconnaître `Program.cs`, distinguer compilation et exécution, puis obtenir un résultat contrôlable.

- [x] J'ai créé un projet, réussi `dotnet build` et vérifié le résultat des trois ateliers. #suivi-csharp-fondamentaux ✅ 2026-11-18

## Travaux désormais accessibles

Continue simplement avec le chapitre suivant. Aucune activité de projet supplémentaire n’est nécessaire à cette étape.

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 02 - Afficher et saisir du texte dans la console|Chapitre suivant →]]
