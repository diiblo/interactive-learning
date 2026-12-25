# Corrigé 19.01 — Dessiner le parcours d’une session

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```text
Formulaire → POST /api/login → (si identifiants valides) serveur crée une session → cookie HttpOnly
Rechargement → GET /api/me + cookie → serveur retrouve l’utilisateur → React affiche la page
Sans cookie → /api/me donne {user:null}, /api/dashboard renvoie HTTP 401.
```

## Pourquoi cette solution ?

La distinction importante est « état utilisateur dans React » ≠ « session validée par le serveur ».

## Comment la vérifier ?

Essayez une requête directe sur `/api/dashboard` sans cookie : HTTP 401.

## Piège fréquent

Ne dessine pas un mot de passe enregistré dans React ou localStorage.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 01 - Dessiner le parcours d’une session|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
