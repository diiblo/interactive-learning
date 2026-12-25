# Corrigé du TP 05 — Choisir les props et la source des données

> Essaie le TP avant de lire cette solution : [[01 - Fondamentaux/01 - Comprendre React/TP/TP 05 - Choisir les props et la source des données|retour à l’énoncé]].

## Solution de référence

```text
App (nom = "Mina")
├── Header (prop nom)
└── ProfileCard (prop nom)
```

```jsx
function App() {
  const nom = 'Mina';
  return (
    <>
      <Header nom={nom} />
      <ProfileCard nom={nom} />
    </>
  );
}
```

Les deux composants reçoivent le même nom, fourni par `App`.

## Pourquoi cette solution ?

On évite de laisser `Header` et `ProfileCard` inventer ou modifier chacun leur propre nom. L’état modifiable sera vu au chapitre 07.

## Test et variante

Si le nom devient « Lina » dans `App`, les deux destinataires recevront cette nouvelle valeur.

**À retenir :** une solution peut être différente tout en étant correcte si elle respecte les critères de réussite et que tu peux la justifier.
