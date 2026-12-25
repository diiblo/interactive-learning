---
type: cours
parcours: blazor
chapitre: 8
partie: 2
statut: a-faire
tags: [blazor, cours, lot-03]
---

# Chapitre 08 — Lier les données à l'interface avec `@bind`

> **Mission :** transformer la saisie de CarnetDev en aperçu dynamique. Les données restent locales à la page ; les formulaires complets et la validation par attributs arrivent au chapitre 12.
>
> **Prérequis :** chapitre 07 et interactivité fonctionnelle ; garde le projet `BlazorLab`.

## 1. Afficher n'est pas lier

Quand nous affichons `<p>@nom</p>`, la valeur C# est envoyée vers l'interface : c'est un **affichage unidirectionnel**. Pour modifier la variable à partir d'un champ, Blazor propose la directive `@bind` :

```razor
@page "/saisie"
<PageTitle>Saisie — CarnetDev</PageTitle>

<label for="nom">Ton prénom</label>
<input id="nom" @bind="prenom" />
<p>Bonjour, @prenom !</p>

@code { private string prenom = ""; }
```

Sur un élément HTML `<input>`, `@bind` écoute **`onchange` par défaut** : la mise à jour est souvent visible lorsque le champ perd le focus ou lorsque le changement est confirmé. Ne confonds pas absence de changement instantané et panne de l'interactivité.

## 2. Voir le résultat à chaque frappe

Pour recevoir chaque modification, précise l'événement :

```razor
<input id="nom" @bind="prenom" @bind:event="oninput" />
```

`@bind:event="oninput"` déclenche la liaison dès la saisie. N'ajoute pas simultanément `@oninput="..."` sur le **même champ** : les attributs peuvent entrer en conflit. Lorsque tu souhaites effectuer une action après la mise à jour, utilise `@bind:after`.

## 3. Différents types de données

```razor
<label for="minutes">Minutes d'entraînement</label>
<input id="minutes" type="number" min="0" @bind="minutes" />

<label for="termine">
    <input id="termine" type="checkbox" @bind="termine" /> Objectif terminé
</label>

<label for="niveau">Niveau</label>
<select id="niveau" @bind="niveau">
    <option value="Débutant">Débutant</option>
    <option value="Intermédiaire">Intermédiaire</option>
</select>

<p>@minutes minute(s) — @niveau — @(termine ? "Terminé" : "À faire")</p>

@code {
    private int minutes = 15;
    private bool termine;
    private string niveau = "Débutant";
}
```

`int`, `bool` et `string` correspondent à des champs différents. Les contraintes HTML comme `min="0"` améliorent l'ergonomie mais ne remplacent pas la validation métier ou serveur. Un champ numérique vide ou non valide peut exiger un modèle nullable ou une validation adaptée : nous l'étudierons au chapitre 12.

## 4. Réagir **après** le binding

`@bind:after` exécute un délégué une fois que la valeur a été affectée :

```razor
<input @bind="objectif" @bind:event="oninput" @bind:after="ActualiserApercu" />
<p>@apercu</p>

@code {
    private string objectif = "";
    private string apercu = "Saisis un objectif";
    private void ActualiserApercu() =>
        apercu = string.IsNullOrWhiteSpace(objectif)
            ? "Saisis un objectif"
            : $"Objectif : {objectif.Trim()}";
}
```

Ne mets pas un `EventCallback` directement dans `@bind:after` ; il attend une méthode `Action` ou `Task` adaptée. Avec un appel HTTP futur, un `@bind:after="ChargerAsync"` peut retourner `Task`. Attention aux demandes envoyées à chaque touche et aux réponses reçues dans le désordre : nous traiterons le chargement asynchrone plus en détail au chapitre 10.

## 5. Contrôler une valeur avant de l'appliquer avec `:get` / `:set`

Tu peux ajuster la valeur lors de la liaison :

```razor
<label for="codeCourt">Code court (max. 8 caractères)</label>
<input id="codeCourt"
       @bind:get="codeCourt"
       @bind:set="NormaliserCode"
       @bind:event="oninput" />
<p>Code : @codeCourt</p>

@code {
    private string codeCourt = "";
    private void NormaliserCode(string valeur) =>
        codeCourt = valeur.Length <= 8 ? valeur : valeur[..8];
}
```

Les modificateurs `:get` et `:set` s'utilisent **ensemble**. Avec eux, la modification de la variable et du champ est cohérente. Pour un champ de saisie d'objectifs, une limite raisonnable est utile mais ne remplace pas une validation explicite au moment d'enregistrer.

## 6. Exemple final : la page `/saisie`

Le fichier de référence dans `90 - Ressources/Fichiers-exemples/Lot-03/Saisie.razor` contient une version cumulative avec : prénom, objectif, minutes, niveau, case « terminé », aperçu calculé et remise à zéro. Elle est destinée à la **comparaison après les exercices** ; évite de la copier au début du chapitre.

Deux comportements à distinguer :

- `@bind:event="oninput"` : actualise l'état à chaque frappe.
- `@onclick="Effacer"` : remplace des valeurs par programmation, puis Blazor réaffiche les champs.

**Exemple de recette :** saisir « API Blazor », vérifier l'aperçu, choisir « Intermédiaire », cocher la case, remettre à zéro, saisir un objectif très long et constater la limite ou le message voulu.

## 7. Pièges et limites

| Erreur courante | Pourquoi | Correction |
|---|---|---|
| `@Bind` | Les directives Razor respectent la casse | Écrire `@bind` |
| `@bind` et `@onchange` sur un même élément | Deux gestionnaires souhaitent contrôler le même événement | Utiliser `@bind:after` ou un modèle `:get/:set` |
| Le texte n'évolue qu'après perte du focus | `@bind` utilise `onchange` | Ajouter `@bind:event="oninput"` |
| Réinitialiser une variable sans réagir à l'interface | La page est statique | Vérifier l'interactivité (chapitre 07) |
| Prendre `min` ou `maxlength` pour une protection | Validation uniquement côté client/HTML | Valider les données métier (chapitre 12) |

## 8. Six ateliers du chapitre

Les TP 08.01 à 08.06 transforment progressivement `Saisie.razor` en aperçu dynamique. Tu n'utilises ni base de données ni bibliothèque externe ; tout se passe dans une page et les notions restent visibles.

**Porte de sortie :** expliquer les différences entre `@bind`, `@bind:event="oninput"`, `@bind:after` et `@bind:get/@bind:set`.

---

[[02 - Composants et interactivite/Chapitre 07 - Gerer les evenements utilisateur/00 - Cours|← Chapitre précédent]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Chapitre suivant →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]
