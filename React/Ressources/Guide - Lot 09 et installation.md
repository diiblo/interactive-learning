# Installer le lot 09 sans casser son coffre Obsidian

**Option recommandée :** télécharger et extraire l'archive cumulative 01–27 dans **un coffre de travail distinct** ; recopier ensuite sa progression personnelle dans le tableau de bord mis à jour.

**Ajout manuel du lot seul :** copier le dossier `05 - Architecture et production` et `Ressources/Code/ReactLab-Lot09`, ainsi que les notes du lot, dans ton coffre existant. L'archive du lot seul ne contient **pas de deuxième tableau de bord** : les nouvelles cases sont dans le tableau de bord de l'archive cumulative.

La structure reste : 1 seul `01 - Tableau de bord.md`, 5 grandes parties, 30 chapitres prévus, 6 TP et 6 corrigés par chapitre. L'état actuel de cette version cumulative est 27 chapitres et 162 TP corrigés.

## Exécuter les exemples

Dans `Ressources/Code/ReactLab-Lot09` :

```sh
npm install
npm test
npx playwright install chromium
npm run e2e
npm run build
```

Les téléchargements des dépendances et des navigateurs nécessitent une connexion. Le code livré est un exemple autonome pour apprendre les tests ; TeamSpace reste disponible sous `Projets/03 - TeamSpace/Code`.
