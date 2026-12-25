---
title: "Chapitre 05 — Décider avec les conditions et valider les saisies"
type: cours
parcours: fondamentaux-csharp
ordre: 5
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 05 — Décider avec les conditions et valider les saisies

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** décider selon des règles métier et rejeter une saisie incorrecte.

**Prérequis :** [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Une condition décide quel traitement exécuter

Jusqu'ici, toutes les instructions étaient exécutées dans l'ordre. Une condition permet d'exprimer une **règle métier** : appliquer un tarif uniquement si une quantité est valide, accorder une réduction en fonction de l'âge ou signaler une échéance dépassée.

```csharp
int stock = 3;
if (stock > 0)
{
    Console.WriteLine("Article disponible");
}
```

Le bloc entre accolades s'exécute seulement si l'expression booléenne vaut `true`. Les accolades sont conseillées même lorsqu'il n'y a qu'une instruction : elles rendent le code plus sûr à modifier.

### 2. Les opérateurs de comparaison et la logique booléenne

| Opérateur | Sens | Exemple |
|---|---|---|
| `==` | égal à | `age == 18` |
| `!=` | différent de | `stock != 0` |
| `>` / `<` | supérieur / inférieur | `age < 18` |
| `>=` / `<=` | supérieur ou égal / inférieur ou égal | `note >= 10` |
| `&&` | ET logique | `age >= 18 && inscrit` |
| `||` | OU logique | `urgent || bloquant` |
| `!` | NON logique | `!actif` |

**`=` est une affectation ; `==` est une comparaison.** C'est une distinction fondamentale.

```csharp
int age = 17;
bool autorisation = true;
Console.WriteLine(age >= 18);                    // False
Console.WriteLine(age >= 18 && autorisation);   // False
Console.WriteLine(age >= 18 || autorisation);   // True
```

Avec `&&`, les deux conditions doivent être vraies ; avec `||`, une seule suffit. `!` inverse un booléen. Les opérateurs `&&` et `||` **court-circuitent** : C# n'évalue pas la seconde expression quand la première suffit à décider.

### 3. `if`, `else if`, `else`

```csharp
int score = 75;
if (score >= 90)
{
    Console.WriteLine("Excellent");
}
else if (score >= 60)
{
    Console.WriteLine("Admis");
}
else
{
    Console.WriteLine("À retravailler");
}
```

Un seul bloc de cette chaîne est exécuté. **L'ordre compte :** si tu testes d'abord `score >= 60`, un score de 95 entrerait dans cette branche et n'atteindrait jamais le test `>= 90`.

Tu peux regrouper les règles avec des parenthèses :

```csharp
int age = 19;
bool carteEtudiante = true;
if (age < 18 || (age <= 25 && carteEtudiante))
{
    Console.WriteLine("Tarif réduit");
}
```

Cette expression signifie : mineur **ou** personne de 18 à 25 ans possédant la carte. Les parenthèses donnent un sens explicite aux priorités.

### 4. `switch` pour comparer plusieurs valeurs

```csharp
string niveau = "P2";
switch (niveau)
{
    case "P1":
        Console.WriteLine("Critique");
        break;
    case "P2":
        Console.WriteLine("Élevée");
        break;
    default:
        Console.WriteLine("Non reconnue");
        break;
}
```

Un `case` correspond à une valeur possible ; `default` gère tous les autres cas ; `break` termine le bloc de ce `switch`. Ce choix est pratique pour un menu ou une classification discrète.

### 5. Valider une saisie utilisateur avec `TryParse`

Une erreur ancienne du cours consistait à utiliser une condition lors des conversions **avant** d'avoir expliqué les conditions. Maintenant tu connais `if` et peux comprendre `TryParse`.

```csharp
Console.Write("Combien d'heures ? ");
string saisie = Console.ReadLine() ?? "";

if (int.TryParse(saisie, out int heures) && heures >= 0)
{
    Console.WriteLine($"Durée retenue : {heures} h");
}
else
{
    Console.WriteLine("Saisie invalide : entier positif attendu.");
}
```

`int.TryParse` essaie de convertir le texte. Il renvoie `true` si la conversion a réussi et place alors le résultat dans `heures`, grâce à `out int heures`. Sinon, il renvoie `false` sans lancer l'exception de format de `Parse`. Grâce au **ET court-circuitant**, le test `heures >= 0` n'est pertinent qu'après une conversion réussie. Cela évite d'accepter `-2` ou `"bonjour"`.

### 6. Tester les limites des règles

Une condition correcte doit être testée **au seuil** et de part et d'autre : pour `age >= 18`, essaie 17, 18 et 19. Pour un tarif qui change à 10 unités, teste 9, 10 et 11. Ces tests sont aussi importants que la syntaxe.

## Démonstration guidée — Priorité d'un ticket informatique

```csharp
Console.Write("Service totalement arrêté (oui/non) ? ");
string arret = Console.ReadLine() ?? "";
Console.Write("Plusieurs utilisateurs impactés (oui/non) ? ");
string multiple = Console.ReadLine() ?? "";

bool serviceArrete = arret == "oui";
bool plusieursUtilisateurs = multiple == "oui";

if (serviceArrete && plusieursUtilisateurs)
{
    Console.WriteLine("Priorité P1");
}
else if (serviceArrete || plusieursUtilisateurs)
{
    Console.WriteLine("Priorité P2");
}
else
{
    Console.WriteLine("Priorité P3");
}
```

**Tests :** `oui/oui → P1`, `oui/non → P2`, `non/oui → P2`, `non/non → P3`. Ce programme suppose exactement `oui` ou `non` : il s'agit d'un choix pédagogique ; la normalisation des textes sera étudiée au chapitre 08.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 05.1 — Valider une quantité
> **Objectif :** combiner `TryParse` et une condition numérique.
>
> **Consigne :** demande une quantité entière. Accepte uniquement les entiers de 1 à 20 inclus et affiche `Quantité acceptée : X` ; sinon affiche `Quantité invalide`.
>
> **Tests obligatoires :** `0`, `1`, `20`, `21` et `abc`.
>
> > [!tip]- Indice
> > Combine `int.TryParse` avec `quantite >= 1 && quantite <= 20`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Console.Write("Quantité : ");
> > string saisie = Console.ReadLine() ?? "";
> > if (int.TryParse(saisie, out int quantite) && quantite >= 1 && quantite <= 20)
> > {
> >     Console.WriteLine($"Quantité acceptée : {quantite}");
> > }
> > else
> > {
> >     Console.WriteLine("Quantité invalide");
> > }
> > ```
> > `TryParse` rejette `abc`. Les comparaisons inclusives `>=` et `<=` acceptent les deux bornes. Aucun calcul n'est fait sur une saisie non valide.

> [!question]- Atelier 05.2 — Appliquer un tarif cinéma
> **Objectif :** enchaîner des conditions de manière correcte.
>
> **Consigne :** utilise un âge `int` fixé dans le code. Le tarif est de `6m` si l'âge est inférieur à 12 ans, `8m` entre 12 et 17 ans inclus, et `11m` à partir de 18 ans. Teste 11, 12, 17 et 18.
>
> **Attendu :** 6, 8, 8 et 11.
>
> > [!tip]- Indice
> > Teste d'abord `age < 12`, puis `age < 18`, enfin le cas restant.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int age = 17;
> > decimal tarif;
> > if (age < 12)
> > {
> >     tarif = 6m;
> > }
> > else if (age < 18)
> > {
> >     tarif = 8m;
> > }
> > else
> > {
> >     tarif = 11m;
> > }
> > Console.WriteLine($"Tarif : {tarif}");
> > ```
> > Le second test ne s'exécute que si `age >= 12` : il couvre donc exactement l'intervalle 12–17. Les frontières demandées doivent toutes être vérifiées.

> [!question]- Atelier 05.3 — Choisir une intervention
> **Objectif :** utiliser `switch` pour une liste fermée de choix.
>
> **Consigne :** avec une variable `code` contenant `"A"`, `"B"` ou une autre valeur, affiche respectivement `Installation`, `Dépannage` ou `Code inconnu`.
>
> **Tests :** `A`, `B`, `X`.
>
> > [!tip]- Indice
> > Prévois un `case` par valeur et une branche `default`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string code = "A";
> > switch (code)
> > {
> >     case "A":
> >         Console.WriteLine("Installation");
> >         break;
> >     case "B":
> >         Console.WriteLine("Dépannage");
> >         break;
> >     default:
> >         Console.WriteLine("Code inconnu");
> >         break;
> > }
> > ```
> > `default` empêche qu'une valeur inattendue passe sans message. La gestion des variantes `a/A` viendra au chapitre 08.

> [!question]- Atelier 05.4 — Qualification de priorité
> **Objectif :** traduire une règle à deux booléens.
>
> **Consigne :** définis `bool panneTotale` et `bool utilisateursMultiples`. Affiche `P1` si les deux sont vrais ; `P2` si exactement l'un des deux est vrai ; `P3` si aucun ne l'est. Teste les quatre combinaisons.
>
> **Attendu :** `(true,true)→P1`, `(true,false)→P2`, `(false,true)→P2`, `(false,false)→P3`.
>
> > [!tip]- Indice
> > Une chaîne `if / else if / else` suffit ; vérifie d'abord le ET, puis le OU.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > bool panneTotale = false;
> > bool utilisateursMultiples = true;
> > if (panneTotale && utilisateursMultiples)
> > {
> >     Console.WriteLine("P1");
> > }
> > else if (panneTotale || utilisateursMultiples)
> > {
> >     Console.WriteLine("P2");
> > }
> > else
> > {
> >     Console.WriteLine("P3");
> > }
> > ```
> > Comme le premier `if` a déjà écarté « les deux vrais », le `||` de la seconde branche correspond ici à « exactement un vrai ». Teste les quatre configurations.

## Retenir et valider

Tu sais construire des décisions, expliquer les bornes, traiter un choix fermé et éviter une conversion de saisie invalide.

- [ ] J'ai testé les quatre ateliers, notamment leurs valeurs limites. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Projet facultatif :** [[Projet 02 - Appliquer un tarif de cinéma]]
- **Fil rouge :** [[Étape 02 - Qualifier la priorité d'une intervention]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 06 - Répéter des traitements avec les boucles|Chapitre suivant →]]
