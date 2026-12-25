---
title: "Chapitre 30 — Gérer la configuration, les ressources et les cultures"
type: cours
parcours: csharp-applications-v1
ordre: 30
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 30 — Gérer la configuration, les ressources et les cultures

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Séparer configuration et code, formater correctement les valeurs et organiser des textes localisés.

**Prérequis :** Chapitre 09 : dates ; chapitre 23 : JSON ; chapitre 25 : interface Windows ; chapitre 28 : chaîne de connexion hors du code.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Lire une configuration sans publier un secret

Une configuration change selon la machine : répertoire de données, nom d'une application, serveur SQL. Utilise `Environment.GetEnvironmentVariable` pour les secrets et les valeurs dépendantes de la machine. Une valeur absente doit avoir un comportement explicite.

```csharp
string repertoire = Environment.GetEnvironmentVariable("HELPDESK_REPERTOIRE")
    ?? Path.Combine(AppContext.BaseDirectory, "donnees");
Directory.CreateDirectory(repertoire);
Console.WriteLine($"Données : {repertoire}");
```

La variable peut être définie uniquement pour la session PowerShell : `$env:HELPDESK_REPERTOIRE = 'C:\Temp\HelpdeskExercices'`. **N'écris pas de mot de passe dans le dépôt Git, dans un `appsettings.json` partagé ou dans les captures d'écran.**


### 2. Lire un petit fichier de préférences JSON

Pour les réglages non secrets, crée dans le dossier de sortie un `preferences.json` :

```json
{"NomApplication":"Helpdesk","TaillePage":20}
```

Le code peut le charger :

```csharp
using System.Text.Json;
string fichier = Path.Combine(AppContext.BaseDirectory, "preferences.json");
Preferences? p = JsonSerializer.Deserialize<Preferences>(File.ReadAllText(fichier));
Console.WriteLine(p?.NomApplication ?? "Helpdesk");

public sealed class Preferences
{
    public string NomApplication { get; set; } = "Helpdesk";
    public int TaillePage { get; set; } = 20;
}
```

Le fichier doit se trouver **dans le même dossier que l'exécutable**, pas seulement à la racine du projet. Pour l'y copier au build, ajoute dans le `.csproj` :

```xml
<ItemGroup>
  <None Update="preferences.json" CopyToOutputDirectory="PreserveNewest" />
</ItemGroup>
```

En production, valide les réglages après lecture ; les valeurs JSON ne sont pas automatiquement fiables.


### 3. Cultures, nombres et ressources traduites

`CultureInfo` contrôle le rendu d'une date ou d'un montant, et peut servir à analyser une saisie au format attendu. Pour un échange technique stable, on utilise parfois `CultureInfo.InvariantCulture`. Pour l'affichage à un utilisateur français, préfère `fr-FR` :

```csharp
using System.Globalization;
CultureInfo fr = CultureInfo.GetCultureInfo("fr-FR");
CultureInfo en = CultureInfo.GetCultureInfo("en-US");
decimal montant = 1234.50m;
Console.WriteLine(montant.ToString("N2", fr));
Console.WriteLine(montant.ToString("N2", en));
```

Ne compare pas les deux chaînes par égalité : elles utilisent des séparateurs différents. Les **ressources `.resx`** permettent de regrouper les textes de l'interface et leurs traductions. Dans le laboratoire facultatif, `Messages.resx` et `Messages.fr.resx` sont intégrés au projet, puis interrogés avec `ResourceManager` pour afficher `Welcome` en anglais et `Bienvenue` en français. N'utilise pas des textes codés en dur dans chaque bouton d'une application à traduire.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 30.1 — Choisir un dossier sans le coder en dur
> **Consigne :** Lis la variable d’environnement `HELPDESK_REPERTOIRE`. Si elle manque, utilise `donnees` sous le dossier de l’application et crée ce dossier.
>
> **Résultat attendu :** Un chemin existe dans les deux situations.
>
> > [!tip]- Indice facultatif
> > Combine `GetEnvironmentVariable`, `??`, `Path.Combine` et `CreateDirectory`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > string dossier = Environment.GetEnvironmentVariable("HELPDESK_REPERTOIRE")
> >     ?? Path.Combine(AppContext.BaseDirectory, "donnees");
> > Directory.CreateDirectory(dossier);
> > Console.WriteLine(Directory.Exists(dossier)); // True
> > ```
> >
> > **Pourquoi :** Le programme est transportable : il ne suppose pas que tout le monde possède `C:\Users\...`.
> >
> > **Tests complémentaires :** Exécute avec et sans variable définie.
>


> [!question]- Atelier 30.2 — Afficher des coûts selon deux cultures
> **Consigne :** Affiche `1234.5m` en `fr-FR` puis en `en-US`, en utilisant deux décimales.
>
> **Résultat attendu :** Deux formats distincts avec la même valeur numérique.
>
> > [!tip]- Indice facultatif
> > `ToString("N2", culture)`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Globalization;
> > decimal valeur = 1234.5m;
> > Console.WriteLine(valeur.ToString("N2", CultureInfo.GetCultureInfo("fr-FR")));
> > Console.WriteLine(valeur.ToString("N2", CultureInfo.GetCultureInfo("en-US")));
> > ```
> >
> > **Pourquoi :** La localisation modifie la représentation textuelle, pas le montant sous-jacent.
> >
> > **Tests complémentaires :** Teste une valeur négative ; le code ne doit pas modifier les chiffres.
>


> [!question]- Atelier 30.3 — Charger une préférence avec valeur de secours
> **Consigne :** Lis `preferences.json` contenant le nom d’application. S’il n’existe pas, affiche `Helpdesk` ; s’il existe et est valide, affiche la valeur du document.
>
> **Résultat attendu :** Deux scénarios distincts, sans écriture destructive.
>
> > [!tip]- Indice facultatif
> > Teste `File.Exists` puis `JsonSerializer.Deserialize`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > using System.Text.Json;
> > string fichier = Path.Combine(AppContext.BaseDirectory, "preferences.json");
> > if (!File.Exists(fichier)) Console.WriteLine("Helpdesk");
> > else
> > {
> >     Preferences? p = JsonSerializer.Deserialize<Preferences>(File.ReadAllText(fichier));
> >     Console.WriteLine(p?.NomApplication ?? "Helpdesk");
> > }
> > public sealed class Preferences
> > {
> >     public string NomApplication { get; set; } = "Helpdesk";
> > }
> > ```
> >
> > **Pourquoi :** La valeur de secours couvre uniquement l’absence de réglage ; un JSON incorrect reste une erreur à signaler.
> >
> > **Tests complémentaires :** Teste sans fichier puis avec `{"NomApplication":"Support"}`.
>


## Bilan et prochaine étape

**Tu dois savoir :** Séparer configuration et code, formater correctement les valeurs et organiser des textes localisés.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Nous allons maintenant produire des builds vérifiables et distribuer l’application sur la machine cible.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 29 - Afficher et actualiser les données dans DataGridView]]

**Suivant :** [[Chapitre 31 - Compiler, tester, publier et distribuer une application]]
