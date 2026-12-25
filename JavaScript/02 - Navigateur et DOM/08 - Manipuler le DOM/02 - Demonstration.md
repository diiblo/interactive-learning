# Démonstration guidée — Première page rendue par JavaScript

**Durée :** 20 minutes. Ouvre `Code/demo-CH08-index.html` dans le navigateur ; le script est chargé avec `defer`.

1. Dans **Éléments**, inspecte le conteneur `#demo` qui est vide au départ.
2. Dans le fichier `Code/demo-CH08.js`, observe la création du titre et de la liste avec `createElement`.
3. Identifie `textContent` et `append` ; explique pourquoi les noms ne passent pas par `innerHTML`.
4. Change les données, recharge la page et vérifie les nouveaux nœuds.
5. Appelle `rendre([])` depuis la console pour voir l’état vide.

**Validation :** aucun `li` en double après deux appels de `rendre`.
