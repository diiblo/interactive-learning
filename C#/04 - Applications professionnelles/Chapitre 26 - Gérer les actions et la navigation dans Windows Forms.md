---
title: "Chapitre 26 — Gérer les actions et la navigation dans Windows Forms"
type: cours
parcours: csharp-applications-v1
ordre: 26
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 26 — Gérer les actions et la navigation dans Windows Forms

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Valider les saisies de l’interface et transmettre une donnée entre deux fenêtres WinForms.

**Prérequis :** Chapitre 24 : événements ; chapitre 25 : Form, TextBox, Button, Label ; chapitre 05 : TryParse.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Comprendre les fenêtres modales

Une fenêtre ouverte avec `ShowDialog(this)` est **modale** : l'utilisateur termine ou annule cette interaction avant de revenir à la fenêtre appelante. `DialogResult.OK` signifie validation et `DialogResult.Cancel` signifie abandon. C'est plus explicite que de lire des variables globales.

`Show()` ouvre une fenêtre non modale, sans bloquer la précédente. Pour une saisie qui doit aboutir à un résultat, le mode modal simplifie le raisonnement. La fenêtre principale reste celle donnée à `Application.Run`.


### 2. Passer un texte d’un formulaire à l’autre

Ce programme constitue un **`Program.cs` complet**, dans un projet WinForms. La propriété `SujetValide` est renseignée seulement après validation.

```csharp
using System.Windows.Forms;

ApplicationConfiguration.Initialize();
Application.Run(new AccueilForm());

public sealed class AccueilForm : Form
{
    public AccueilForm()
    {
        Text = "Accueil Helpdesk";
        Button nouveau = new() { Text = "Nouveau ticket", Dock = DockStyle.Top };
        Label retour = new() { Dock = DockStyle.Fill };
        nouveau.Click += (s, e) =>
        {
            using SaisieForm dialog = new();
            if (dialog.ShowDialog(this) == DialogResult.OK)
                retour.Text = $"Sujet créé : {dialog.SujetValide}";
        };
        Controls.Add(retour);
        Controls.Add(nouveau);
    }
}

public sealed class SaisieForm : Form
{
    private readonly TextBox zone = new() { Dock = DockStyle.Top };
    public string SujetValide { get; private set; } = "";

    public SaisieForm()
    {
        Text = "Saisir un ticket";
        Button valider = new() { Text = "Valider", Dock = DockStyle.Top };
        Button annuler = new() { Text = "Annuler", Dock = DockStyle.Top };
        valider.Click += (s, e) =>
        {
            if (string.IsNullOrWhiteSpace(zone.Text))
            {
                MessageBox.Show("Sujet obligatoire.");
                return;
            }
            SujetValide = zone.Text.Trim();
            DialogResult = DialogResult.OK;
            Close();
        };
        annuler.Click += (s, e) => { DialogResult = DialogResult.Cancel; Close(); };
        Controls.Add(annuler);
        Controls.Add(valider);
        Controls.Add(zone);
    }
}
```

Observe trois comportements : clic Valider sans sujet (la fenêtre reste ouverte), Valider avec sujet (retour `OK`), Annuler (aucune modification du label d'accueil).


### 3. Ne pas contourner les validations

`TextBox.Text` est toujours du texte. Pour une durée numérique, `int.TryParse(zone.Text, out int heures)` permet de vérifier sans lever d'exception pour une saisie ordinaire invalide ; exige ensuite une plage acceptable. La validation du formulaire sert à guider l'utilisateur, **mais le métier doit également valider** ses propres règles.

`MessageBox.Show` présente une erreur ponctuelle. Pour plusieurs champs, `ErrorProvider` est une alternative à découvrir après cette première fenêtre ; il n'est pas exigé dans les exercices.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 26.1 — Retourner une référence depuis une boîte de dialogue
> **Consigne :** Reprends les deux fenêtres. Renomme `SujetValide` en `ReferenceValide` et affiche la référence `INC-77` dans l’accueil après un retour `OK`.
>
> **Résultat attendu :** L’accueil affiche `Référence : INC-77`; Annuler ne change rien.
>
> > [!tip]- Indice facultatif
> > Retourne la valeur par une propriété publique et consulte-la après `ShowDialog`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > // Dans SaisieForm, après validation :
> > ReferenceValide = zone.Text.Trim();
> > DialogResult = DialogResult.OK;
> > Close();
> > // Dans AccueilForm :
> > using SaisieForm dialogue = new();
> > if (dialogue.ShowDialog(this) == DialogResult.OK)
> >     retour.Text = $"Référence : {dialogue.ReferenceValide}";
> > ```
> >
> > **Pourquoi :** Le parent ne lit le résultat qu’après validation ; l’annulation ne produit pas de faux ticket.
> >
> > **Tests complémentaires :** Teste OK puis Annuler, et un texte constitué d’espaces.
>


> [!question]- Atelier 26.2 — Valider une durée positive
> **Consigne :** Dans la fenêtre de saisie, remplace le sujet par une durée en heures. Accepte seulement un entier de 1 à 24 avec `TryParse` ; sinon affiche `Durée invalide` sans fermer.
>
> **Résultat attendu :** `2` accepté ; `abc`, `0` et `25` refusés.
>
> > [!tip]- Indice facultatif
> > Fais `int.TryParse` puis compare les bornes avant `DialogResult.OK`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > if (!int.TryParse(zone.Text, out int duree) || duree < 1 || duree > 24)
> > {
> >     MessageBox.Show("Durée invalide");
> >     return;
> > }
> > DureeValide = duree; // propriété publique int avec private set
> > DialogResult = DialogResult.OK;
> > Close();
> > ```
> >
> > **Pourquoi :** `TryParse` empêche qu’une saisie textuelle ordinaire provoque une exception de conversion.
> >
> > **Tests complémentaires :** Teste `1`, `24`, `0`, `25`, `abc` et une zone vide.
>


> [!question]- Atelier 26.3 — Respecter le bouton Annuler
> **Consigne :** Ajoute un bouton Annuler à la fenêtre de saisie qui ferme la fenêtre, et vérifie que le texte affiché sur l’accueil reste inchangé.
>
> **Résultat attendu :** Le contenu précédent de l’accueil est conservé.
>
> > [!tip]- Indice facultatif
> > Retourne `DialogResult.Cancel` et n’écris rien dans la propriété de résultat.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > annuler.Click += (sender, args) =>
> > {
> >     DialogResult = DialogResult.Cancel;
> >     Close();
> > };
> > // Côté accueil : mise à jour uniquement si le résultat vaut DialogResult.OK.
> > ```
> >
> > **Pourquoi :** La distinction des deux résultats empêche d’enregistrer une saisie refusée.
> >
> > **Tests complémentaires :** Valide une première fois, réouvre, puis annule : l’ancien sujet doit rester affiché.
>


## Bilan et prochaine étape

**Tu dois savoir :** Valider les saisies de l’interface et transmettre une donnée entre deux fenêtres WinForms.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Les interactions graphiques sont maîtrisées. Nous allons éviter de bloquer l’interface pendant les opérations longues grâce à async/await.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 25 - Construire une interface Windows Forms]]

**Suivant :** [[Chapitre 27 - Exécuter des traitements asynchrones et des requêtes HTTP]]
