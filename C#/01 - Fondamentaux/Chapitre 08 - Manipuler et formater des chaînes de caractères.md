---
title: "Chapitre 08 — Manipuler et formater des chaînes de caractères"
type: cours
parcours: fondamentaux-csharp
ordre: 8
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 08 — Manipuler et formater des chaînes de caractères

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** nettoyer, valider et présenter du texte sans perdre des informations.

**Prérequis :** [[Chapitre 07 - Créer des méthodes et découper un programme]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Le texte est une donnée à part entière

Une `string` représente une suite de caractères. On peut l'afficher, la concaténer et la transformer. Beaucoup de programmes échouent non pas sur un calcul, mais sur une **chaîne reçue avec des espaces ou une casse imprévue**.

```csharp
string nom = "  Camille  ";
Console.WriteLine(nom.Length);        // 11 : les espaces comptent
Console.WriteLine(nom.Trim());        // Camille
Console.WriteLine(nom.ToUpperInvariant().Trim()); // CAMILLE
```

`Length` indique la longueur en unités de code UTF-16, suffisante ici pour les caractères simples utilisés. `Trim()` supprime les espaces aux extrémités, pas ceux au milieu. `ToUpperInvariant()` met en majuscules sans dépendre de la langue courante de la machine. Ces opérations renvoient **une nouvelle chaîne** : une chaîne C# ne se modifie pas sur place.

```csharp
string reference = "  it-007  ";
reference = reference.Trim().ToUpperInvariant();
Console.WriteLine(reference); // IT-007
```

### 2. Vérifier qu'un texte a été fourni

```csharp
Console.Write("Description : ");
string saisie = Console.ReadLine() ?? "";
if (string.IsNullOrWhiteSpace(saisie))
{
    Console.WriteLine("Description manquante");
}
else
{
    Console.WriteLine($"Description : {saisie.Trim()}");
}
```

`string.IsNullOrWhiteSpace` renvoie `true` pour `null`, `""` et une chaîne contenant seulement des blancs. Cette méthode permet une véritable validation de texte, contrairement au seul remplacement de `null` par `""` du chapitre 02.

### 3. Chercher et remplacer une portion de texte

```csharp
string texte = "Panne réseau au bureau";
Console.WriteLine(texte.Contains("réseau"));   // True
Console.WriteLine(texte.Replace("bureau", "site"));
Console.WriteLine(texte.IndexOf("réseau"));     // 6
```

`Contains` vérifie la présence d'une sous-chaîne. `Replace` renvoie un nouveau texte, sans modifier `texte`. `IndexOf` retourne la position de départ (indexée à zéro) ou `-1` si la recherche échoue. Le comptage tient compte des espaces : `"Panne "` a six caractères.

Pour rechercher sans distinguer majuscules et minuscules, indique explicitement la règle de comparaison :

```csharp
string titre = "Erreur RÉSEAU";
bool contientReseau = titre.Contains("RÉSEAU", StringComparison.OrdinalIgnoreCase);
Console.WriteLine(contientReseau); // True
```

**Limite :** ce type de comparaison est adapté à des références techniques et à des comparaisons ordinales simples ; les recherches linguistiques complexes demandent d'autres règles. Dans les ateliers, les exemples évitent les variantes accentuées ambigües.

### 4. Extraire une partie d'une chaîne

```csharp
string code = "IT-2026";
Console.WriteLine(code.Substring(0, 2)); // IT
Console.WriteLine(code.Substring(3));    // 2026
```

Le premier argument donne l'indice de départ ; le second, lorsqu'il est fourni, indique le nombre de caractères extraits. Un indice hors de la chaîne déclenche une exception. Pour nos exercices, nous utiliserons des **formats garantis** ou vérifierons la longueur et la présence d'un séparateur avant l'extraction. La fonction `Split` crée un tableau : nous la garderons pour le chapitre 10, après l'enseignement des tableaux.

### 5. Formater proprement les nombres

```csharp
using System.Globalization;

decimal montant = 12.5m;
Console.WriteLine(montant.ToString("F2", CultureInfo.GetCultureInfo("fr-FR"))); // 12,50
Console.WriteLine(montant.ToString("F2", CultureInfo.InvariantCulture)); // 12.50
```

Les lignes `using` doivent apparaître **avant** les instructions du programme. `F2` demande deux chiffres après le séparateur décimal. La culture `fr-FR` utilise la virgule, et `InvariantCulture` utilise le point. Le **format** change seulement l'affichage, pas la valeur numérique.

Tu peux insérer le même format directement dans une chaîne interpolée : `$"{montant:F2}"`, mais le séparateur dépend alors de la culture active. Pour un résultat strictement identique sur toutes les machines, passe explicitement une culture à `ToString`.

### 6. Éviter les transformations qui perdent l'information

Ne convertis pas une référence `"0012"` en nombre : ses zéros sont significatifs. Ne supprime pas systématiquement les espaces **intérieurs** d'un nom d'utilisateur : `"Jean Pierre"` n'est pas forcément `"JeanPierre"`. Les règles de nettoyage doivent correspondre au métier.

## Démonstration guidée — Nettoyer une référence de ticket

```csharp
string saisie = "  it-014  ";
string reference = saisie.Trim().ToUpperInvariant();

if (reference.StartsWith("IT-", StringComparison.Ordinal))
{
    Console.WriteLine($"Référence acceptée : {reference}");
}
else
{
    Console.WriteLine("Préfixe IT- manquant");
}
```

`StartsWith` vérifie le début d'une chaîne. `StringComparison.Ordinal` effectue une comparaison directe des caractères ; comme nous avons mis la chaîne en majuscules, le préfixe attendu est `IT-`. **Résultat :** `Référence acceptée : IT-014`. Le contrôle du préfixe n'est pas une validation complète de tous les caractères : cela dépasse cet exercice.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 08.1 — Normaliser une référence
> **Objectif :** combiner `Trim` et `ToUpperInvariant`.
>
> **Consigne :** reçois la chaîne fixe `"  pc-008  "` et affiche `PC-008`. Vérifie que les zéros restent présents.
>
> **Attendu :** `PC-008`.
>
> > [!tip]- Indice
> > Les opérations peuvent s'enchaîner : `texte.Trim().ToUpperInvariant()`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string code = "  pc-008  ";
> > string normalise = code.Trim().ToUpperInvariant();
> > Console.WriteLine(normalise);
> > ```
> > `Trim` retire les espaces extérieurs ; `ToUpperInvariant` transforme les lettres. La partie numérique demeure une chaîne, donc `008` est conservé.

> [!question]- Atelier 08.2 — Refuser une description vide
> **Objectif :** utiliser `IsNullOrWhiteSpace`.
>
> **Consigne :** demande une description. Si elle est vide ou composée d'espaces, affiche `Description obligatoire`. Sinon affiche la description sans espaces extérieurs.
>
> **Tests :** Entrée seule, trois espaces, `  Clavier bloqué  `.
>
> > [!tip]- Indice
> > `string.IsNullOrWhiteSpace(saisie)` retourne un `bool`, utilisable dans un `if`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.Write("Description : ");
> > string saisie = Console.ReadLine() ?? "";
> > if (string.IsNullOrWhiteSpace(saisie))
> > {
> >     Console.WriteLine("Description obligatoire");
> > }
> > else
> > {
> >     Console.WriteLine(saisie.Trim());
> > }
> > ```
> > Le test traite les blancs comme une absence de description. `Trim` ne s'applique à l'affichage qu'après validation.

> [!question]- Atelier 08.3 — Identifier une catégorie dans un titre
> **Objectif :** faire une recherche insensible à la casse.
>
> **Consigne :** détecte le mot `VPN` dans les titres `"Incident vpn"`, `"VPN indisponible"` et `"Imprimante"` ; affiche `Réseau` si le mot est présent, `Autre` sinon.
>
> **Attendu :** Réseau, Réseau, Autre.
>
> > [!tip]- Indice
> > Utilise `Contains("VPN", StringComparison.OrdinalIgnoreCase)` dans une fonction ou un `if`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.WriteLine(Classer("Incident vpn"));
> > Console.WriteLine(Classer("VPN indisponible"));
> > Console.WriteLine(Classer("Imprimante"));
> >
> > static string Classer(string titre)
> > {
> >     if (titre.Contains("VPN", StringComparison.OrdinalIgnoreCase))
> >     {
> >         return "Réseau";
> >     }
> >     return "Autre";
> > }
> > ```
> > `OrdinalIgnoreCase` reconnaît ici `vpn` comme `VPN`, sans exiger que l'on modifie définitivement la chaîne originale.

> [!question]- Atelier 08.4 — Afficher un montant français
> **Objectif :** choisir une culture et deux décimales.
>
> **Consigne :** affiche `Total : 19,50` de manière identique sur une machine française et une machine anglophone, en partant de `decimal montant = 19.5m;`.
>
> **À vérifier :** la virgule et le zéro final sont présents.
>
> > [!tip]- Indice
> > Il faut `F2` **et** une culture explicite `fr-FR`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > using System.Globalization;
> >
> > decimal montant = 19.5m;
> > string texte = montant.ToString("F2", CultureInfo.GetCultureInfo("fr-FR"));
> > Console.WriteLine($"Total : {texte}");
> > ```
> > **Place `using` en tête de `Program.cs`.** `F2` produit deux décimales ; `fr-FR` impose la virgule, quel que soit le poste sur lequel tu exécutes le programme.

## Retenir et valider

Tu sais normaliser du texte sans perdre des identifiants, valider une chaîne non vide et contrôler un format numérique sans dépendre de la machine.

- [ ] J'ai testé les quatre ateliers, notamment les chaînes vides et les zéros initiaux. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Projet facultatif :** [[Projet 03 - Normaliser des références de tickets]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 07 - Créer des méthodes et découper un programme|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 09 - Travailler avec les dates et les durées|Chapitre suivant →]]
