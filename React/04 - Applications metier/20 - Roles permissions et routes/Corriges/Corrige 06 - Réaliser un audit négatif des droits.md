# Corrigé 20.06 — Réaliser un audit négatif des droits

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```js
// Exemples de vérifications dans un test Node :
assert.equal((await go('/api/admin/audit')).response.status,401);
const member = await signIn('demo@local.test','demo1234');
const denied = await go('/api/admin/audit',{headers:{cookie:member.sessionCookie}});
assert.equal(denied.response.status,403);
const own = await go('/api/dashboard',{headers:{cookie:member.sessionCookie}});
assert.ok(own.body.items.every(item=>item.ownerId==='u1'));
```

## Pourquoi cette solution ?

Un test négatif prouve le refus d’accès, pas seulement le fonctionnement nominal.

## Comment la vérifier ?

Ajoute un test qui cherche « Audit » en session membre et obtient zéro résultat.

## Piège fréquent

Une assertion sur le seul contenu de la page ne vérifie pas l’API.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 06 - Réaliser un audit négatif des droits|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
