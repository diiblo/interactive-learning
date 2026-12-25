# Corrigé 28-01 — Progression testable

**Énoncé :** [[TP 28-01 - Progression testable]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : écrire `pourcentage(faites, total)` avec bornage à 100 et zéro sécurisé.

## Proposition

fn pourcentage(faites: u32, total: u32) -> u32 {
    if total == 0 { return 0; }
    ((faites.min(total) as u64 * 100) / total as u64) as u32
}
#[test] fn cas_limites() { assert_eq!(pourcentage(3, 4), 75); assert_eq!(pourcentage(9, 4), 100); assert_eq!(pourcentage(0, 0), 0); }

## Vérification
- Reprendre le critère : Le résultat est entre 0 et 100 ; 3/4 donne 75 ; zéro donne 0.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
