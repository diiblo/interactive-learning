# Corrigé TP 04 — Afficher une route dynamique par identifiant

**Chapitre 12** · [[02 - Interactivite et etat/12 - Navigation React Router/TP/TP 04 - Afficher une route dynamique par identifiant|Retour à l’énoncé]]

## Une solution possible

```jsx
import { Link, useParams } from 'react-router';
const donnees = [{ id: 't1', titre: 'Apprendre useEffect' }, { id: 't2', titre: 'Créer une route' }];
export default function DetailTache() {
  const { id } = useParams();
  const tache = donnees.find(t => t.id === id);
  return <main>
    {tache ? <h1>{tache.titre}</h1> : <h1>Tâche introuvable</h1>}
    <Link to="/taches">Revenir aux tâches</Link>
  </main>;
}
// Ajouter à <Routes> : <Route path="taches/:id" element={<DetailTache />} />
```

## Pourquoi cela fonctionne

Les paramètres d’URL sont des chaînes. La route peut exister alors que la donnée n’existe plus : gérer les deux séparément.

## Vérification concrète

`/taches/t1` trouve la tâche ; `/taches/inconnue` affiche un message d’erreur compréhensible.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
