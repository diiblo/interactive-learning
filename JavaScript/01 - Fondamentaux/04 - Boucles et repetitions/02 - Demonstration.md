# Démonstration — Simulation d’une épargne jusqu’à objectif

**Temps conseillé : 15–20 minutes** · [[01 - Fondamentaux/04 - Boucles et repetitions/01 - Cours|Revenir au cours]]

1. Avant de lancer le script, prédis les premières lignes et la dernière valeur.
2. Ouvre `Code/demo-CH04.js` et relis les commentaires.
3. Lance `node demo-CH04.js` depuis le dossier `Code`.
4. Compare la sortie avec le comportement décrit ci-dessous.
5. Modifie une seule valeur de départ, prédis le résultat puis relance le programme.

```js
const objectif = 200;
const versement = 65;
let somme = 0;
let mois = 0;
while (somme < objectif) {
  somme += versement;
  mois++;
  console.log(`Mois ${mois} : ${somme} €`);
}
console.log(`Objectif atteint : ${mois} mois`);
```

**À observer :** Le programme s’arrête après quatre versements : 65, 130, 195 puis 260 €. Un objectif 0 donnerait zéro tour.

**Question de transfert :** quelle condition ou quel paramètre devrais-tu modifier pour réutiliser cette démonstration dans un autre contexte ?

**Suite :** [[01 - Fondamentaux/04 - Boucles et repetitions/TP/TP 01 - Compter de 1 a 10|TP 01]].
