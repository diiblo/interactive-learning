---
title: "Chapitre 02 — Afficher et saisir du texte dans la console"
type: cours
parcours: fondamentaux-csharp
ordre: 2
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 02 — Afficher et saisir du texte dans la console

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** interagir avec une personne depuis une application console.

**Prérequis :** [[Chapitre 01 - Installer .NET et créer son premier programme]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Afficher du texte : `WriteLine` et `Write`

Une application console communique avec l'utilisateur à travers des **sorties** (texte affiché) et des **entrées** (texte saisi au clavier). Les instructions s'exécutent dans leur ordre d'écriture.

```csharp
Console.WriteLine("Première ligne");
Console.Write("Même ");
Console.WriteLine("ligne");
```

**Résultat :**

```text
Première ligne
Même ligne
```

`WriteLine` ajoute une fin de ligne ; `Write` n'en ajoute pas. Une chaîne vide `""` n'affiche rien, mais `WriteLine("")` crée une ligne vide. Les guillemets délimitent le texte, ils n'apparaissent pas dans l'affichage.

### 2. Lire une réponse avec `ReadLine`

```csharp
Console.Write("Comment t'appelles-tu ? ");
string? prenomSaisi = Console.ReadLine();
Console.WriteLine($"Bienvenue {prenomSaisi} !");
```

**Déroulé :** le programme affiche une question ; il **attend** que tu saisisses une réponse et appuies sur Entrée ; il affiche ensuite la phrase. Le symbole `$` devant une chaîne permet une **interpolation** : entre `{...}`, le programme insère la valeur d'une expression.

`Console.ReadLine()` renvoie normalement du texte (`string`), mais peut aussi renvoyer **`null`** si l'entrée est fermée. Le `?` de `string?` indique qu'une absence de valeur est possible. À ce stade, nous allons apprendre à remplacer simplement l'absence de réponse par une chaîne vide.

```csharp
Console.Write("Ville ? ");
string ville = Console.ReadLine() ?? "";
Console.WriteLine($"Ville : {ville}");
```

L'opérateur **`??`** signifie ici : « utiliser le résultat de gauche s'il existe ; sinon prendre le texte vide de droite ». Une chaîne vide n'est pas une réponse valide à toutes les questions, mais c'est un point de départ sûr. La validation métier d'une saisie sera enseignée aux chapitres 05 et 08.

### 3. Les séquences spéciales dans une chaîne

Les caractères `\n` et `\t` servent à insérer respectivement un saut de ligne et une tabulation. Pour afficher un guillemet dans une chaîne, écris `\"`.

```csharp
Console.WriteLine("Article\tQuantité");
Console.WriteLine("Clavier\t2");
Console.WriteLine("Elle répond : \"oui\"");
```

**Attention :** une tabulation n'assure pas toujours des colonnes parfaitement alignées ; nous verrons le formatage au chapitre 08. Pour des énoncés d'exercices avec une sortie exacte, préfère souvent plusieurs `WriteLine`.

### 4. Ce qui est du texte et ce qui est un nombre

La saisie `"42"` reste du **texte**, même si elle contient les chiffres 4 et 2. Pour effectuer des additions et d'autres calculs, il faudra déclarer des types numériques et effectuer des conversions : c'est l'objet des chapitres 03 et 04. **Ne tente pas de calculer un âge ici.**

### 5. Les erreurs courantes

| Symptôme | Cause fréquente | Correction |
|---|---|---|
| Les mots sont collés | Deux `Write` sans espace | Ajouter un espace explicitement |
| La console semble bloquée | `ReadLine` attend une entrée | Taper une réponse puis Entrée |
| `{prenom}` s'affiche littéralement | Absence de `$` | Utiliser `$"...{prenom}..."` |
| La réponse est vide | Entrée pressée sans texte | Observer le cas ; validation plus tard |

## Démonstration guidée — Une carte de visite interactive

Remplace `Program.cs` par ce programme **complet** :

```csharp
Console.WriteLine("=== Carte de visite ===");
Console.Write("Ton prénom : ");
string prenom = Console.ReadLine() ?? "";
Console.Write("Ta ville : ");
string ville = Console.ReadLine() ?? "";
Console.WriteLine();
Console.WriteLine($"Prénom : {prenom}");
Console.WriteLine($"Ville : {ville}");
```

**Test :** saisis `Noor`, puis `Lille`. Les deux dernières lignes doivent être `Prénom : Noor` et `Ville : Lille`. Teste ensuite Entrée sans saisie : le programme ne doit pas planter, même si le texte affiché est vide.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 02.1 — Faire apparaître un ticket d'accueil
> **Objectif :** employer `Write` et `WriteLine` correctement.
>
> **Consigne :** affiche trois lignes : === Accueil === , `Service : informatique`, `Statut : ouvert`. Termine par une ligne vide.
>
> **À vérifier :** quatre lignes au total, dont la dernière vide.
>
> > [!tip]- Indice
> > `Console.WriteLine()` sans argument produit une ligne vide.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine("=== Accueil ===");
> > Console.WriteLine("Service : informatique");
> > Console.WriteLine("Statut : ouvert");
> > Console.WriteLine();
> > ```
> > Ici `WriteLine` est préférable à `Write`, car chaque champ est sur sa propre ligne.

> [!question]- Atelier 02.2 — Personnaliser une confirmation
> **Objectif :** lire du texte et utiliser l'interpolation.
>
> **Consigne :** demande un prénom et une référence de ticket. Si l'utilisateur entre `Lina` et `IT-007`, affiche exactement `Merci Lina, le ticket IT-007 est enregistré.`. La référence est une chaîne, pas un nombre.
>
> **À vérifier :** la référence `IT-007` apparaît sans modification.
>
> > [!tip]- Indice
> > Utilise deux appels à `ReadLine` puis une chaîne interpolée `$"..."`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.Write("Prénom : ");
> > string prenom = Console.ReadLine() ?? "";
> > Console.Write("Référence : ");
> > string reference = Console.ReadLine() ?? "";
> > Console.WriteLine($"Merci {prenom}, le ticket {reference} est enregistré.");
> > ```
> > Les deux réponses sont du texte. Une référence n'est pas convertie en entier : ses tirets et ses zéros éventuels doivent être conservés.

> [!question]- Atelier 02.3 — Observer une entrée vide
> **Objectif :** comprendre la valeur renvoyée par `ReadLine`.
>
> **Consigne :** demande le nom d'un équipement, puis affiche `Équipement reçu : [nom]`. Teste avec `Écran`, puis avec une entrée vide. Il ne s'agit pas encore de rejeter l'entrée vide.
>
> **À vérifier :** avec Entrée seule, le programme affiche `Équipement reçu : []`.
>
> > [!tip]- Indice
> > Entoure la variable interpolée avec les caractères `[` et `]`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.Write("Équipement : ");
> > string equipement = Console.ReadLine() ?? "";
> > Console.WriteLine($"Équipement reçu : [{equipement}]");
> > ```
> > Le texte vide devient visible grâce aux crochets. Cela te permet d'observer une donnée potentiellement incorrecte sans encore utiliser `if`.

> [!question]- Atelier 02.4 — Séparer affichage et saisie
> **Objectif :** prédire l'ordre des sorties.
>
> **Consigne :** demande successivement une activité puis un responsable ; affiche ensuite une ligne vide et une synthèse sur **une seule ligne** au format `Activité : sauvegarde | Responsable : Idriss`.
>
> **À vérifier :** aucune synthèse n'apparaît avant que les deux entrées aient été fournies.
>
> > [!tip]- Indice
> > Place les deux `ReadLine` avant le dernier `WriteLine`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.Write("Activité : ");
> > string activite = Console.ReadLine() ?? "";
> > Console.Write("Responsable : ");
> > string responsable = Console.ReadLine() ?? "";
> > Console.WriteLine();
> > Console.WriteLine($"Activité : {activite} | Responsable : {responsable}");
> > ```
> > L'affichage final attend que toutes les informations soient lues. Les symboles `|` sont de simples caractères du texte.

## Retenir et valider

Tu sais afficher, lire une entrée et interpoler du texte. Tu sais aussi pourquoi une chaîne numérique n'est pas automatiquement un nombre.

- [ ] J'ai reproduit les exemples et vérifié les quatre ateliers, entrée vide comprise. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

Continue simplement avec le chapitre suivant. Aucune activité de projet supplémentaire n’est nécessaire à cette étape.

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 01 - Installer .NET et créer son premier programme|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 03 - Déclarer des variables et choisir les types|Chapitre suivant →]]
