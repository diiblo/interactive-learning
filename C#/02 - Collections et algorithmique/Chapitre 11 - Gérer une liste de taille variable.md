---
title: "Chapitre 11 — Gérer une liste de taille variable"
type: cours
parcours: collections-csharp
ordre: 11
obligatoire: true
tags: [csharp, learning-by-doing, listes]
---
# Chapitre 11 — Gérer une liste de taille variable

> [!info] Repères
> [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 2

**Objectif concret :** conserver une quantité variable de tickets, en ajouter, en retirer, retrouver un élément et trier la liste.

**Prérequis :** [[Chapitre 10 - Travailler avec les tableaux et les matrices]], boucles, méthodes et validation d'une saisie (`TryParse`, chapitre 05).

**À produire :** un gestionnaire de tickets en mémoire. Les données disparaissent à l'arrêt ; la sauvegarde dans des fichiers sera enseignée plus tard.

## 1. Pourquoi une liste en plus des tableaux ?

Le tableau `string[] tickets` convient lorsque la taille est connue et fixe. Dans une application Helpdesk, le nombre de tickets change pendant l'exécution. La classe générique **`List<T>`** permet d'ajouter ou retirer des éléments. Le `T` indique le type ; `List<string>` contient des chaînes et `List<int>` des entiers.

```csharp
List<string> tickets = new List<string>();
tickets.Add("INC-001");
tickets.Add("INC-002");
Console.WriteLine(tickets.Count); // 2
Console.WriteLine(tickets[0]);    // INC-001
```

`Count` est le **nombre actuel d'éléments**, l'équivalent de `Length` pour un tableau. La première position est toujours `0`. Dans un projet moderne, `List<string> tickets = new();` est une écriture abrégée qui signifie la même chose.

### Initialiser une liste et la parcourir

```csharp
List<int> durees = new List<int> { 20, 35, 15 };
foreach (int duree in durees)
    Console.WriteLine(duree);
// 20, puis 35, puis 15
```

Une liste ne mélange pas arbitrairement les types. `List<int>` ne peut pas recevoir directement une chaîne comme `"45"` : convertis la saisie au préalable si tu veux un entier.

## 2. Ajouter, insérer, rechercher, retirer

| Opération | Rôle | Attention |
|---|---|---|
| `Add(valeur)` | Ajouter à la fin | La taille augmente |
| `Insert(position, valeur)` | Insérer à un indice donné | Position entre `0` et `Count` inclus |
| `Contains(valeur)` | Tester la présence d'une valeur | Comparaison par défaut, sensible à la casse pour des chaînes |
| `IndexOf(valeur)` | Obtenir la première position | Renvoie `-1` si absent |
| `Remove(valeur)` | Retirer la première occurrence correspondante | Renvoie un booléen indiquant si un élément a été retiré |
| `RemoveAt(position)` | Retirer à une position précise | Position entre `0` et `Count - 1` |
| `Clear()` | Vider la liste | Retire tous les éléments |

```csharp
List<string> tickets = new List<string> { "INC-001", "INC-003" };
tickets.Insert(1, "INC-002");
Console.WriteLine(tickets[1]); // INC-002
Console.WriteLine(tickets.Contains("INC-004")); // False
Console.WriteLine(tickets.IndexOf("INC-003")); // 2
bool retire = tickets.Remove("INC-002");
Console.WriteLine(retire);        // True
Console.WriteLine(tickets.Count); // 2
```

`Remove("INC-002")` cherche une **valeur**. `RemoveAt(1)` enlève l'élément de **position 1**, quel que soit son contenu. Avant `RemoveAt`, vérifie la position :

```csharp
int indice = 5;
if (indice >= 0 && indice < tickets.Count)
    tickets.RemoveAt(indice);
else
    Console.WriteLine("Indice invalide");
```

> [!warning] Attention aux doublons
> `Remove(valeur)` retire une seule occurrence. Si une liste contient `"A", "A", "B"`, retirer `"A"` laisse encore un `"A"`. La suppression de toutes les occurrences nécessite une stratégie explicite.

## 3. Parcours et modification : une règle importante

On peut **lire** une liste avec `foreach`. En revanche, ajouter ou supprimer directement des éléments pendant ce `foreach` provoque généralement une `InvalidOperationException`.

```csharp
List<int> durees = new List<int> { 15, 0, 35, 0 };
for (int i = durees.Count - 1; i >= 0; i--)
{
    if (durees[i] == 0)
        durees.RemoveAt(i);
}
Console.WriteLine(string.Join(", ", durees)); // 15, 35
```

Pourquoi de droite à gauche ? Si tu retires une case, les éléments suivants glissent d'une position vers la gauche ; en avançant de gauche à droite, tu risquerais d'en sauter un. En reculant, les indices restants sont encore valides.

`string.Join(", ", durees)` assemble les valeurs pour l'affichage ; le chapitre 08 a déjà présenté les manipulations de chaînes. Son usage ici est une simple aide à l'affichage.

## 4. Trier et préserver l'ordre original

`Sort()` trie **la liste existante** ; pour des entiers, c'est l'ordre numérique croissant.

```csharp
List<int> durees = new List<int> { 45, 10, 30 };
durees.Sort();
Console.WriteLine(string.Join(", ", durees)); // 10, 30, 45
```

Si l'ordre de saisie doit être conservé, crée une **copie** avant de trier :

```csharp
List<int> saisies = new List<int> { 45, 10, 30 };
List<int> triees = new List<int>(saisies);
triees.Sort();
Console.WriteLine(string.Join(", ", saisies)); // 45, 10, 30
Console.WriteLine(string.Join(", ", triees));  // 10, 30, 45
```

Pour les chaînes, l'ordre et la sensibilité à la casse dépendent du comparateur utilisé. Nous ne chercherons pas ici à trier des identifiants mixtes selon des règles métier complexes.

## 5. Une méthode qui travaille sur une liste

Comme pour un tableau, une méthode peut recevoir une liste en paramètre. `List<int>` décrit le type du paramètre ; la méthode n'a pas besoin de créer la liste elle-même.

```csharp
static int Somme(List<int> valeurs)
{
    int total = 0;
    foreach (int valeur in valeurs)
        total += valeur;
    return total;
}

List<int> minutes = new List<int> { 15, 35, 20 };
Console.WriteLine(Somme(minutes)); // 70
```

Une `List<T>` est un objet : deux variables peuvent désigner **la même liste**. Ainsi, une méthode qui appelle `Add()` sur la liste reçue modifie aussi la liste de l'appelant. C'est utile quand c'est intentionnel ; sinon, travaille sur une copie.

## Démonstration guidée — Tickets en attente

```csharp
List<string> tickets = new List<string> { "INC-101", "INC-103" };
tickets.Insert(1, "INC-102");
foreach (string id in tickets)
    Console.WriteLine(id);

if (tickets.Contains("INC-102"))
{
    tickets.Remove("INC-102");
    Console.WriteLine("Ticket INC-102 clôturé");
}
Console.WriteLine($"En attente : {tickets.Count}");
// INC-101
// INC-102
// INC-103
// Ticket INC-102 clôturé
// En attente : 2
```

Reproduis l'exemple. Essaie ensuite de clôturer `INC-999`. `Remove` renverra `False` : tu peux utiliser ce résultat pour afficher « introuvable » sans provoquer d'erreur.

## Ateliers — applique les notions étudiées

> [!question]- Atelier 11.1 — Alimenter un carnet de tickets (guidé)
> **Consigne :** crée une liste vide de chaînes, ajoute dans cet ordre `INC-015`, `INC-016`, `INC-017`, puis affiche son nombre d'éléments et chaque référence. Ajoute ensuite `INC-014` en tête de liste.
>
> **Attendu :** `Count` final de `4`, puis les quatre références en commençant par `INC-014`.
>
> > [!tip]- Indice facultatif
> > Commence avec `new List<string>()`, utilise trois appels à `Add`, puis `Insert(0, ...)`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > List<string> tickets = new List<string>();
> > tickets.Add("INC-015");
> > tickets.Add("INC-016");
> > tickets.Add("INC-017");
> > tickets.Insert(0, "INC-014");
> > Console.WriteLine(tickets.Count);
> > foreach (string ticket in tickets)
> >     Console.WriteLine(ticket);
> > ```
> > **Pourquoi :** `Add` place chaque ticket à la fin ; `Insert(0, ...)` décale les entrées d'une position, sans en perdre.

> [!question]- Atelier 11.2 — Clôturer par référence (autonome)
> **Consigne :** à partir de `{ "INC-001", "INC-002", "INC-003" }`, lis une référence puis tente de la retirer. Affiche `Clôturé` si elle existait, sinon `Introuvable`. Teste `INC-002` et `INC-999` sur des listes identiques réinitialisées.
>
> **Attendu :** `Clôturé` avec deux tickets restants ; `Introuvable` avec trois tickets restants.
>
> > [!tip]- Indice facultatif
> > `Remove` renvoie déjà un `bool` : tu peux le tester directement dans un `if`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > List<string> tickets = new List<string> { "INC-001", "INC-002", "INC-003" };
> > Console.Write("Référence : ");
> > string reference = (Console.ReadLine() ?? "").Trim();
> > if (tickets.Remove(reference))
> >     Console.WriteLine("Clôturé");
> > else
> >     Console.WriteLine("Introuvable");
> > Console.WriteLine($"Restants : {tickets.Count}");
> > ```
> > **Pourquoi :** on ne suppose jamais qu'une référence est présente. La réponse de `Remove` suffit ; aucun indice n'est manipulé.

> [!question]- Atelier 11.3 — Nettoyer les durées nulles (autonome)
> **Consigne :** retire **toutes les durées égales à zéro** de `{ 0, 20, 0, 35, 0 }` avec une boucle parcourant la liste de droite à gauche. Ne supprime pas les autres valeurs.
>
> **Attendu :** `20, 35`. Teste également une liste contenant uniquement des zéros.
>
> > [!tip]- Indice facultatif
> > Pars de `Count - 1`. Après `RemoveAt(i)`, les éléments situés avant `i` n'ont pas bougé.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > List<int> durees = new List<int> { 0, 20, 0, 35, 0 };
> > for (int i = durees.Count - 1; i >= 0; i--)
> > {
> >     if (durees[i] == 0)
> >         durees.RemoveAt(i);
> > }
> > Console.WriteLine(string.Join(", ", durees));
> > ```
> > **Pourquoi :** les suppressions n'invalident jamais le prochain indice à visiter. Répète avec `{ 0, 0 }` : la liste finit vide.

> [!question]- Atelier 11.4 — Trier sans effacer l'historique (transfert)
> **Consigne :** garde l'ordre de saisie `{ 40, 10, 25 }`, mais affiche également une version triée. Après le tri, vérifie que la liste initiale reste inchangée.
>
> **Attendu :** initiale `40, 10, 25` ; triée `10, 25, 40`.
>
> > [!tip]- Indice facultatif
> > Crée `new List<int>(historique)` avant `Sort()`.
>
> > [!success]- Corrigé expliqué
> > ```csharp
> > List<int> historique = new List<int> { 40, 10, 25 };
> > List<int> ordonnees = new List<int>(historique);
> > ordonnees.Sort();
> > Console.WriteLine(string.Join(", ", historique));
> > Console.WriteLine(string.Join(", ", ordonnees));
> > ```
> > **Pourquoi :** `new List<int>(historique)` copie les valeurs. `Sort()` ne modifie que `ordonnees`.

## À retenir

- `List<T>` grandit ou rétrécit ; `Count` reflète sa taille courante.
- `Remove` enlève une valeur ; `RemoveAt` enlève une position.
- Une suppression pendant `foreach` est à éviter : préfère une boucle descendante pour retirer par indice.
- `Sort()` modifie directement la liste ; copie-la si son ordre d'origine doit survivre.

**Fil rouge débloqué :** [[Étape 07 - Gérer une file de tickets en mémoire]].

## Valider le chapitre

- [ ] J'ai réussi les quatre ateliers, testé une liste vide et distingué valeur et position. #suivi-csharp-collections

[[Chapitre 10 - Travailler avec les tableaux et les matrices|← Précédent]] · [[00 - Sommaire des collections et de l'algorithmique|Sommaire]] · [[Chapitre 12 - Associer des données avec des dictionnaires et des ensembles|Suivant →]]
