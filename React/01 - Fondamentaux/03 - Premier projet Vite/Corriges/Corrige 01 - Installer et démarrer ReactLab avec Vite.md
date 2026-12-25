# Corrigé du TP 01 — Installer et démarrer ReactLab avec Vite

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 01 - Installer et démarrer ReactLab avec Vite|retour à l’énoncé]].

## Solution de référence

```bash
node --version
npm --version
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
npm run dev
```

Ouvre l’URL indiquée (souvent `http://localhost:5173/`). Dans `src/App.jsx`, remplace le titre initial par `ReactLab`. Enregistre : le navigateur doit refléter le changement. Pour arrêter : `Ctrl+C`.

**À remettre :** les commandes utilisées, l’URL constatée, une capture de l’application avec le nouveau titre.

## Pourquoi cette solution ?

Cette séquence crée un vrai projet React ; tu apprends à distinguer la génération du squelette (`npm create`), l’installation (`npm install`) et le serveur (`npm run dev`).

## Test et variante

`npm run build` doit aussi pouvoir être lancé depuis `react-lab` une fois les dépendances installées.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
