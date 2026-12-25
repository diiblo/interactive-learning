---
title: "Chapitre 31 — Compiler, tester, publier et distribuer une application"
type: cours
parcours: csharp-applications-v1
ordre: 31
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 31 — Compiler, tester, publier et distribuer une application

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Compiler, vérifier et publier une application de façon reproductible, en distinguant console et WinForms.

**Prérequis :** Chapitre 21 : bibliothèque et tests ; chapitres 22–30 : exemples à livrer ; connaissance du terminal .NET.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Comprendre compilation et exécution

`dotnet restore` télécharge les packages déclarés ; `dotnet build` compile et donne des diagnostics ; `dotnet run` démarre l'application. Exécute ces commandes depuis un dossier contenant un `.csproj`, par exemple le laboratoire console du chapitre 22 :

```powershell
dotnet restore
dotnet build -c Release
dotnet run
```

Un build réussi indique que le code compile dans cet environnement, **pas** qu'il est correct sur tous les cas métiers. En cas de package indisponible, l'échec de restauration ne doit pas être présenté comme une erreur de syntaxe de tes classes.


### 2. Écrire une recette reproductible

Le chapitre 21 a montré une console de vérifications. Conservons ce principe : teste un cas nominal, un cas limite et un échec attendu. Les vérifications qui ne demandent ni réseau ni base de données devraient être exécutables sur une machine vierge dotée du SDK.

```csharp
int Total(int a, int b) => a + b;
Verifier(Total(2, 3) == 5, "addition simple");
Verifier(Total(0, 0) == 0, "zéros");
Verifier(Total(-2, 2) == 0, "signes opposés");
Console.WriteLine("3 vérifications réussies");

static void Verifier(bool condition, string message)
{
    if (!condition) throw new InvalidOperationException($"Échec : {message}");
}
```

Le code est un `Program.cs` de console autonome. Un projet xUnit peut remplacer cette technique pour des projets plus importants, mais nécessite des packages NuGet.


### 3. Publier pour un environnement explicite

Pour une application console .NET 10 destinée à Windows 64 bits :

```powershell
dotnet publish -c Release -r win-x64 --self-contained false -o ./publication
```

La sortie `publication` est un dossier contenant des fichiers nécessaires à l'exécution. Le mode `--self-contained false` exige que le runtime compatible soit présent chez le destinataire. Pour embarquer le runtime, passe `--self-contained true`, ce qui augmente la taille. Ne promets pas qu'une application **WinForms** est exécutable sur Linux : même si le SDK permet certaines compilations croisées sous configuration adaptée, son environnement graphique cible est Windows.

Une recette de livraison comprend : système cible, version .NET, dépendances SQL Server/NuGet, fichiers de configuration, procédure de démarrage et tests après copie. La publication n'est pas une preuve qu'une base SQL Server distante est accessible.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 31.1 — Compiler en Release
> **Consigne :** Depuis le projet console de ton choix, exécute `dotnet restore`, puis `dotnet build -c Release`. Note le résultat de compilation.
>
> **Résultat attendu :** Code retour nul et `Build succeeded` lorsque le SDK et les dépendances sont disponibles.
>
> > [!tip]- Indice facultatif
> > Les deux commandes sont présentées dans la première section.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > dotnet restore
> > dotnet build -c Release
> > ```
> >
> > **Pourquoi :** La restauration précède la compilation ; les messages d’erreur doivent être lus avant toute publication.
> >
> > **Tests complémentaires :** Modifie volontairement une parenthèse, vérifie que le build échoue puis annule la modification.
>


> [!question]- Atelier 31.2 — Faire échouer un test intentionnel
> **Consigne :** Crée une console de vérification de l’addition. Teste d’abord une assertion fausse, puis corrige-la et confirme l’affichage du succès.
>
> **Résultat attendu :** Le premier lancement lève `InvalidOperationException` ; le second réussit.
>
> > [!tip]- Indice facultatif
> > Utilise `Verifier(bool,string)` du chapitre.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > int somme = 2 + 3;
> > Verifier(somme == 5, "2 + 3");
> > Console.WriteLine("Vérification réussie");
> > static void Verifier(bool resultat, string message)
> > {
> >     if (!resultat) throw new InvalidOperationException(message);
> > }
> > // Pour le test d’échec, remplace temporairement 5 par 6.
> > ```
> >
> > **Pourquoi :** Un test qui peut échouer donne confiance dans les vérifications ultérieures.
> >
> > **Tests complémentaires :** Rétablis la valeur 5 avant de poursuivre.
>


> [!question]- Atelier 31.3 — Créer une publication pour Windows
> **Consigne :** Publie une console du laboratoire dans un dossier `publication` pour `win-x64` sans embarquer le runtime. Liste les fichiers générés et note le runtime requis.
>
> **Résultat attendu :** Le dossier de sortie existe ; l’exécution nécessite .NET 10 sur la machine cible.
>
> > [!tip]- Indice facultatif
> > Utilise `dotnet publish -c Release -r win-x64 --self-contained false -o ./publication`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > dotnet publish -c Release -r win-x64 --self-contained false -o ./publication
> > Get-ChildItem ./publication
> > ```
> >
> > **Pourquoi :** La cible et le type de distribution sont explicités ; un ZIP de sources ne se confond pas avec une publication binaire.
> >
> > **Tests complémentaires :** Recommence avec une sortie différente et compare les dossiers.
>


## Bilan et prochaine étape

**Tu dois savoir :** Compiler, vérifier et publier une application de façon reproductible, en distinguant console et WinForms.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** La partie principale est prête à être distribuée. Le dernier chapitre présente quelques nouveautés de C# 14 sans les imposer dans le code qui doit rester facile à maintenir.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 30 - Gérer la configuration, les ressources et les cultures]]

**Suivant :** [[Chapitre 32 - Découvrir les nouveautés du langage version 14]]
