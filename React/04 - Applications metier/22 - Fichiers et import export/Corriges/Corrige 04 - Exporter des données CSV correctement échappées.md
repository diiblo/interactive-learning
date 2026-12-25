# Corrigé 22.04 — Exporter des données CSV correctement échappées

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
export function csvCell(value:string){
 const protectedValue=/^[=+\-@\t\r]/.test(value)?`'${value}`:value;
 return `"${protectedValue.replaceAll('"','""')}"`;
}
export function exportRows(rows:{title:string;status:string}[]){
 return ['title,status',...rows.map(row=>
   `${csvCell(row.title)},${csvCell(row.status)}`)].join('\r\n');
}
```

## Explication

Le doublement des guillemets conserve les cellules contenant des caractères réservés ; l’apostrophe réduit les risques d’injection de formule.

## Vérification

Avec `=2+2` et `dit "ok"`, les deux lignes restent des cellules texte protégées.

## Erreur fréquente

Un `map(row=>row.title).join(",")` ne constitue pas un export CSV fiable.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 04 - Exporter des données CSV correctement échappées|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
