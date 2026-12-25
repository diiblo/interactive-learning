---
title: "Fil rouge — Étape 02 — Qualifier la priorité d'une intervention"
type: jalon
parcours: fondamentaux-csharp
ordre: 5.1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Fil rouge — Étape 02 — Qualifier la priorité d'une intervention

> [!info] Projet fil rouge obligatoire
> Ce jalon se réalise après [[Chapitre 05 - Décider avec les conditions et valider les saisies]]. Il réutilise les acquis précédents sans demander de notion future.

## Ce que tu ajoutes

Une estimation seule ne suffit pas : le Helpdesk doit aussi indiquer **l'urgence** du ticket. Tu ajoutes une décision à deux critères, sans changer la formule du coût.

**Débloqué après :** [[Chapitre 05 - Décider avec les conditions et valider les saisies]]. **Compétences nouvelles :** `bool`, `if / else if / else`, `&&`, `||`.

## Cahier des charges

Garde la référence `IT-001` et un total calculé comme à l'étape 1. Ajoute deux booléens : `serviceArrete` et `plusieursUtilisateurs`. Détermine la priorité :

- **P1** : service arrêté **et** plusieurs utilisateurs touchés.
- **P2** : un seul des deux critères est vrai.
- **P3** : aucun des deux critères n'est vrai.

Affiche `Ticket IT-001 — Priorité P2` pour un arrêt de service isolé.

**Recette obligatoire :** tous les couples `true/true`, `true/false`, `false/true`, `false/false` doivent donner P1, P2, P2, P3.

> [!tip]- Conseil avant de coder
> Teste le cas « les deux vrais » en premier ; après son exclusion, un `||` ne concerne plus que les deux cas mixtes.

> [!success]- Solution expliquée — étape 2
> ```csharp
> string reference = "IT-001";
> int heures = 2;
> decimal cout = heures * 45m + 20m;
> bool serviceArrete = true;
> bool plusieursUtilisateurs = false;
>
> string priorite;
> if (serviceArrete && plusieursUtilisateurs)
> {
>     priorite = "P1";
> }
> else if (serviceArrete || plusieursUtilisateurs)
> {
>     priorite = "P2";
> }
> else
> {
>     priorite = "P3";
> }
>
> Console.WriteLine($"Ticket {reference} — Priorité {priorite}");
> Console.WriteLine($"Estimation : {cout}");
> ```
> La formule du coût provient de l'étape 1 ; la nouvelle compétence est la **classification conditionnelle**. La décision ne dépend pas du montant.

## Validation

- [ ] Les quatre combinaisons donnent la bonne priorité et le coût reste inchangé. #suivi-csharp-fondamentaux

**À suivre :** [[Étape 03 - Piloter un menu Helpdesk]].

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
