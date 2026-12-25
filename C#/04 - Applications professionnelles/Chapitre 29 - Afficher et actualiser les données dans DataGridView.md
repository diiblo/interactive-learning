---
title: "Chapitre 29 — Afficher et actualiser les données dans DataGridView"
type: cours
parcours: csharp-applications-v1
ordre: 29
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 29 — Afficher et actualiser les données dans DataGridView

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Afficher une collection métier dans DataGridView, réagir à une sélection et actualiser l’affichage sans faux lien avec la base.

**Prérequis :** Chapitres 25–26 : WinForms ; 11 : listes ; 15 : classes ; 28 : dépôt ADO.NET pour l’extension facultative.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Une source de données pour la grille

`DataGridView` affiche des lignes et colonnes. `BindingSource` sert d'intermédiaire entre une collection et le contrôle. Une `BindingList<T>` notifie notamment les **ajouts et suppressions** à la grille. Pour les modifications d'une propriété d'un objet existant, utilise une notification supplémentaire (`INotifyPropertyChanged`) ou appelle `ResetBindings(false)`.

Nous construisons d'abord une grille **en mémoire** ; le branchement à SQL Server sera une étape ultérieure. Le contrôle ne sauvegarde rien automatiquement en base.


### 2. Programme Windows Forms complet : grille et ajout

Crée un nouveau projet WinForms .NET 10, puis remplace entièrement `Program.cs` :

```csharp
using System.ComponentModel;
using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new GrilleForm());

public sealed class TicketLigne
{
    public int Id { get; set; }
    public string Sujet { get; set; } = "";
    public bool EstClos { get; set; }
}

public sealed class GrilleForm : Form
{
    private readonly BindingList<TicketLigne> donnees = new()
    { new() { Id = 1, Sujet = "Écran", EstClos = false } };
    private readonly BindingSource source = new();
    private readonly DataGridView grille = new();

    public GrilleForm()
    {
        Text = "Tickets Helpdesk";
        Width = 700;
        Height = 400;
        grille.Dock = DockStyle.Fill;
        grille.ReadOnly = true;
        grille.AllowUserToAddRows = false;
        grille.AutoGenerateColumns = true;
        source.DataSource = donnees;
        grille.DataSource = source;
        Button ajouter = new() { Text = "Ajouter INC-2", Dock = DockStyle.Top };
        ajouter.Click += (s, e) =>
            donnees.Add(new TicketLigne { Id = 2, Sujet = "Clavier", EstClos = false });
        Controls.Add(grille);
        Controls.Add(ajouter);
    }
}
```

**Résultat :** une ligne visible au lancement, deux après le clic. Cette démonstration n'est pas une interface de production : un second clic ajoutera une deuxième ligne d'identifiant 2. Dans une vraie application, une validation métier ou la base garantit l'unicité.


### 3. Sélectionner et actualiser proprement

`CurrentRow?.DataBoundItem` retourne l'objet représentant la ligne courante. Teste son type avant de lire ses propriétés :

```csharp
if (grille.CurrentRow?.DataBoundItem is TicketLigne ticket)
    MessageBox.Show($"Ticket sélectionné : {ticket.Id}");
else
    MessageBox.Show("Sélectionne une ligne.");
```

Quand tu modifies `ticket.EstClos` directement, demande ensuite `source.ResetBindings(false)` afin de rafraîchir l'affichage ; le modèle de démonstration n'implémente pas `INotifyPropertyChanged`. Quand tu recharges depuis SQL Server, remplace les données dans la liste en mémoire **après** l'appel au dépôt ; n'invente pas une persistance à partir du bouton `Ajouter`.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 29.1 — Afficher trois tickets
> **Consigne :** Initialise `BindingList<TicketLigne>` avec 3 objets et lie-la à une grille en lecture seule.
>
> **Résultat attendu :** Trois lignes visibles, colonnes `Id`, `Sujet`, `EstClos`.
>
> > [!tip]- Indice facultatif
> > Reprends la classe et le `BindingSource` du programme complet.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > BindingList<TicketLigne> donnees =
> > [
> >     new() { Id = 1, Sujet = "Écran", EstClos = false },
> >     new() { Id = 2, Sujet = "Clavier", EstClos = true },
> >     new() { Id = 3, Sujet = "Souris", EstClos = false }
> > ];
> > BindingSource source = new() { DataSource = donnees };
> > DataGridView grille = new() { Dock = DockStyle.Fill, ReadOnly = true,
> >     AllowUserToAddRows = false, DataSource = source };
> > Controls.Add(grille);
> > ```
> >
> > **Pourquoi :** La liste fournit des objets, le BindingSource les expose à la grille ; aucune construction manuelle de lignes n’est requise.
> >
> > **Tests complémentaires :** Vérifie les valeurs booléennes dans la troisième colonne.
>


> [!question]- Atelier 29.2 — Afficher le sujet sélectionné
> **Consigne :** Ajoute un bouton `Détails`. Il affiche le sujet de la ligne choisie ou un message si rien n’est sélectionné.
>
> **Résultat attendu :** Pour la première ligne, le message contient `Écran`.
>
> > [!tip]- Indice facultatif
> > Accède à `CurrentRow?.DataBoundItem` avec le filtrage `is TicketLigne`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Button details = new() { Text = "Détails", Dock = DockStyle.Top };
> > details.Click += (s, e) =>
> > {
> >     if (grille.CurrentRow?.DataBoundItem is TicketLigne t)
> >         MessageBox.Show(t.Sujet);
> >     else
> >         MessageBox.Show("Aucune ligne sélectionnée.");
> > };
> > Controls.Add(details);
> > ```
> >
> > **Pourquoi :** Le clic agit sur l’objet actuellement associé à la grille, plutôt que de lire une cellule dont le format peut changer.
> >
> > **Tests complémentaires :** Essaie sur la deuxième ligne, puis lorsque la liste est vide.
>


> [!question]- Atelier 29.3 — Clore et rafraîchir
> **Consigne :** Le bouton `Clore` passe `EstClos` à vrai sur le ticket choisi, puis actualise la grille.
>
> **Résultat attendu :** La case booléenne de la ligne sélectionnée devient cochée.
>
> > [!tip]- Indice facultatif
> > `source.ResetBindings(false)` permet de notifier la grille dans ce modèle simple.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Button clore = new() { Text = "Clore", Dock = DockStyle.Top };
> > clore.Click += (s, e) =>
> > {
> >     if (grille.CurrentRow?.DataBoundItem is TicketLigne t)
> >     {
> >         t.EstClos = true;
> >         source.ResetBindings(false);
> >     }
> > };
> > Controls.Add(clore);
> > ```
> >
> > **Pourquoi :** Le modèle change d’abord, puis l’affichage est rafraîchi ; cela ne modifie pas encore SQL Server.
> >
> > **Tests complémentaires :** Recharge l’écran : sans persistance, l’état initial revient.
>


## Bilan et prochaine étape

**Tu dois savoir :** Afficher une collection métier dans DataGridView, réagir à une sélection et actualiser l’affichage sans faux lien avec la base.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** La grille peut maintenant afficher les tickets, mais une application distribuée doit externaliser sa configuration et afficher correctement textes, dates et montants.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 28 - Séparer le métier et accéder à SQL Server avec ADO.NET]]

**Suivant :** [[Chapitre 30 - Gérer la configuration, les ressources et les cultures]]
