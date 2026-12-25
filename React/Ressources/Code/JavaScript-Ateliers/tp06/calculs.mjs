export function selectionner(liste, minimum) {
  return liste
    .filter((c) => c.niveau >= minimum)
    .toSorted((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}
