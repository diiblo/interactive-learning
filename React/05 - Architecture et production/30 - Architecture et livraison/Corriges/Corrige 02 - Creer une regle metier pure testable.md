# Corrigé 02 — Creer une regle metier pure testable

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

La progression des tâches est calculée différemment dans deux pages. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```ts
export function completionRate(tasks: readonly {done:boolean}[]) {
  if (tasks.length===0) return 0;
  return Math.round(tasks.filter(t=>t.done).length/tasks.length*100);
}
```
Cas attendus : `[] → 0`, `[false,true] → 50`, `[true,true] → 100`. La fonction ne modifie pas `tasks`. Une version JS `.mjs` de cette fonction et ses tests sont fournis dans `Projets/04 - WorkBoard Pro/Code/src/domain/`.

## Recette

Lance `node --test src/domain/completion.test.mjs` dans WorkBoard Pro.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 02 - Creer une regle metier pure testable|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
