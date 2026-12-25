# Corrigé 05 — Diagnostiquer cinq erreurs JSX

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 05 - Diagnostiquer cinq erreurs JSX|TP 05]]**

## Solution de référence

```jsx
function Profil() { return <p>Profil de Alex</p>; }

export default function App() {
  return (
    <>
      <h1>Mon site</h1>
      <div className="box">
        <img src="/logo.svg" alt="" />
        <Profil />
      </div>
    </>
  );
}
```

## Pourquoi cela fonctionne

Les cinq corrections sont : `return (` sur la même ligne ; fragment racine ; `/>` sur l’image ; `className` ; composant `<Profil />` avec une majuscule. Une erreur d’import/export s’ajouterait si Profil était dans un autre fichier.

## Comment vérifier

- [ ] Le build ne signale pas d’erreur JSX.
- [ ] Un composant `Profil` est rendu avec une majuscule.
- [ ] Cinq causes d’erreurs sont expliquées.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
