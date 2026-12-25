# Corrigé 19.06 — Tester le cycle complet de session

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```bash
npm run test:api
# Scénarios attendus :
# mauvais mot de passe → 401
# login sans X-CSRF-Token → 403
# membre connecté /api/me → role: member
# membre /api/admin/audit → 403
# après logout /api/dashboard → 401
```

## Pourquoi cette solution ?

Les assertions API donnent une preuve indépendante de l’affichage React.

## Comment la vérifier ?

Fais échouer volontairement l’une des protections dans une copie locale, puis rétablis-la.

## Piège fréquent

Une capture de la page ne prouve pas que le serveur refuse les accès.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 06 - Tester le cycle complet de session|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
