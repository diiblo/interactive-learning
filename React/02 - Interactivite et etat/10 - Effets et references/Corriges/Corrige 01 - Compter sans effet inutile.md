# Corrigé TP 01 — Compter sans effet inutile

**Chapitre 10** · [[02 - Interactivite et etat/10 - Effets et references/TP/TP 01 - Compter sans effet inutile|Retour à l’énoncé]]

## Une solution possible

```jsx
export default function ResumeTaches({ taches }) {
  const total = taches.length;
  const terminees = taches.filter(t => t.terminee).length;
  const restantes = total - terminees;
  return <section aria-label="Résumé des tâches">
    <p>{total} au total</p>
    <p>{terminees} terminées</p>
    <p>{restantes} restantes</p>
  </section>;
}
```

## Pourquoi cela fonctionne

On déduit les compteurs de `taches`. Un effet qui mettrait trois autres états à jour apporterait des rendus inutiles.

## Vérification concrète

total=3 et deux tâches terminées ⇒ `3 au total`, `2 terminées`, `1 restante`.

## À retenir

Cette solution est une référence pédagogique, pas une unique manière de résoudre le problème. Compare en particulier la séparation des responsabilités, la validation des entrées et l’absence de mutation.
