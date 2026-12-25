---
title: "Chapitre 03 — Déclarer des variables et choisir les types"
type: cours
parcours: fondamentaux-csharp
ordre: 3
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 03 — Déclarer des variables et choisir les types

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** représenter correctement différentes données dans un programme.

**Prérequis :** [[Chapitre 02 - Afficher et saisir du texte dans la console]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Une variable est une donnée nommée et typée

Une variable associe un **nom** à une **valeur** et à un **type**. Le type détermine quelles opérations ont du sens : on n'additionne pas un nom de personne, mais on peut additionner deux quantités.

```csharp
string reference = "PC-007";
int quantite = 3;
decimal prix = 19.90m;
bool disponible = true;
char categorie = 'A';

Console.WriteLine($"Référence : {reference}");
Console.WriteLine($"Quantité : {quantite}");
Console.WriteLine($"Disponible : {disponible}");
```

Le `m` de `19.90m` indique un littéral **`decimal`**, adapté aux calculs monétaires. `bool` contient `true` ou `false`. `char` représente une seule unité de code UTF-16 entre apostrophes ; `string` contient du texte entre guillemets doubles. Une référence `"007"` doit rester `string` pour garder ses zéros.

| Type | Exemple | À retenir |
|---|---|---|
| `int` | `12` | Entier 32 bits |
| `long` | `3000000000L` | Entier plus grand |
| `double` | `3.5` | Mesure approximative, virgule flottante |
| `decimal` | `3.50m` | Décimal de précision adapté aux montants |
| `bool` | `false` | Vrai ou faux |
| `char` | `'X'` | Caractère simple |
| `string` | `"X-009"` | Texte, codes et identifiants |

### 2. Affecter, réaffecter, déclarer une constante

```csharp
int stock = 8;
Console.WriteLine(stock); // 8
stock = 12;
Console.WriteLine(stock); // 12

const decimal TAUX_TVA = 0.20m;
Console.WriteLine(TAUX_TVA); // 0,20 ou 0.20 selon la culture
```

Une **affectation** avec `=` remplace la valeur. Une constante déclarée avec `const` ne peut pas être réaffectée. Le mot-clé `var` demande au compilateur de **déduire** un type à partir d'une valeur initiale : `var ville = "Dijon";` équivaut ici à `string ville = "Dijon";`. Ce n'est pas un type « libre ».

### 3. Convertir du texte en nombre : `Parse`

La console renvoie du texte. La conversion `int.Parse` transforme une chaîne valide en entier.

```csharp
string texte = "24";
int heures = int.Parse(texte);
Console.WriteLine(heures); // 24
```

**Limite importante :** si la chaîne vaut `"vingt-quatre"` ou `""`, `int.Parse` échoue en lançant une exception. Dans ce chapitre, travaille avec des **valeurs fixes et garanties valides** : les entrées utilisateur seront validées plus tard, au chapitre 05, avec `TryParse` et des conditions.

Une autre conversion fréquente utilise `ToString()` pour représenter une valeur sous forme de texte :

```csharp
int numero = 7;
string etiquette = "Dossier-" + numero.ToString();
Console.WriteLine(etiquette); // Dossier-7
```

L'opérateur `+` entre chaînes réalise une **concaténation**. Tu connais déjà une autre solution, souvent plus lisible : `$"Dossier-{numero}"`.

### 4. Types distincts : `decimal` et `double`

```csharp
decimal tarif = 29.95m;
double temperature = 21.5;
Console.WriteLine($"Tarif : {tarif}");
Console.WriteLine($"Température : {temperature}");
```

Une mesure ou un calcul scientifique utilise souvent `double` ; un montant utilise de préférence `decimal`. Ne mélange pas ces deux types dans un calcul sans comprendre la conversion. Nous verrons l'arithmétique et les arrondis au chapitre 04.

### 5. À quoi sert `null` ?

`null` désigne l'absence de valeur d'une référence. `Console.ReadLine()` peut retourner `null`, ce qui justifiait le `?? ""` du chapitre 02. Une variable `string?` autorise explicitement cette absence :

```csharp
string? commentaire = null;
string texteAffiche = commentaire ?? "Aucun commentaire";
Console.WriteLine(texteAffiche); // Aucun commentaire
```

Il ne faut pas confondre `null` et la chaîne vide `""` : l'un représente une absence de référence, l'autre une chaîne existante ne contenant aucun caractère. Le traitement avancé des valeurs nulles et des types valeur nullables sera étudié plus tard.

## Démonstration guidée — Fiche d'un équipement

```csharp
string reference = "ECR-004";
string designation = "Écran 24 pouces";
int stock = 6;
decimal prixUnitaire = 129.90m;
bool commandePossible = true;

Console.WriteLine("=== Fiche équipement ===");
Console.WriteLine($"Référence : {reference}");
Console.WriteLine($"Nom : {designation}");
Console.WriteLine($"Stock : {stock}");
Console.WriteLine($"Prix : {prixUnitaire}");
Console.WriteLine($"Commande possible : {commandePossible}");
```

Le prix affiché dépend de la culture du système (`129,90` ou `129.90`). **Le montant interne ne change pas.** Ici, tu ne calcules pas encore le coût d'une commande ; le chapitre 04 introduira la multiplication.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 03.1 — Préserver une référence
> **Objectif :** distinguer identifiants et valeurs numériques.
>
> **Consigne :** déclare la référence `0012` et la quantité `12`, puis affiche `Référence : 0012` et `Quantité : 12`.
>
> **À vérifier :** la référence conserve ses deux zéros initiaux.
>
> > [!tip]- Indice
> > Un identifiant que l'on n'additionne pas est du texte, même s'il ne contient que des chiffres.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string reference = "0012";
> > int quantite = 12;
> > Console.WriteLine($"Référence : {reference}");
> > Console.WriteLine($"Quantité : {quantite}");
> > ```
> > Un `int` aurait perdu les zéros initiaux : ils font partie de l'identifiant, pas de la quantité.

> [!question]- Atelier 03.2 — Mettre à jour une information
> **Objectif :** réaffecter une variable.
>
> **Consigne :** initialise `statut` à `"à préparer"`, affiche-le, puis remplace sa valeur par `"prêt"` et affiche-la à nouveau.
>
> **À vérifier :** le programme affiche deux statuts différents dans l'ordre.
>
> > [!tip]- Indice
> > Tu n'as besoin que d'une variable `string` : le second `=` lui donne une nouvelle valeur.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string statut = "à préparer";
> > Console.WriteLine(statut);
> > statut = "prêt";
> > Console.WriteLine(statut);
> > ```
> > La seconde affectation remplace la première sans déclarer une autre variable.

> [!question]- Atelier 03.3 — Comprendre une conversion sûre à ce stade
> **Objectif :** convertir une valeur numérique connue à l'avance.
>
> **Consigne :** pars du texte fixe `"18"`, convertis-le en `int`, puis affiche `Durée saisie : 18 h`. N'utilise **pas** de saisie clavier ni de condition dans cet atelier.
>
> **À vérifier :** le nombre apparaît dans le message, sans exception.
>
> > [!tip]- Indice
> > La chaîne fournie est connue comme valide : utilise `int.Parse`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string texteDuree = "18";
> > int duree = int.Parse(texteDuree);
> > Console.WriteLine($"Durée saisie : {duree} h");
> > ```
> > La conversion est sûre **dans cet exercice seulement** parce que `"18"` est garanti. Une vraie entrée utilisateur exigera `TryParse` au chapitre 05.

> [!question]- Atelier 03.4 — Identifier les bonnes données
> **Objectif :** choisir les types qui respectent les informations.
>
> **Consigne :** représente un nom de technicien `"Yara"`, un numéro de badge `"0008"`, une ancienneté de `4` années, un tarif `32.50m` et un état d'activation `true`. Affiche chacun avec son intitulé.
>
> **À vérifier :** le badge reste `0008` et les quatre autres valeurs correspondent à la consigne.
>
> > [!tip]- Indice
> > Deux `string`, un `int`, un `decimal`, un `bool`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string nom = "Yara";
> > string badge = "0008";
> > int anciennete = 4;
> > decimal tarif = 32.50m;
> > bool actif = true;
> > Console.WriteLine($"Nom : {nom}");
> > Console.WriteLine($"Badge : {badge}");
> > Console.WriteLine($"Ancienneté : {anciennete}");
> > Console.WriteLine($"Tarif : {tarif}");
> > Console.WriteLine($"Actif : {actif}");
> > ```
> > La sélection des types garantit la conservation des identifiants et évite d'utiliser `double` pour un tarif.

## Retenir et valider

Tu sais déclarer, modifier et afficher des valeurs correctement typées. Tu sais convertir **un texte déjà valide** en entier ; la validation des saisies n'a pas encore été enseignée.

- [ ] J'ai résolu les quatre ateliers et justifié chaque choix de type. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

Continue simplement avec le chapitre suivant. Aucune activité de projet supplémentaire n’est nécessaire à cette étape.

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 02 - Afficher et saisir du texte dans la console|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs|Chapitre suivant →]]
