# Prérequis et installation

- Un ordinateur Windows, macOS ou Linux.
- Un éditeur (par exemple Visual Studio Code).
- Node.js compatible avec la version installée de Vite. La documentation actuelle indique **20.19+ ou 22.12+** ; privilégie une version **LTS récente**.
- Un navigateur avec outils de développement et une connexion pour installer les dépendances.

Vérifie :

```bash
node --version
npm --version
```

Pour le chapitre 02, crée un dossier `js-lab` et lance `node fichier.mjs`.

Pour le chapitre 03 :

```bash
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
npm run dev
```

L'URL affichée par Vite est généralement `http://localhost:5173/` ; utilise celle indiquée dans le terminal si le port diffère.

Les fichiers de référence du projet sont dans `Ressources/Code/ReactLab-Lot01`. **Ils remplacent les fichiers du squelette Vite** après avoir créé le projet. Ne lance pas `npm install` dans ce dossier de référence seul.
