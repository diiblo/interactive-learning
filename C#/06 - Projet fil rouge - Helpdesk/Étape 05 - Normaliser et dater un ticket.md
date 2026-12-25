---
title: "Fil rouge — Étape 05 — Normaliser et dater un ticket"
type: jalon
parcours: fondamentaux-csharp
ordre: 9.1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Fil rouge — Étape 05 — Normaliser et dater un ticket

> [!info] Projet fil rouge obligatoire
> Ce jalon se réalise après [[Chapitre 09 - Travailler avec les dates et les durées]]. Il réutilise les acquis précédents sans demander de notion future.

## Ce que tu finalises pour les fondamentaux

La cinquième étape donne un ticket **normalisé et daté**, sans encore introduire de collection ou de persistance sur disque. Elle mobilise les chapitres 08 (chaînes) et 09 (dates), en plus des méthodes déjà acquises.

**Débloqué après :** [[Chapitre 09 - Travailler avec les dates et les durées]]. **Compétences nouvelles :** `Trim`, `ToUpperInvariant`, `DateOnly`, `AddDays`, comparaison.

## Cahier des charges

1. Partir de la référence `"  it-015  "`.
2. La normaliser sous la forme `IT-015`, sans supprimer les zéros.
3. Utiliser une ouverture au **27 novembre 2026**.
4. Calculer l'échéance **5 jours calendaires** plus tard.
5. Comparer avec la date de contrôle du **3 décembre 2026** : le ticket doit être en retard.
6. Afficher la référence, l'échéance et le message `En retard` ou `Dans le délai`.

**Recette :** référence `IT-015`, échéance `2026-12-02`, contrôle le 3 décembre → `En retard`. Contrôle le 2 décembre → `Dans le délai`.

> [!tip]- Conseil avant de coder
> Sépare les responsabilités dans deux fonctions simples : `NormaliserReference` (texte) et `EstEnRetard` (comparaison). `DateOnly` s'occupe des changements de mois.

> [!success]- Solution expliquée — étape 5
> ```csharp
> string reference = NormaliserReference("  it-015  ");
> DateOnly ouverture = new DateOnly(2026, 11, 27);
> DateOnly echeance = ouverture.AddDays(5);
> DateOnly controle = new DateOnly(2026, 12, 3);
>
> Console.WriteLine($"Référence : {reference}");
> Console.WriteLine($"Échéance : {echeance:yyyy-MM-dd}");
> if (EstEnRetard(controle, echeance))
> {
>     Console.WriteLine("En retard");
> }
> else
> {
>     Console.WriteLine("Dans le délai");
> }
>
> static string NormaliserReference(string texte)
> {
>     return texte.Trim().ToUpperInvariant();
> }
>
> static bool EstEnRetard(DateOnly dateControle, DateOnly echeance)
> {
>     return dateControle > echeance;
> }
> ```
> Le `if / else` s'appuie sur la méthode `EstEnRetard` : la date de contrôle doit être **strictement postérieure** à l'échéance. Aucun nouvel opérateur n'est requis.

## Et après les fondamentaux ?

Tu as désormais un programme capable de calculer, classer, répéter des commandes, structurer des règles et manipuler du texte et des dates. La suite du cours introduira les **tableaux et listes** pour conserver **plusieurs tickets** et produire des statistiques. Ne les implémente pas dans cette partie.

## Validation

- [ ] Référence, échéance et cas limite « jour exact de l'échéance » vérifiés. #suivi-csharp-fondamentaux

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
