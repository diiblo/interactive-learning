# Corrigé 29-05 — Autoriser les opérations sur un projet

## Résultat attendu

Lecture permise au propriétaire ou membre ; modification permise seulement au propriétaire ; utilisateur non concerné refusé.

## Solution complète

```javascript
export function canAccessProject(user,project,action) {
  if(!user||!project||!Number.isInteger(user.id)) return false;
  const owner=project.ownerId===user.id;
  const member=Array.isArray(project.memberIds)&&project.memberIds.includes(user.id);
  if(action==='read') return owner||member;
  if(action==='write'||action==='delete') return owner;
  return false;
}
```

## Explication

L’interface peut masquer une action, mais l’API doit toujours revérifier le droit côté serveur.

**Pourquoi cette solution :** `project.ownerId` et `project.memberIds` constituent la source de vérité.

## Cas de vérification

```javascript
const p={ownerId:1,memberIds:[2]};assert.equal(m.canAccessProject({id:1},p,'delete'),true);assert.equal(m.canAccessProject({id:2},p,'read'),true);assert.equal(m.canAccessProject({id:2},p,'write'),false);assert.equal(m.canAccessProject({id:3},p,'read'),false);
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 05 - Autoriser les opérations sur un projet|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]
