# Corrigé 01 — Convertir une fiche HTML en JSX

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 01 - Convertir une fiche HTML en JSX|TP 01]]**

## Solution de référence

```jsx
export default function App() {
  return (
    <main>
      <h1>ReactLab</h1>
      <p className="intro">Bienvenue sur mon portfolio.</p>
      <label htmlFor="email">Ton adresse e-mail</label>
      <input id="email" type="email" />
      <img src="/logo.svg" alt="" />
    </main>
  );
}
```

## Pourquoi cela fonctionne

JSX ressemble à HTML, mais impose `className`, `htmlFor`, des balises fermées et une unique racine. `alt=""` convient pour un logo purement décoratif ; si le logo transmet le nom du site, fournis un alt descriptif.

## Comment vérifier

- [ ] Le composant compile sans erreur JSX.
- [ ] Le label pointe vers l’input avec un `id` identique.
- [ ] Les balises non textuelles sont fermées et `className` est utilisé.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
