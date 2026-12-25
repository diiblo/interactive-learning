# Corrigé 19-01 — Comprendre la portee lexicale

## Stratégie

La fonction retournée continue de lire le paramètre `prefixe` de sa fonction parente.

## Solution complète

Copie exécutable : **`Code/CH19-TP01-solution.js`**.

```js
'use strict';
function creerEtiquette(prefixe) {
  return function (nom) {
    return `${prefixe} : ${String(nom)}`;
  };
}
module.exports = {creerEtiquette};
if (require.main === module) {
  const dev = creerEtiquette('DEV');
  const qa = creerEtiquette('QA');
  console.log(dev('Mina')); // DEV : Mina
  console.log(qa('Mina')); // QA : Mina
}
```

## Explication du fonctionnement

`prefixe` est une variable lexicale capturée. Le retour de la fonction externe ne détruit pas cet environnement tant que la fonction interne reste accessible.

## Vérifier le résultat

Exécuter dans un terminal depuis le dossier `Code` du chapitre :

```bash
node "CH19-TP01-solution.js"
```

Puis, depuis la **racine du coffre Obsidian**, exécuter l'ensemble des tests :

```bash
node --test "Ressources/Tests/lot07.test.cjs"
```

Les tests de ce TP examinent notamment :

```js
assert.equal(s.creerEtiquette('DEV')('Mina'),'DEV : Mina');
assert.equal(s.creerEtiquette('QA')('Mina'),'QA : Mina');
const f=s.creerEtiquette('A'); assert.equal(f('x'),'A : x');
```

> Dans les tests ci-dessus, `s` désigne le module de solution importé automatiquement par le testeur.

## Comprendre plutôt que recopier

- Explique ce qui se passerait si tu modifiais une variable ou un objet partagé.
- Reprends le programme en modifiant une entrée, puis prévois le résultat avant l'exécution.
- Compare ton travail au corrigé et corrige uniquement ce qui est nécessaire.

[[04 - JavaScript avance/19 - Scope closures et this/TP/TP 01 - Comprendre la portee lexicale|Retour au TP]] · [[04 - JavaScript avance/19 - Scope closures et this/00 - Parcours|Parcours du chapitre]]
