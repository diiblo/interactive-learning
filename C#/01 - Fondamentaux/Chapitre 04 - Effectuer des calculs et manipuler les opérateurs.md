---
title: "Chapitre 04 — Effectuer des calculs et manipuler les opérateurs"
type: cours
parcours: fondamentaux-csharp
ordre: 4
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Chapitre 04 — Effectuer des calculs et manipuler les opérateurs

> [!info] Se repérer
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 1 sur 4 : fondamentaux

**Objectif concret :** écrire des calculs numériques justifiés et vérifiables.

**Prérequis :** [[Chapitre 03 - Déclarer des variables et choisir les types]]

> [!tip] Méthode de travail
> Recopie chaque démonstration dans un projet console, exécute-la et prédis son résultat. Ensuite seulement, ouvre chaque atelier. Consulte d'abord l'indice, puis le corrigé **après un véritable essai**.

## Comprendre avant de coder

### 1. Les calculs utilisent les types des valeurs

Tu sais représenter une quantité avec `int` et un prix avec `decimal`. Tu peux désormais calculer un montant. En C#, les opérateurs usuels sont `+`, `-`, `*`, `/` et `%` (reste de la division entière).

```csharp
int quantite = 3;
decimal prix = 19.90m;
decimal montant = quantite * prix;
Console.WriteLine(montant); // 59,70 ou 59.70 selon la culture
```

Le calcul `int * decimal` aboutit ici à un `decimal`. Le séparateur décimal dépend des paramètres régionaux du système. **Une différence entre point et virgule à l'affichage ne signifie pas que la multiplication est fausse.**

### 2. Ordre des opérations

Comme en mathématiques, les multiplications et divisions sont calculées avant les additions ; les parenthèses modifient l'ordre.

```csharp
Console.WriteLine(4 + 2 * 3);   // 10
Console.WriteLine((4 + 2) * 3); // 18
```

Pour un devis, écris une formule qui reflète explicitement la règle métier :

```csharp
decimal forfait = 30m;
decimal heures = 2.5m;
decimal tauxHoraire = 40m;
decimal total = forfait + heures * tauxHoraire; // 130
```

Un calcul n'est pas seulement une formule correcte : il doit aussi correspondre au **sens** de l'énoncé (forfait fixe, durée, remise éventuelle).

### 3. Division entière, division décimale et reste

```csharp
int nombrePieces = 17;
int piecesParBoite = 5;
Console.WriteLine(nombrePieces / piecesParBoite); // 3
Console.WriteLine(nombrePieces % piecesParBoite); // 2
Console.WriteLine((decimal)nombrePieces / piecesParBoite); // 3,4 ou 3.4
```

`17 / 5` retourne `3`, parce que les deux opérandes sont entiers. Le **cast** `(decimal)nombrePieces` convertit la valeur entière en valeur décimale pour ce calcul. `%` fournit le reste : trois boîtes complètes et deux pièces non emballées.

**Attention :** diviser un nombre par zéro entraîne une erreur (division entière) et il faut donc l'éviter ; la protection avec `if` sera étudiée au chapitre 05.

### 4. Mettre à jour un compteur

```csharp
int tickets = 2;
tickets = tickets + 1;
tickets += 2;
tickets++; // 6 au total
Console.WriteLine(tickets);
```

`+=` abrège l'addition suivie de l'affectation. `++` ajoute une unité. Pour un tarif ou une quantité d'argent, une écriture explicite est souvent plus lisible.

### 5. Calculer une remise et une taxe

Une remise de 10 % correspond à `0.10m` dans une multiplication. Pour garder un résultat monétaire prévisible, utilise `decimal` :

```csharp
decimal montantHT = 100m;
decimal remise = montantHT * 0.10m;
decimal apresRemise = montantHT - remise;
decimal taxe = apresRemise * 0.20m;
decimal totalTTC = apresRemise + taxe;
Console.WriteLine(totalTTC); // 108
```

La taxe est appliquée **après** la remise : inverser la base du calcul donnerait un résultat métier potentiellement faux. Les montants réels doivent aussi définir une règle d'arrondi. `Math.Round(valeur, 2, MidpointRounding.AwayFromZero)` arrondit à deux décimales en traitant les milieux en s'éloignant de zéro, mais ce n'est pas la seule convention. Pour nos exercices, les données sont choisies pour éviter toute ambiguïté d'arrondi ; nous approfondirons les formats au chapitre 08.

### 6. Les erreurs de raisonnement fréquentes

| Erreur | Exemple | Comportement correct |
|---|---|---|
| Division entière utilisée pour une moyenne | `7 / 2` | `3` (pas `3,5`) |
| Montant écrit sans suffixe `m` | `12.5` | Littéral `double`, pas `decimal` |
| Taux de remise confondu avec pourcentage | Multiplier par `10` | Multiplier par `0.10m` |
| Priorité mal comprise | `(a + b) * c` | Différent de `a + b * c` |

## Démonstration guidée — Préparer un devis d'intervention

```csharp
string intervention = "Remplacement de disque";
int nombreHeures = 3;
decimal tarifHoraire = 35m;
decimal fraisDeplacement = 15m;

decimal mainOeuvre = nombreHeures * tarifHoraire;
decimal horsTaxe = mainOeuvre + fraisDeplacement;
decimal tva = horsTaxe * 0.20m;
decimal toutesTaxes = horsTaxe + tva;

Console.WriteLine($"Intervention : {intervention}");
Console.WriteLine($"Main d'œuvre : {mainOeuvre}");
Console.WriteLine($"Total HT : {horsTaxe}");
Console.WriteLine($"Total TTC : {toutesTaxes}");
```

**Résultats numériques attendus :** main-d'œuvre `105`, HT `120`, TVA `24`, TTC `144`. Change `nombreHeures` à zéro : les frais de déplacement restent, car ils sont forfaitaires. À ce stade, tu modifies des valeurs fixes ; le chapitre 05 permettra de contrôler les valeurs saisies.

## Ateliers — à faire dans l'ordre

> [!question]- Atelier 04.1 — Calculer une facture simple
> **Objectif :** multiplier un prix par une quantité.
>
> **Consigne :** calcule le montant de 4 câbles à `7.50m` chacun. Affiche `Total :` suivi du montant. Recommence avec une quantité nulle.
>
> **Attendu :** `30,00` ou `30.00` selon la culture ; puis zéro.
>
> > [!tip]- Indice
> > `decimal total = prix * quantite;` conserve les décimales nécessaires.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int quantite = 4;
> > decimal prix = 7.50m;
> > decimal total = quantite * prix;
> > Console.WriteLine($"Total : {total}");
> > ```
> > Le résultat est 30. Pour le test limite, remplace `4` par `0` : tout montant multiplié par zéro donne zéro.

> [!question]- Atelier 04.2 — Répartir des badges
> **Objectif :** utiliser `/` et `%` sans perdre de pièces.
>
> **Consigne :** répartis 23 badges dans des pochettes de 6. Affiche le nombre de pochettes **complètes** et le nombre de badges restants.
>
> **Attendu :** 3 pochettes complètes, 5 badges restants.
>
> > [!tip]- Indice
> > La division entière donne des groupes complets ; `%` donne le reste.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int badges = 23;
> > int capacite = 6;
> > int pochettes = badges / capacite;
> > int restants = badges % capacite;
> > Console.WriteLine($"Pochettes complètes : {pochettes}");
> > Console.WriteLine($"Badges restants : {restants}");
> > ```
> > `3 * 6 + 5 = 23` prouve qu'aucun badge n'a été compté deux fois ou perdu.

> [!question]- Atelier 04.3 — Réduction avant TVA
> **Objectif :** appliquer des pourcentages dans un ordre imposé.
>
> **Consigne :** une prestation coûte `200m` HT. Applique une remise de 15 %, puis une TVA de 20 % **sur le montant remisé**. Affiche les trois nombres : remise, montant remisé et TTC.
>
> **Attendu :** remise 30, HT remisé 170, TTC 204.
>
> > [!tip]- Indice
> > Calcule d'abord le montant de remise, pas directement le prix TTC.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > decimal ht = 200m;
> > decimal remise = ht * 0.15m;
> > decimal netHT = ht - remise;
> > decimal ttc = netHT * 1.20m;
> > Console.WriteLine($"Remise : {remise}");
> > Console.WriteLine($"HT remisé : {netHT}");
> > Console.WriteLine($"TTC : {ttc}");
> > ```
> > La base de calcul de la taxe est `170`, d'où `170 * 1.20 = 204`. Le facteur `1.20m` signifie « montant initial + 20 % ».

> [!question]- Atelier 04.4 — Expliquer la différence entre deux moyennes
> **Objectif :** reconnaître et corriger une division entière.
>
> **Consigne :** calcule la moyenne de 7 et 8 à l'aide d'une expression entière, puis d'une expression décimale. Affiche les deux résultats et explique leur différence.
>
> **Attendu :** `7` pour le calcul entier, `7.5` ou `7,5` pour le calcul décimal.
>
> > [!tip]- Indice
> > Le type du résultat dépend des opérandes de `/`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > int a = 7;
> > int b = 8;
> > int moyenneEntiere = (a + b) / 2;
> > decimal moyenneDecimale = (decimal)(a + b) / 2;
> > Console.WriteLine(moyenneEntiere);
> > Console.WriteLine(moyenneDecimale);
> > ```
> > `15 / 2` entre entiers vaut `7`. Convertir le numérateur avant la division permet de conserver `7,5`. Il ne s'agit pas d'une erreur d'arrondi, mais d'une division entière.

## Retenir et valider

Tu sais construire une formule, choisir le bon type, distinguer quotient et reste et justifier l'ordre des calculs.

- [ ] J'ai contrôlé les quatre résultats et vérifié la variation des entrées fixes. #suivi-csharp-fondamentaux

## Travaux désormais accessibles

- **Projet facultatif :** [[Projet 01 - Calculer un devis de matériel]]
- **Fil rouge :** [[Étape 01 - Calculer le coût d'une intervention]]

---

**Navigation :** [[00 - Sommaire des fondamentaux|Sommaire]] · [[Chapitre 03 - Déclarer des variables et choisir les types|← Chapitre précédent]] · [[01 - Tableau de bord|Suivi]] · [[Chapitre 05 - Décider avec les conditions et valider les saisies|Chapitre suivant →]]
