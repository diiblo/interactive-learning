# Chapitre 03 — Installer React et créer une application avec Vite

> Objectif : construire et lancer ton premier site React, puis comprendre le rôle des fichiers essentiels.

**Prérequis :** chapitres 01 et 02. **Temps indicatif :** 3 à 5 h avec les exercices.

## 1. Pourquoi Vite ?

React décrit l'interface ; pour travailler confortablement, il faut aussi un outil capable de servir les fichiers, traiter le JSX et produire des fichiers optimisés pour la diffusion. **Vite** répond à ce besoin. Il propose un serveur de développement et une commande de build.

Dans cette formation, on choisit le modèle **React + JavaScript** pour que l'apprentissage de TypeScript au chapitre 13 reste progressif.

## 2. Vérifier l'environnement

Dans le terminal :

```bash
node --version
npm --version
```

La documentation de Vite indique actuellement la compatibilité Node.js **20.19+ ou 22.12+**. Une version LTS récente évite les installations obsolètes. Si Vite exige une version plus récente que celle installée, suis son message.

## 3. Créer le projet

```bash
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
npm run dev
```

Ouvre l'URL fournie par le terminal (souvent `http://localhost:5173/`). Ne crée pas un second projet dans le dossier `react-lab` existant.

La commande `npm create vite` génère le squelette ; `npm install` installe ses dépendances ; `npm run dev` démarre le serveur local. Pour arrêter le serveur, utilise `Ctrl+C`.

## 4. Lire le projet généré

Le modèle Vite peut évoluer, mais tu retrouveras généralement :

```text
react-lab/
├── index.html
├── package.json
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── index.css
```

- `package.json` déclare les dépendances et les scripts `dev`, `build` et `preview`.
- `index.html` contient le point d'ancrage, souvent `<div id="root"></div>`.
- `src/main.jsx` utilise `createRoot` pour afficher React dans cet élément.
- `src/App.jsx` définit le composant principal.
- `src/App.css` et `src/index.css` contiennent des styles.
- `public/` sert aux ressources copiées telles quelles.

**Point important :** le navigateur ne lit pas directement le JSX comme un fichier HTML ordinaire ; Vite le transforme dans le workflow du projet.

## 5. Modifier un composant

Dans `src/App.jsx`, essaie :

```jsx
export default function App() {
  const prenom = 'Alex';
  return (
    <main>
      <h1>Bonjour {prenom} !</h1>
      <p>Bienvenue sur ReactLab.</p>
    </main>
  );
}
```

Le nom `App` commence par une majuscule ; `{prenom}` insère une expression JavaScript dans le JSX. Le chapitre 04 explique les règles détaillées des attributs, balises et fragments.

Enregistre le fichier : Vite met généralement l'affichage à jour immédiatement grâce au mécanisme de rafraîchissement de développement.

## 6. Construire une interface simple

Pour préparer le mini-portfolio final, on peut créer un composant `Skill` :

```jsx
function Skill({ nom }) {
  return <li>{nom}</li>;
}
```

Puis l'appeler depuis `App` :

```jsx
const skills = ['JavaScript', 'React', 'CSS'];

<ul>
  {skills.map((skill) => <Skill key={skill} nom={skill} />)}
</ul>
```

La propriété `key` sert à aider React à identifier les éléments de la liste. Nous approfondirons les props et les listes au chapitre 05 ; ce premier usage sert uniquement à donner du sens au mini-projet.

## 7. Ajouter du style et des contrôles de qualité

Un simple fichier `App.css` suffit pour commencer :

```css
.card {
  border: 1px solid #d6dfeb;
  border-radius: 12px;
  padding: 1rem;
}
```

Applique-le avec `className="card"` en JSX. Vérifie le contraste, une bonne hiérarchie des titres et la présence de libellés compréhensibles sur les liens. N'utilise pas un `<div>` cliquable à la place d'un vrai bouton.

Pour tester la construction :

```bash
npm run build
npm run preview
```

`build` génère les fichiers de production, généralement sous `dist/`. `preview` sert à les tester localement ; il ne remplace pas un hébergement de production.

## 8. Erreurs classiques

- `npm run dev` lancé **hors du dossier** contenant `package.json`.
- Modification d'un fichier de référence plutôt que du `src/App.jsx` effectivement chargé.
- Utilisation de `class=` au lieu de `className=` dans JSX.
- Import d'un composant depuis un mauvais chemin.
- Oubli de `key` dans une liste.
- Dépendance introuvable après création : vérifier que `npm install` a réussi.

**Démonstration :** [[01 - Fondamentaux/03 - Premier projet Vite/02 - Demonstration]]. Ensuite, réalise les six TP.
