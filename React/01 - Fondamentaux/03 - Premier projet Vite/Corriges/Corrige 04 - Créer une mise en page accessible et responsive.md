# Corrigé du TP 04 — Créer une mise en page accessible et responsive

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/03 - Premier projet Vite/TP/TP 04 - Créer une mise en page accessible et responsive|retour à l’énoncé]].

## Solution de référence

**`src/Profil.jsx`** : remplace `<article>` par `<article className="card">`.

**`src/App.jsx`** : importe `./App.css`, puis utilise `<main className="conteneur">`.

**`src/App.css`**

```css
.conteneur {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem 1rem;
}
.card {
  background: #fff;
  color: #172033;
  border: 1px solid #ccd6e5;
  border-radius: 12px;
  padding: 1rem;
  margin: 1rem 0;
}
```

**`src/index.css`**

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #f6f8fc; }
```

## Pourquoi cette solution ?

Une largeur maximale et des marges flexibles offrent une lecture confortable sans dimension fixe sur mobile.

## Test et variante

Ouvre les outils du navigateur et simule une largeur de 360 px : aucun texte ne doit dépasser.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
