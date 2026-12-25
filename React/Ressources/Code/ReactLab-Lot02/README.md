# ReactLab V2 — Code de référence du lot 02

Ce laboratoire accompagne les chapitres 04, 05 et 06 : **JSX, props, listes, conditions, composition, CSS Modules et responsive**. Il constitue une version autonome, prête à installer dans un dossier de projet.

## Prérequis

- Node.js 22.12+ ou une version compatible avec Vite 7 (22.12+ est une indication générale ; la documentation Vite 7 précise 20.19+ ou 22.12+).
- npm installé ; connexion Internet pour installer les packages la première fois.

## Démarrer

Depuis ce dossier :

```bash
npm install
npm run dev
```

Ouvre l'URL locale indiquée par Vite. Pour la version de production :

```bash
npm run build
npm run preview
```

La commande `npm run build` génère `dist/` (non inclus dans l'archive).

## À vérifier

1. Trois liens de navigation aboutissent aux bonnes sections.
2. Quatre compétences apparaissent depuis le tableau de données.
3. Sur trois projets, seuls deux sont publiés. Passe `projets={[]}` à `ProjectGallery` pour tester l'état vide.
4. En largeur mobile, les cartes occupent une colonne ; au-dessus de 768 px, deux colonnes.
5. Tab montre un focus visible ; le lien `mailto:` est correct.
6. Aucun Hook, stockage, serveur d'API ou routage n'est requis dans ce lot.

## Architecture

`App.jsx` assemble les sections. `src/data/portfolio.js` contient les données. `ProjectGallery.jsx` sélectionne les projets publiés. `ProjectCard.jsx` est purement présentatif. `ProjectCard.module.css` isole ses styles ; `App.css` et `index.css` gèrent la mise en page et le thème.

## Étape suivante

Le chapitre 07 introduira `useState` et les événements : une future version pourra filtrer la galerie **après un clic**. Le filtre du lot 02 est volontairement statique.

**Note :** le code est fourni pour l'apprentissage ; l'installation et la compilation doivent être effectuées dans ton environnement.
