# Démonstration — Calculer un prix TTC avec une fonction

**Temps conseillé : 15–20 minutes** · [[01 - Fondamentaux/05 - Fonctions et callbacks/01 - Cours|Revenir au cours]]

1. Avant de lancer le script, prédis les premières lignes et la dernière valeur.
2. Ouvre `Code/demo-CH05.js` et relis les commentaires.
3. Lance `node demo-CH05.js` depuis le dossier `Code`.
4. Compare la sortie avec le comportement décrit ci-dessous.
5. Modifie une seule valeur de départ, prédis le résultat puis relance le programme.

```js
function calculerTTC(prixHT, taux = 0.2) {
  if (!Number.isFinite(prixHT) || prixHT < 0) throw new RangeError("Prix invalide");
  return prixHT * (1 + taux);
}
console.log(`Total : ${calculerTTC(50).toFixed(2)} €`);
console.log(`Autre taux : ${calculerTTC(50, 0.1).toFixed(2)} €`);
```

**À observer :** La même fonction calcule 60.00 € et 55.00 € selon le taux ; `return` livre le nombre, l’affichage se fait à l’extérieur.

**Question de transfert :** quelle condition ou quel paramètre devrais-tu modifier pour réutiliser cette démonstration dans un autre contexte ?

**Suite :** [[01 - Fondamentaux/05 - Fonctions et callbacks/TP/TP 01 - Ecrire une fonction saluer|TP 01]].
