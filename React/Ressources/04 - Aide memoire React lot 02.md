# Aide-mémoire — React lot 02

| Notion | Syntaxe | Point de vigilance |
|---|---|---|
| Composant | `function Carte() { return <article />; }` | Majuscule obligatoire |
| Expression | `{profil.prenom}` | Ne pas afficher un objet brut |
| CSS class | `className="card"` | Pas `class` |
| Label | `<label htmlFor="email">` | Doit correspondre à `id` |
| Prop | `<Carte titre="Portfolio" />` | Lecture seule |
| Nombre | `<Badge niveau={2} />` | `{2}` et non `"2"` |
| Valeur par défaut | `({ titre = 'Sans titre' })` | S'applique à `undefined` |
| Liste | `items.map(i => <li key={i.id}>…</li>)` | Clé stable |
| Condition | `{ok ? 'Oui' : 'Non'}` | Affiche une seule branche |
| Vide | `if (!items.length) return <p>Vide</p>` | Cas explicitement géré |
| Contenu composé | `<Section><p>Texte</p></Section>` | Reçu via `children` |
| CSS module | `import styles from './Carte.module.css'` | Utiliser `styles.card` |

## Débogage express

- **Le JSX ne compile pas ?** Vérifie la racine unique, les balises fermées et les accolades.
- **Rien ne s'affiche ?** Vérifie la majuscule du composant, son export et son import.
- **Warning `key` ?** Ajoute une clé sur le premier élément retourné par chaque `map`.
- **Affichage `0` inattendu ?** Remplace `length && ...` par `length > 0 && ...`.
- **Style absent ?** Vérifie `className`, le chemin CSS et, pour les modules, `styles.nom`.
- **Débordement mobile ?** Recherche une largeur fixe et remplace-la par une grille adaptée.

**Exercices :** [[01 - Tableau de bord|suivi des 36 TP des lots 01–02]].
