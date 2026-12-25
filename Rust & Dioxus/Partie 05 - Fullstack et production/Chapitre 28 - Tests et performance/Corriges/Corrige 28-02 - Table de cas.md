# Corrigé 28-02 — Table de cas

**Énoncé :** [[TP 28-02 - Table de cas]] · **Cours :** [[28 - Tests, debogage et performance]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : créer au moins six tests pour une validation de note entre 0 et 20, sans paniquer sur entrée absente.

## Proposition

fn valide_note(note: Option<i32>) -> bool { matches!(note, Some(0..=20)) }
#[test] fn table_cas() { for (n, ok) in [(Some(0),true),(Some(20),true),(Some(10),true),(Some(-1),false),(Some(21),false),(None,false)] { assert_eq!(valide_note(n), ok); } }

## Vérification
- Reprendre le critère : Bornes 0 et 20 acceptées ; 21 et absence refusées.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[28 - Index des TP]].
