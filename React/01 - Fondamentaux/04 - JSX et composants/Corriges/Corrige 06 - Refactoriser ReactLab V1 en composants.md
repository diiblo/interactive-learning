# Corrigé 06 — Refactoriser ReactLab V1 en composants

**Chapitre 04 · Correspond au [[01 - Fondamentaux/04 - JSX et composants/TP/TP 06 - Refactoriser ReactLab V1 en composants|TP 06]]**

## Solution de référence

```jsx
// src/components/Introduction.jsx
export default function Introduction() {
  return <section><h1>Mon portfolio</h1><p>Je construis ReactLab pas à pas.</p></section>;
}

// src/App.jsx (les deux autres composants sont ceux du TP 03)
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import Introduction from './components/Introduction.jsx';
import ProfileCard from './ProfileCard.jsx';

const profil = { prenom: 'Alex', metier: 'Développeur frontend', bio: 'Je crée des interfaces accessibles.', email: 'alex@example.com' };
const competences = [{ id: 1, nom: 'HTML' }, { id: 2, nom: 'CSS' }, { id: 3, nom: 'JavaScript' }];

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Introduction />
        <ProfileCard profil={profil} />
        <section aria-labelledby="competences"><h2 id="competences">Compétences</h2>
          <ul>{competences.map((c) => <li key={c.id}>{c.nom}</li>)}</ul>
        </section>
        <a href={`mailto:${profil.email}`}>Contacter Alex</a>
      </main>
      <SiteFooter />
    </>
  );
}
```

## Pourquoi cela fonctionne

`App` orchestre ; les composants ne connaissent pas le contenu des autres. Les données restent dans App à ce stade, car le transfert de props est l’objet du chapitre suivant. Les fichiers d’en-tête et de pied de page sont identiques à ceux du TP 03.

## Comment vérifier

- [ ] Les trois fichiers de composants sont présents et correctement importés.
- [ ] Profil et compétences restent visibles.
- [ ] Le résultat conserve le contact `mailto:` et ne produit aucun warning JSX.
- [ ] `npm run build` réussit localement.

## Pour progresser

Refais le TP en changeant un nom, une valeur ou l'ordre des données. Si l'exercice inclut plusieurs fichiers, crée-les aux chemins indiqués. Compare le comportement, pas seulement le style du code.

**Retour :** [[01 - Fondamentaux/04 - JSX et composants/00 - Parcours|parcours du chapitre]] · **Progression :** [[01 - Tableau de bord|cocher le TP]]
