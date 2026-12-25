---
type: correction
parcours: blazor
lot: 9
chapitre: 25
numero: "25.05"
tags: [blazor, correction, lot-09]
---
# Corrigé TP 25.05 — Ajouter WebAssembly sans exposer le serveur

## Démarche de référence

Dans le modèle Blazor Web App avec WebAssembly/Auto, le projet `.Client` contient les composants exécutables par le navigateur. L’accès aux données protégées passe par une API serveur autorisée. Vérifier la configuration réelle du modèle généré plutôt que recopier une configuration Server seule.

## Vérification attendue

Le composant client s’affiche ; aucune chaîne de connexion SQL, aucun secret et aucun `DbContext` serveur dans `.Client`.

**À vérifier localement :** compile / exécute l'exemple et compare le comportement prévu au comportement observé. Cette correction est une proposition de solution, non un compte-rendu d'exécution réelle.

## Point à retenir

Le rendu détermine où et quand le composant peut réagir, pas seulement son HTML.

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.05 - Ajouter WebAssembly sans exposer le serveur|Reprendre le TP]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi]]
