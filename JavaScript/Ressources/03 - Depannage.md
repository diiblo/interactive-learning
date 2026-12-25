# Dépannage — Problèmes fréquents

**`node: command not found` / `node n’est pas reconnu`** : Node.js n’est pas installé ou le terminal n’a pas été redémarré après l’installation ; vérifier le PATH et `node --version`.

**`MODULE_NOT_FOUND`** : le terminal est probablement dans le mauvais dossier. Exécute `pwd` (macOS/Linux) ou `cd` (Windows) et vérifie le chemin du fichier.

**`ReferenceError: nom is not defined`** : un identifiant est utilisé sans déclaration ; il manque parfois les guillemets autour d’un texte.

**Rien ne s’affiche dans la page HTML** : un `console.log` écrit dans la console, pas dans le contenu HTML. Ouvre F12 → Console.

**Aucun message dans la console** : vérifier le chemin `src` de la balise `script`, enregistrer le fichier puis actualiser la page.

**Un calcul produit `NaN`** : examiner les valeurs d’entrée avec `console.log` et vérifier la conversion avec `Number.isNaN` ou `Number.isFinite`.

**Un nombre s’affiche avec trop de décimales** : `.toFixed(2)` formate l’affichage mais produit une chaîne.

**Les corrections ne s’ouvrent pas dans Obsidian** : ouvrir le dossier entier `JavaScript - Formation complete Obsidian` en tant que coffre et non une sous-partie.

## Lot 05 — Problèmes fréquents

- **`fetch is not defined` :** utiliser Node.js 20+ pour les exemples Node ou un navigateur récent.
- **`ECONNREFUSED` :** démarrer `node Ressources/Tests/api-lot05.cjs` et vérifier le port 5605.
- **`EADDRINUSE` :** arrêter l'ancien serveur d'exercice avant de lancer les tests automatisés.
- **Une erreur `404` ne déclenche pas `catch` :** vérifier `response.ok` et lancer une erreur explicitement.
- **Un `.then` transmet `undefined` :** vérifier qu'il retourne une valeur ou une Promise.
- **La page semble figée :** éviter les boucles synchrones longues ; vérifier que les timers sont nettoyés.
