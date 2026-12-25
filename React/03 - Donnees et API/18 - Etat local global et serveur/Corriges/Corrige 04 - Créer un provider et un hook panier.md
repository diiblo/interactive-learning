# Corrigé 18.04 — Créer un provider et un hook panier

## Solution commentée

> Cet exemple est une **solution pédagogique**. Certains fragments sont destinés à être intégrés dans un composant existant ; les imports et états communs sont réutilisés du cours. Pour une application autonome complète, voir le dossier `Projets/02 - ShopFlow/Code`.

```tsx
type Ctx = { quantites: Record<number, number>; ajouter: (id: number) => void };
const PanierContext = createContext<Ctx | null>(null);
function PanierProvider({ children }: { children: React.ReactNode }) {
  const [quantites, dispatch] = useReducer(reducer, {});
  return <PanierContext.Provider value={{ quantites, ajouter: id => dispatch({ type: 'ajouter', id }) }}>
    {children}
  </PanierContext.Provider>;
}
function usePanier(): Ctx {
  const ctx = useContext(PanierContext);
  if (!ctx) throw new Error('usePanier nécessite PanierProvider');
  return ctx;
}
// Dans main.tsx : <PanierProvider><App /></PanierProvider>
```

## Explication

Les deux composants voient le même panier et l’accès hors Provider échoue explicitement. Ce résultat fonctionne parce que chaque responsabilité reste distincte et que la condition attendue est vérifiable.

**Piège à éviter :** Le Context n’a pas vocation à dupliquer `query.data`.

## Retester soi-même

1. Reproduis le cas nominal indiqué dans l'énoncé.
2. Modifie une donnée pour provoquer un échec ou un état vide.
3. Refais l'exercice sans regarder ce corrigé ; compare le comportement final.

[[03 - Donnees et API/18 - Etat local global et serveur/TP/TP 04 - Créer un provider et un hook panier|Retour au TP]] · [[03 - Donnees et API/18 - Etat local global et serveur/00 - Parcours|Parcours du chapitre]]
