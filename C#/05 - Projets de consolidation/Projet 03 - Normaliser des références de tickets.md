---
title: "Projet de consolidation 03 — Normaliser des références de tickets"
type: consolidation
parcours: fondamentaux-csharp
ordre: 803
obligatoire: false
tags: [csharp, learning-by-doing, fondamentaux]
---

# Projet de consolidation 03 — Normaliser des références de tickets

> [!info] Statut : facultatif
> Accessible après [[Chapitre 08 - Manipuler et formater des chaînes de caractères]]. Tu peux le faire pour consolider tes acquis sans bloquer ta progression obligatoire.

## Contexte et objectif

Le service informatique reçoit des références saisies rapidement, parfois entourées d'espaces et en minuscules. Crée un petit **outil console de normalisation** pour remettre les codes en forme et signaler les descriptions vides.

**Chapitre de déblocage :** [[Chapitre 08 - Manipuler et formater des chaînes de caractères]]. **Compétences :** console, conditions, boucles, méthodes, chaînes.

## Règles à appliquer

1. Affiche un menu : `1 - Normaliser une référence`, `2 - Vérifier une description`, `0 - Quitter`.
2. Pour le choix 1, demande une référence, supprime les espaces extérieurs, passe en majuscules et affiche le résultat. Si l'entrée ne commence pas par `IT-`, affiche `Préfixe attendu : IT-`.
3. Pour le choix 2, demande une description. Si elle est vide ou composée d'espaces, affiche `Description obligatoire` ; sinon affiche sa version débarrassée des espaces extérieurs.
4. Le menu revient jusqu'à la saisie `0` ; tout autre choix doit afficher `Choix inconnu`.
5. N'utilise ni tableau, ni classe créée par toi, ni fichier.

## Scénarios de recette

- Choix 1 avec `  it-008  ` → `IT-008`.
- Choix 1 avec `  pc-008  ` → `Préfixe attendu : IT-`.
- Choix 2 avec trois espaces → `Description obligatoire`.
- Choix 2 avec `  Écran noir  ` → `Écran noir`.
- Choix 9 → `Choix inconnu`.
- Choix 0 → arrêt.

> [!tip]- Indice facultatif
> Place la boucle du menu dans le programme principal. Écris deux fonctions locales `static string Normaliser(string texte)` et `static bool DescriptionValide(string texte)`.

> [!success]- Correction de référence — à comparer après les tests
> ```csharp
> string choix = "";
> while (choix != "0")
> {
>     Console.WriteLine("1 - Référence | 2 - Description | 0 - Quitter");
>     choix = Console.ReadLine() ?? "";
>     switch (choix)
>     {
>         case "1":
>             Console.Write("Référence : ");
>             string code = Normaliser(Console.ReadLine() ?? "");
>             if (code.StartsWith("IT-", StringComparison.Ordinal))
>                 Console.WriteLine(code);
>             else
>                 Console.WriteLine("Préfixe attendu : IT-");
>             break;
>         case "2":
>             Console.Write("Description : ");
>             string description = Console.ReadLine() ?? "";
>             if (DescriptionValide(description))
>                 Console.WriteLine(description.Trim());
>             else
>                 Console.WriteLine("Description obligatoire");
>             break;
>         case "0": Console.WriteLine("Au revoir"); break;
>         default: Console.WriteLine("Choix inconnu"); break;
>     }
> }
>
> static string Normaliser(string texte)
> {
>     return texte.Trim().ToUpperInvariant();
> }
>
> static bool DescriptionValide(string texte)
> {
>     return !string.IsNullOrWhiteSpace(texte);
> }
> ```
> Les responsabilités restent lisibles : le menu orchestre, `Normaliser` transforme, `DescriptionValide` contrôle. Le programme ne cherche pas encore à sauvegarder les données.

## Critères de validation

Le programme résiste aux six scénarios, ne quitte pas sur un choix erroné et n'altère pas les zéros des références.

- [ ] Projet terminé et six scénarios vérifiés. #suivi-csharp-fondamentaux

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
