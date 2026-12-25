---
title: "Chapitre 12 — Associer des données avec des dictionnaires et des ensembles"
type: cours
parcours: collections-csharp
ordre: 12
obligatoire: true
tags: [csharp, learning-by-doing, dictionnaires]
---
# Chapitre 12 — Associer des données avec des dictionnaires et des ensembles

> [!info] Repères
> [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 2

**Objectif concret :** retrouver une information par sa référence et empêcher les doublons lorsque le métier exige l'unicité.

**Prérequis :** [[Chapitre 11 - Gérer une liste de taille variable]], méthodes, boucles et tests conditionnels.

**À produire :** un répertoire Helpdesk associant une référence à une durée et un registre de techniciens uniques.

## 1. Quand une liste ne suffit plus

Dans une liste de durées, chercher le temps associé au ticket `INC-104` supposerait de conserver **deux listes parallèles**, avec un risque de décalage. Un `Dictionary<TKey, TValue>` associe directement une **clé unique** à une **valeur**.

```csharp
Dictionary<string, int> durees = new Dictionary<string, int>();
durees.Add("INC-101", 35);
durees.Add("INC-102", 50);
Console.WriteLine(durees["INC-101"]); // 35
Console.WriteLine(durees.Count);      // 2
```

Ici : `string` est le type de la clé et `int` celui de la valeur. Un dictionnaire ne peut pas contenir deux fois la **même clé**. Plusieurs clés peuvent, en revanche, avoir la même durée.

### Ajouter ou remplacer : une différence importante

```csharp
Dictionary<string, int> durees = new Dictionary<string, int>();
durees.Add("INC-101", 35);
durees["INC-101"] = 40; // remplace la durée existante
Console.WriteLine(durees["INC-101"]); // 40
```

- `Add` **refuse une clé déjà présente** (`ArgumentException`).
- `durees[clé] = valeur` **ajoute ou remplace** ; c'est adapté quand la mise à jour est voulue.
- Lire `durees[clé]` **provoque une exception** si la clé n'existe pas. N'utilise donc jamais cet accès sans vérifier son existence, sauf si elle est garantie.

## 2. Recherche sûre avec `TryGetValue`

```csharp
Dictionary<string, int> durees = new Dictionary<string, int>
{
    ["INC-101"] = 35,
    ["INC-102"] = 50
};

if (durees.TryGetValue("INC-999", out int duree))
    Console.WriteLine($"Durée : {duree}");
else
    Console.WriteLine("Ticket introuvable");
// Ticket introuvable
```

`TryGetValue` recherche la clé ; son résultat booléen indique si elle existe. En cas de réussite, le paramètre `out` fournit la valeur. Ce fonctionnement reprend la logique de `TryParse` vue dans les fondamentaux.

Si tu souhaites simplement tester l'existence, `ContainsKey("INC-101")` renvoie un booléen. Et pour retirer une entrée, `Remove("INC-101")` renvoie `True` si une clé a effectivement été retirée.

## 3. Parcourir un dictionnaire : une paire à la fois

Chaque entrée contient une propriété `Key` et une propriété `Value`.

```csharp
Dictionary<string, int> durees = new Dictionary<string, int>
{
    ["INC-101"] = 35,
    ["INC-102"] = 50
};

foreach (KeyValuePair<string, int> element in durees)
    Console.WriteLine($"{element.Key} : {element.Value} min");
```

`KeyValuePair<string, int>` est simplement le type d'une paire clé-valeur. **Ne construis pas de logique qui dépend de l'ordre de parcours** : un dictionnaire sert à retrouver des données par clé, pas à gérer un classement.

### Compter par catégorie avec un dictionnaire

Supposons que chaque chaîne soit le nom d'une équipe. Lorsqu'une clé n'existe pas encore, on crée son compteur à `1` ; sinon on l'augmente :

```csharp
string[] equipes = { "Réseau", "Support", "Réseau", "Matériel" };
Dictionary<string, int> quantites = new Dictionary<string, int>();
foreach (string equipe in equipes)
{
    if (quantites.ContainsKey(equipe))
        quantites[equipe]++;
    else
        quantites.Add(equipe, 1);
}
Console.WriteLine(quantites["Réseau"]); // 2
```

Cette technique prépare les futurs regroupements avec LINQ, mais ici **tu maîtrises l'algorithme à la main**.

## 4. Comparaison des clés : casse et accents

Par défaut, des clés chaîne comme `"INC-101"` et `"inc-101"` sont différentes. Si ton système doit ignorer uniquement les différences de majuscules/minuscules, fournis un comparateur :

```csharp
Dictionary<string, int> durees =
    new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
durees.Add("INC-101", 35);
Console.WriteLine(durees.ContainsKey("inc-101")); // True
```

`StringComparer.OrdinalIgnoreCase` donne une comparaison insensible à la casse selon des règles ordinales. Elle ne supprime pas les accents et ne corrige pas les espaces : ces traitements éventuels relèvent de règles métier séparées.

## 5. `HashSet<T>` : une collection de valeurs uniques

Un `HashSet<string>` représente un **ensemble sans doublons**. Ici, il ne stocke pas de valeur associée à chaque clé : il répond surtout à « présent ou absent ? ».

```csharp
HashSet<string> techniciens = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(techniciens.Add("Amina")); // True
Console.WriteLine(techniciens.Add("amina")); // False : déjà présent
Console.WriteLine(techniciens.Contains("AMINA")); // True
Console.WriteLine(techniciens.Count); // 1
```

`Add` renvoie `False` si l'élément n'a pas été ajouté parce qu'il existe déjà selon le comparateur choisi. Tu peux aussi utiliser `Remove` ou `Clear`.

Un ensemble **ne garantit pas d'ordre de présentation** : pour afficher les noms triés, copie-les dans une liste puis trie-la, comme au chapitre 11.

### Choisir la bonne structure

| Besoin | Structure recommandée |
|---|---|
| Positions, doublons autorisés, taille fixe | `T[]` |
| Positions, doublons autorisés, taille variable | `List<T>` |
| Accès à une valeur par identifiant unique | `Dictionary<TKey, TValue>` |
| Vérifier l'appartenance à un groupe de valeurs uniques | `HashSet<T>` |

## Démonstration guidée — Enregistrer des interventions uniques

```csharp
Dictionary<string, int> durees =
    new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);

string[] references = { "INC-101", "INC-102", "inc-101" };
int[] minutes = { 30, 45, 99 };
for (int i = 0; i < references.Length; i++)
{
    if (durees.ContainsKey(references[i]))
        Console.WriteLine($"Doublon refusé : {references[i]}");
    else
        durees.Add(references[i], minutes[i]);
}
Console.WriteLine($"Nombre de tickets : {durees.Count}");
Console.WriteLine(durees["INC-101"]);
// Doublon refusé : inc-101
// Nombre de tickets : 2
// 30
```

Nous utilisons ici deux tableaux parallèles **uniquement pour montrer la conversion** vers un dictionnaire. Dans une véritable application, préfère une collection déjà structurée : des tableaux de longueurs différentes rendraient la boucle dangereuse.

## Ateliers — applique les notions étudiées

> [!question]- Atelier 12.1 — Répertoire des temps (guidé)
> **Consigne :** crée un dictionnaire `Dictionary<string, int>` avec `INC-201` (25 minutes) et `INC-202` (50 minutes). Affiche le temps de `INC-202`, remplace-le par `55`, puis affiche-le de nouveau.
>
> **Attendu :** `50` puis `55`, avec toujours deux entrées.
>
> > [!tip]- Indice facultatif
> > L'indexeur en écriture `durees["INC-202"] = 55;` remplace la valeur de cette clé.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Dictionary<string, int> durees = new Dictionary<string, int>();
> > durees.Add("INC-201", 25);
> > durees.Add("INC-202", 50);
> > Console.WriteLine(durees["INC-202"]);
> > durees["INC-202"] = 55;
> > Console.WriteLine(durees["INC-202"]);
> > Console.WriteLine($"Entrées : {durees.Count}");
> > ```
> > **Pourquoi :** l'indexeur remplace une valeur associée à une clé déjà existante ; le nombre de clés reste inchangé.

> [!question]- Atelier 12.2 — Recherche sans exception (autonome)
> **Consigne :** crée un dictionnaire contenant `INC-301` à `35` minutes. Lis au clavier une référence, puis affiche sa durée si elle existe ou `Référence inconnue` sinon. Accepte aussi `inc-301` sans dupliquer la clé.
>
> **Attendu :** `35` pour les deux écritures et le message d'absence pour `INC-999`.
>
> > [!tip]- Indice facultatif
> > Fournis `StringComparer.OrdinalIgnoreCase` au constructeur. Utilise `TryGetValue` plutôt que l'indexeur en lecture.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > Dictionary<string, int> durees =
> >     new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
> > durees.Add("INC-301", 35);
> > Console.Write("Référence : ");
> > string reference = (Console.ReadLine() ?? "").Trim();
> > if (durees.TryGetValue(reference, out int minutes))
> >     Console.WriteLine($"Durée : {minutes}");
> > else
> >     Console.WriteLine("Référence inconnue");
> > ```
> > **Pourquoi :** la comparaison ignore la casse ; `TryGetValue` évite une exception pour une clé absente.

> [!question]- Atelier 12.3 — Compter les incidents par équipe (transfert)
> **Consigne :** pour `{ "Réseau", "Support", "Réseau", "Matériel", "Support", "Réseau" }`, construis un dictionnaire contenant le nombre d'apparitions de chaque équipe. Affiche ensuite précisément les trois comptes avec une recherche par clé.
>
> **Attendu :** Réseau `3`, Support `2`, Matériel `1`.
>
> > [!tip]- Indice facultatif
> > Si la clé est connue, incrémente `compte[equipe]` ; sinon initialise-la à `1`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string[] equipes = { "Réseau", "Support", "Réseau", "Matériel", "Support", "Réseau" };
> > Dictionary<string, int> compte = new Dictionary<string, int>();
> > foreach (string equipe in equipes)
> > {
> >     if (compte.ContainsKey(equipe)) compte[equipe]++;
> >     else compte.Add(equipe, 1);
> > }
> > Console.WriteLine("Réseau : " + compte["Réseau"]);
> > Console.WriteLine("Support : " + compte["Support"]);
> > Console.WriteLine("Matériel : " + compte["Matériel"]);
> > ```
> > **Pourquoi :** chaque apparition augmente exactement un compteur. L'accès final est sûr puisque chaque nom apparaît dans les données de départ.

> [!question]- Atelier 12.4 — Bloquer les noms en double (autonome)
> **Consigne :** parcours `{ "Amina", "Noé", "amina", "Lina", "NOÉ" }`. Ajoute les noms dans un `HashSet<string>` insensible à la casse. Affiche le nombre de noms distincts et indique combien d'ajouts ont été refusés. Ne dépends pas de l'ordre d'énumération de l'ensemble.
>
> **Attendu :** `3` noms distincts et `2` doublons.
>
> > [!tip]- Indice facultatif
> > `HashSet.Add` renvoie `False` pour une valeur déjà présente. Compte ces retours.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > string[] noms = { "Amina", "Noé", "amina", "Lina", "NOÉ" };
> > HashSet<string> uniques = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
> > int doublons = 0;
> > foreach (string nom in noms)
> > {
> >     if (!uniques.Add(nom)) doublons++;
> > }
> > Console.WriteLine($"Distincts : {uniques.Count}");
> > Console.WriteLine($"Doublons : {doublons}");
> > ```
> > **Pourquoi :** les deux variantes de casse ne deviennent pas de nouvelles valeurs. Le nombre de refus mesure les doublons rencontrés.

## À retenir

- `Dictionary<TKey, TValue>` associe une clé unique à une valeur.
- `TryGetValue` évite l'accès risqué à une clé absente.
- `HashSet<T>` stocke une valeur au plus une fois selon son comparateur.
- Le comparateur fait partie de la règle d'unicité ; choisis-le explicitement pour des identifiants textuels.

**Projet facultatif débloqué :** [[Projet 05 - Contrôler les doublons d'incidents]].

**Fil rouge débloqué :** [[Étape 08 - Retrouver et identifier les tickets]].

## Valider le chapitre

- [ ] J'ai validé les quatre ateliers, les doublons et les recherches absentes. #suivi-csharp-collections

[[Chapitre 11 - Gérer une liste de taille variable|← Précédent]] · [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[Chapitre 13 - Interroger les collections avec LINQ|Suivant →]]
