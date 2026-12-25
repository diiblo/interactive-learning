# Corrigé 20.04 — Protéger une ressource sur le serveur

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```js
if (path==='/api/admin/audit' && req.method==='GET') {
  if (!user) return reply(res,401,{error:'Session requise'});
  if (user.role!=='admin') return reply(res,403,{error:'Rôle administrateur requis'});
  return reply(res,200,{message:'Autorisé',users:2,projects:9,lastActions:[]});
}
```

## Pourquoi cette solution ?

Le serveur déduit le rôle de sa session, pas d’un champ envoyé par le navigateur.

## Comment la vérifier ?

Teste 401 (visiteur), 403 (membre) et 200 (administrateur).

## Piège fréquent

Un paramètre URL `?role=admin` ne peut jamais donner un privilège.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 04 - Protéger une ressource sur le serveur|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
