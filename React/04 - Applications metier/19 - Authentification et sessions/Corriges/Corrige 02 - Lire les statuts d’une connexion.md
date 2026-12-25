# Corrigé 19.02 — Lire les statuts d’une connexion

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```text
Mauvais mot de passe → POST /api/login → 401 ; UI signale un échec.
Bon mot de passe → POST /api/login → 200 ; UI redirige.
API arrêtée → erreur réseau ; UI doit rester sur le formulaire.
Le message d’erreur reste générique pour ne pas révéler les comptes.
```

## Pourquoi cette solution ?

Le client ne déduit pas l’identité du contenu de son propre formulaire : il attend la réponse.

## Comment la vérifier ?

Vérifie qu’aucun échec ne déclenche une redirection vers le tableau de bord.

## Piège fréquent

Un HTTP 401 n’est pas une erreur de syntaxe React.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 02 - Lire les statuts d’une connexion|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
