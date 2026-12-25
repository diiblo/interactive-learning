# Démonstration — Deux environnements, un langage

**Durée indicative : 15–20 min.** Crée un dossier `js-lab` puis deux fichiers.

**1. `bonjour.js`**

```js
console.log("Bienvenue dans JavaScript");
console.log("Ce fichier peut être lu par Node ou le navigateur.");
console.log(`Environnement navigateur : ${typeof window !== "undefined"}`);
```

**2. `index.html`**

```html
<!doctype html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Découvrir JS</title></head>
<body>
  <h1>Ma première expérience</h1>
  <script src="bonjour.js" defer></script>
</body>
</html>
```

**3. Exécution :** lance `node bonjour.js`, puis ouvre le HTML dans le navigateur et affiche sa console. Le troisième message passe de `false` à `true` selon l'environnement. Le texte `h1` est affiché dans la page, alors que `console.log` reste dans la console.

**4. Expérimentation :** mets une faute dans `console.log` : observe l'erreur, puis rétablis le code. N'oublie pas d'enregistrer le fichier avant de relancer.

**Questions :** Pourquoi Node n'affiche-t-il pas la page HTML ? Où est exécuté `console.log` ? Que fournit l'environnement en plus du langage ?
