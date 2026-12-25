# Corrigé 29-02 — Tester un service avec injection de dépendances

## Résultat attendu

Les titres vides sont rejetés ; le dépôt reçoit un titre nettoyé ; list renvoie le résultat du dépôt.

## Solution complète

```javascript
export function createTaskService(repo) {
  if(!repo || typeof repo.add!=='function' || typeof repo.list!=='function') throw new TypeError('Dépôt invalide');
  return {
    create(title){
      if(typeof title!=='string' || title.trim().length<2) throw new Error('Titre trop court');
      return repo.add(title.trim());
    },
    list(){return repo.list();}
  };
}
```

## Explication

Inverser la dépendance permet de tester la logique sans base SQLite ni réseau.

**Pourquoi cette solution :** Verifier le titre avant d’appeler repo.add ; ne crée pas une base dans le service.

## Cas de vérification

```javascript
const saved=[];const service=m.createTaskService({add:s=>{saved.push(s);return 7},list:()=>saved});assert.equal(service.create('  Audit '),7);assert.deepEqual(service.list(),['Audit']);assert.throws(()=>service.create(' '));
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/29 - Tests et securite/TP/TP 02 - Tester un service avec injection de dépendances|Retour au TP]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Parcours du chapitre]]
