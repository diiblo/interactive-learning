# Quote Builder — Travail guidé

Ce projet utilise les acquis des chapitres **07 à 12**. Réalise les étapes avant de consulter la solution.

## A. Modèle de données

- [ ] Créer `Produit`, `LigneDevis`, `SaisieLigne`, `ClientDevis` et `TotauxDevis`.
- [ ] Expliquer pourquoi `Guid` identifie une ligne, même si deux lignes concernent le même produit.
- [ ] Définir `[Range]`, `[Required]`, `[EmailAddress]` et `[StringLength]`.

## B. Service

- [ ] Créer `DevisService` en `Scoped`.
- [ ] Protéger l'ajout de quantité nulle et de produit inconnu.
- [ ] Calculer les montants avec `decimal` puis arrondir à deux décimales.
- [ ] Supprimer une ligne par identifiant.

## C. Page Razor

- [ ] `EditForm` de ligne avec `FormName="ligne-devis"` et validation.
- [ ] `@foreach` avec `@key` et bouton de suppression.
- [ ] Remise entre 0 et 30 %.
- [ ] `EditForm` client avec `FormName="client-devis"`.

## D. À démontrer sans copier

1. Quelle différence entre `@bind` et `@bind-Value` ?
2. Pourquoi un service `Scoped` est préférable ici à `Singleton` ?
3. Quelle méthode lance la validation d'un `EditForm` ?
4. Pourquoi doit-on vérifier une règle métier même si l'interface comporte déjà une validation ?
5. Pourquoi une actualisation complète peut-elle faire perdre le devis ?

**Les résultats chiffrés et cas limites** sont regroupés dans [[80 - Projets/Projet 01 - Quote Builder/03 - Recette du projet|la recette]].
