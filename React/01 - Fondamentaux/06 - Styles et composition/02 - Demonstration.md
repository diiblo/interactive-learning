# Démonstration — Construire une section réutilisable et une grille

1. Dans `components/Section.jsx`, écris un composant qui reçoit `titre` et `children` :

```jsx
export default function Section({ titre, children }) {
  return (
    <section className="section">
      <h2>{titre}</h2>
      <div className="section__body">{children}</div>
    </section>
  );
}
```

2. Utilise-le deux fois dans `App.jsx`, une fois avec un `<p>`, une fois avec plusieurs cartes issues d'un tableau.
3. Ajoute dans `App.css` :

```css
.section { margin-block: 2rem; }
.section__body { display: grid; gap: 1rem; }
@media (min-width: 48rem) { .section__body { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```

4. Teste la largeur d'un téléphone puis du bureau. Si le contenu déborde, recherche d'abord une largeur fixe excessive.
5. Navigue au clavier et contrôle le contraste des liens.

**Résultat :** les sections partagent leur structure, mais acceptent des contenus différents. Aucune gestion d'état n'est nécessaire.
