# Chapitre 26 — Démonstration guidée

### Démonstration : écrire un fichier et le relire

Crée `rapport.mjs` :

```js
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.join(process.cwd(), 'resultats');
await mkdir(dir, { recursive: true });
const file = path.join(dir, 'rapport.json');
await writeFile(file, JSON.stringify({ done: 3 }, null, 2), 'utf8');
const data = JSON.parse(await readFile(file, 'utf8'));
console.log(data.done);
```

Exécute `node rapport.mjs` deux fois : `writeFile` écrase l’ancien rapport. Supprime le dossier généré si tu veux recommencer.

### CLI simple

Exécute `node -e "console.log(process.argv)" -- bonjour`. Observe où Node place les arguments. Dans un vrai script, utilise `process.argv.slice(2)` pour obtenir les arguments utilisateur.

[[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au parcours]]
