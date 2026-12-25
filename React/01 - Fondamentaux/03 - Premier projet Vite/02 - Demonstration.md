# Démonstration — Première interface ReactLab

## Étape 1 — Créer et démarrer

```bash
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
npm run dev
```

## Étape 2 — Remplacer `src/App.jsx`

```jsx
import './App.css';

export default function App() {
  const nom = 'Alex';
  return (
    <main className="page">
      <h1>Bonjour, je suis {nom}</h1>
      <p>Je découvre React en pratiquant.</p>
      <a href="https://react.dev/learn">Lire la documentation React</a>
    </main>
  );
}
```

## Étape 3 — Modifier `src/App.css`

```css
.page { max-width: 760px; margin: 4rem auto; padding: 1rem; }
.page h1 { font-size: 2.5rem; }
.page a { color: #184ca0; }
```

Pour éviter des styles parasites, tu peux également vider les règles générées dans `src/index.css` et y mettre `body { margin: 0; font-family: system-ui, sans-serif; }`.

## Étape 4 — Vérifier

- L'écran affiche bien « Bonjour, je suis Alex ».
- Le lien mène vers la documentation React.
- Une modification du nom dans `App.jsx` apparaît après enregistrement.
- `npm run build` réussit après avoir arrêté le serveur ou depuis un second terminal.

La version finale du lot est disponible sous `Ressources/Code/ReactLab-Lot01/` : utilise-la **après** les TP si tu veux comparer ton résultat.
