# Démonstration guidée — Fabriquer une fonction qui garde son contexte

**Objectif :** un panneau de statistiques doit compter des clics par bouton, sans variable globale.

## Étape 1 — Observer le problème

```js
let compteur = 0;
function clic() { compteur += 1; return compteur; }
```

Toutes les zones de l'application qui appellent `clic` partagent le même compteur. On veut **un compteur indépendant par zone**.

## Étape 2 — Construire une fabrique

```js
function creerCompteur(nom) {
  let nombre = 0;
  return {
    cliquer() { nombre += 1; return `${nom} : ${nombre}`; },
    lire() { return nombre; }
  };
}
```

`nombre` n'est pas une propriété publique. La fabrique renvoie deux fonctions qui utilisent les mêmes variables capturées.

## Étape 3 — Vérifier l'indépendance

```js
const recherche = creerCompteur('recherche');
const exportCSV = creerCompteur('export');
console.log(recherche.cliquer()); // recherche : 1
console.log(recherche.cliquer()); // recherche : 2
console.log(exportCSV.cliquer());  // export : 1
```

## Étape 4 — Extraire une méthode et raisonner sur `this`

```js
const interfaceUtilisateur = {
  nom: 'Catalogue',
  afficher() { return this.nom; }
};
const afficherPlusTard = interfaceUtilisateur.afficher.bind(interfaceUtilisateur);
console.log(afficherPlusTard()); // Catalogue
```

Sans `bind`, l'extraction fait perdre le contexte attendu en mode strict.

## Étape 5 — Tester les cas limites

- Créer deux compteurs et alterner leurs appels.
- Réinitialiser un compteur en ajoutant une méthode `reset`.
- Extraire une méthode et comparer le comportement avant/après `bind`.

**Enchaîner :** [[04 - JavaScript avance/19 - Scope closures et this/TP/TP 01 - Comprendre la portee lexicale|TP 19-01]].
