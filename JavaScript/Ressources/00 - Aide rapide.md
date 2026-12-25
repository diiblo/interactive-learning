# Aide rapide — Premiers scripts JavaScript

| Action | Commande / outil |
|---|---|
| Version de Node | `node --version` |
| Version de npm | `npm --version` |
| Exécuter un fichier depuis son dossier | `node nom-du-fichier.js` |
| Tester sa syntaxe sans exécution | `node --check nom-du-fichier.js` |
| Ouvrir la console du navigateur | F12 puis onglet Console |
| Afficher une valeur | `console.log(valeur);` |
| Inspecter un type | `typeof valeur` |
| Convertir une chaîne en nombre | `Number(texte)` |
| Vérifier `NaN` | `Number.isNaN(nombre)` |
| Tester l'égalité stricte | `a === b` |

**Astuce :** place ton terminal dans le dossier qui contient le fichier, ou fournis son chemin complet à `node`.


## Lot 02 — Boucles, fonctions, tableaux

| Action | Exemple |
|---|---|
| Compter dix tours | `for (let i = 1; i <= 10; i++) { ... }` |
| Continuer tant qu’une condition reste vraie | `while (epargne < objectif) { ... }` |
| Quitter une boucle | `break` |
| Ignorer le tour courant | `continue` |
| Définir une fonction | `function calculer(a, b) { return a + b; }` |
| Passer un callback | `executer(a, b, addition)` |
| Ajouter à un tableau | `liste.push(element)` |
| Lire une propriété | `produit.stock` |
| Parcourir un tableau | `for (const valeur of liste) { ... }` |
