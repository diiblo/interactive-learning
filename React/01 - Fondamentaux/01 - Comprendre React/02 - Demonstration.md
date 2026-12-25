# Démonstration — Décomposer ReactLab

**Situation :** on veut une page simple présentant une personne, trois compétences et un contact.

## Étape 1 — Dessiner l'interface

```text
+------------------------------------+
| ReactLab                            |
+------------------------------------+
| Alex — Développeur frontend        |
| Je construis des interfaces web.    |
+------------------------------------+
| Compétences                        |
| JavaScript | CSS | React           |
+------------------------------------+
| Contact : alex@example.com         |
+------------------------------------+
```

## Étape 2 — Découper en composants

- `App` : compose la page.
- `Header` : affiche le titre.
- `Profile` : présente la personne.
- `Skills` : présente la collection.
- `Footer` : affiche le contact.

## Étape 3 — Définir les données

```js
const profil = { prenom: 'Alex', metier: 'Développeur frontend' };
const competences = ['JavaScript', 'CSS', 'React'];
```

`Profile` a besoin du profil ; `Skills` a besoin de la liste. Si la liste change plus tard, on veut modifier une source unique.

## Étape 4 — Préparer le futur programme

```jsx
function Header() { return <header><h1>ReactLab</h1></header>; }
function Profile() { return <section><h2>Alex</h2><p>Développeur frontend</p></section>; }
function App() { return <><Header /><Profile /></>; }
```

Ce code est une **lecture d'exemple**, pas encore un fichier à exécuter avec Node.js. Au chapitre 03, tu lanceras les composants dans Vite.

**Vérification :** peux-tu dire pourquoi `App` est le parent de `Header` et `Profile` ? Et à quel endroit une liste de compétences devrait-elle être stockée ?
