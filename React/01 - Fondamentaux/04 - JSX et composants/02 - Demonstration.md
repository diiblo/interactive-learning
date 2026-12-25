# Démonstration — Découper une interface en JSX

**Point de départ :** ReactLab V1 du chapitre 03. Crée une branche ou une copie de ton dossier de travail.

1. Crée `src/components/SiteHeader.jsx`.

```jsx
export default function SiteHeader() {
  return <header className="site-header"><strong>ReactLab</strong></header>;
}
```

2. Crée `src/components/SiteFooter.jsx`.

```jsx
export default function SiteFooter() {
  return <footer className="site-footer">Construit avec React et Vite</footer>;
}
```

3. Remplace les éléments correspondants de `App.jsx` par `<SiteHeader />` et `<SiteFooter />`. Conserve le `<main>` et le profil.
4. Change le texte du pied de page **uniquement** dans `SiteFooter.jsx` : il doit se mettre à jour dans le navigateur.
5. Dans chaque composant, repère `return`, la racine, les fermetures et les imports.

**Vérifications :** aucune erreur de syntaxe ; l'interface reste identique ; les composants sont importés depuis le bon chemin. Tu viens de modifier la **structure** sans changer le comportement.
