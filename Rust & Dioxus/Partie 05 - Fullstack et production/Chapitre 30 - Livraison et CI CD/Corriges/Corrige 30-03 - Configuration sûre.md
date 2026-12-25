# Corrigé 30-03 — Configuration sûre

**Énoncé :** [[TP 30-03 - Configuration sûre]] · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : écrire une fonction qui refuse une variable serveur obligatoire manquante.

## Proposition

fn lire_config(nom: &str) -> Result<String, String> {
    std::env::var(nom).map_err(|_| format!("Configuration manquante : {nom}"))
}
#[test] fn erreur_sur_absence() {
    assert!(lire_config("VARIABLE_STUDYFLOW_NON_DEFINIE_POUR_TEST").is_err());
}

## Vérification
- Reprendre le critère : Erreur explicite sans dévoiler la valeur secrète.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[30 - Index des TP]].
