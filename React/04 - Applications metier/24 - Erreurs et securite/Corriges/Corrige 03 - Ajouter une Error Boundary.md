# Corrigé 24.03 — Ajouter une Error Boundary

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
class ErrorBoundary extends React.Component<React.PropsWithChildren,{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed
  ?<section role="alert">Section indisponible <button onClick={()=>this.setState({failed:false})}>Réessayer</button></section>
  :this.props.children;}
}
```

## Explication

Une boundary isole les erreurs de rendu de ses descendants. Les handlers et promesses asynchrones exigent `try/catch` séparément.

## Vérification

Un composant descendant qui lève au rendu affiche la zone de secours sans retirer toute l’application.

## Erreur fréquente

Ne pas croire qu’une boundary capture toutes les erreurs JavaScript.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 03 - Ajouter une Error Boundary|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
