---
type: cours
parcours: blazor
chapitre: 9
partie: 2
statut: a-faire
tags: [blazor, cours, lot-03]
---

# Chapitre 09 — Faire communiquer les composants Blazor

> **Mission :** créer une page `/objectifs` avec des composants réutilisables. L'état est possédé par la page parente ; les enfants reçoivent des données et signalent des intentions sans modifier directement la liste.
>
> **Prérequis :** événements (`@onclick`), binding (`@bind`), création de composants Razor (chapitre 05). Toujours dans `BlazorLab`.

## 1. Pourquoi découper en composants ?

Quand tout le code est placé dans `Objectifs.razor`, on répète le HTML et il devient difficile de distinguer saisie, présentation et action. Nous allons séparer :

```text
Components/
├── Pages/Objectifs.razor          ← état de la liste et règles
└── Shared/
    ├── EnteteObjectifs.razor     ← données reçues
    ├── CarteContenu.razor        ← contenu fourni par le parent
    ├── ObjectifLigne.razor       ← affichage + callback
    └── SaisieObjectif.razor      ← saisie avec @bind-Value
```

Le composant enfant ne doit pas décider à la place du parent quelles lignes supprimer ou marquer comme terminées.

## 2. Transmettre des données avec `[Parameter]`

Crée `Components/Shared/EnteteObjectifs.razor` :

```razor
<h2>@Titre</h2>
<p>@SousTitre</p>

@code {
    [Parameter] public string Titre { get; set; } = "Objectifs";
    [Parameter] public string SousTitre { get; set; } = "";
}
```

Dans le parent :

```razor
<EnteteObjectifs Titre="Mes objectifs" SousTitre="Un pas après l'autre" />
```

Une **propriété publique marquée `[Parameter]`** peut être définie par le parent. Sans cette annotation, le parent ne peut pas fournir normalement cette donnée comme paramètre de composant. Évite de réassigner le paramètre dans l'enfant : au prochain rendu, le parent peut renvoyer sa propre valeur.

## 3. Fournir une zone personnalisable avec `RenderFragment`

```razor
<!-- Components/Shared/CarteContenu.razor -->
<section class="carte-contenu">
    @ChildContent
</section>

@code { [Parameter] public RenderFragment? ChildContent { get; set; } }
```

Et dans `Objectifs.razor` :

```razor
<CarteContenu>
    <strong>À retenir</strong>
    <p>Le contenu est fourni par le parent.</p>
</CarteContenu>
```

`ChildContent` représente un fragment de rendu, non une chaîne HTML injectée. `RenderFragment` sera utile plus tard pour les composants Radzen et les gabarits de tableaux.

## 4. Faire remonter une action avec `EventCallback<T>`

Un enfant reçoit l'identifiant d'un objectif et expose un événement fortement typé :

```razor
<!-- Components/Shared/ObjectifLigne.razor -->
<li @key="Id">
    <span>@Titre — @(Termine ? "Terminé" : "À faire")</span>
    <button type="button" aria-pressed="@Termine"
            @onclick="() => OnToggle.InvokeAsync(Id)">
        @(Termine ? "Rouvrir" : "Terminer")
    </button>
</li>

@code {
    [Parameter] public int Id { get; set; }
    [Parameter] public string Titre { get; set; } = "";
    [Parameter] public bool Termine { get; set; }
    [Parameter] public EventCallback<int> OnToggle { get; set; }
}
```

Le parent l'utilise ainsi :

```razor
@foreach (var item in objectifs)
{
    <ObjectifLigne @key="item.Id"
                  Id="@item.Id" Titre="@item.Titre" Termine="@item.Termine"
                  OnToggle="Basculer" />
}
```

La méthode `Basculer(int id)` appartient au **parent** et change le bon objet. La liste doit comporter des identifiants stables (`@key` est utile lorsque des lignes sont ajoutées ou retirées). `EventCallback<int>` vérifie le type et accepte une méthode asynchrone si nécessaire.

## 5. Binding d'un paramètre de composant

Pour qu'un parent puisse écrire `<SaisieObjectif @bind-Value="nouveau" />`, l'enfant expose une paire de paramètres :

```razor
<!-- Components/Shared/SaisieObjectif.razor -->
<label for="nouvel-objectif">Nouvel objectif</label>
<input id="nouvel-objectif" value="@Value" @oninput="ChangerAsync" />

@code {
    [Parameter] public string Value { get; set; } = "";
    [Parameter] public EventCallback<string> ValueChanged { get; set; }

    private Task ChangerAsync(ChangeEventArgs e) =>
        ValueChanged.InvokeAsync(e.Value?.ToString() ?? "");
}
```

C'est **la convention `Value` + `ValueChanged`** qui permet `@bind-Value`. Ici, l'enfant n'écrase pas lui-même `Value` : il avertit le parent de la nouvelle valeur. La page parente peut ensuite valider et ajouter une ligne. La variante moderne `@bind-Value:get`/`@bind-Value:set` existe aussi, mais garde cette première version explicite pour comprendre le flux.

## 6. Conserver une seule source de vérité

Une liste d'objectifs pourra ressembler à ceci dans la page :

```razor
@code {
    private sealed class Objectif(int id, string titre)
    {
        public int Id { get; } = id;
        public string Titre { get; } = titre;
        public bool Termine { get; set; }
    }

    private readonly List<Objectif> objectifs = [
        new(1, "Lire le chapitre 07"),
        new(2, "Pratiquer le binding")
    ];

    private void Basculer(int id)
    {
        var item = objectifs.FirstOrDefault(o => o.Id == id);
        if (item is not null) item.Termine = !item.Termine;
    }
}
```

Le parent effectue le changement ; Blazor réaffiche automatiquement les composants concernés après l'événement. Cette version ne sauvegarde pas la liste après rechargement de la page, ce qui est **normal**. Nous apprendrons la persistance bien plus tard.

## 7. Tester la communication

1. Change le titre transmis à `EnteteObjectifs` et vérifie le rendu.
2. Insère du contenu dans `CarteContenu` et vérifie sa place.
3. Clique « Terminer » sur la deuxième ligne : seule cette ligne change.
4. Clique de nouveau « Rouvrir » : l'état revient.
5. Entre un nouvel objectif, ajoute-le, et vérifie sa présence.
6. Réessaie avec un texte vide : la page ne doit pas créer de ligne sans titre.

**Erreur fréquente :** muter un `[Parameter]` directement dans l'enfant ou créer une deuxième copie mutable de la liste dans chaque enfant. Préfère le flux **parent → données, enfant → EventCallback, parent → nouvel état**.

## 8. Six ateliers du chapitre

Les TP 09.01 à 09.06 construisent progressivement `Objectifs.razor` et ses quatre composants. Le dernier exercice réunit tout en **CarnetDev V3**.

**Porte de sortie :** distinguer paramètre, fragment de rendu, événement typé et liaison bidirectionnelle d'un paramètre de composant.

---

[[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|← Chapitre précédent]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Chapitre 10 →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]
