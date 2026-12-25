# Corrigé 22.03 — Importer un petit CSV sans mutation partielle

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
type Status='active'|'done';
export function parseCsv(text:string){
 const [head,...lines]=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
 if(head!=='title,status')throw Error('En-tête invalide');
 return lines.filter(Boolean).map((line,i)=>{
  const columns=line.split(',');
  if(columns.length!==2)throw Error(`Ligne ${i+2}`);
  const [title,status]=columns.map(x=>x.trim());
  if(!title||!['active','done'].includes(status))throw Error(`Ligne ${i+2}`);
  return {title,status:status as Status};
 });
}
// const parsed=parseCsv(text);setProjects(parsed);
```

## Explication

Le parsing est une transaction logique : aucun `setState` tant que le tableau n’est pas intégralement valide.

## Vérification

`title,status
A,active
B,done` donne deux objets ; `C,unknown` provoque une erreur.

## Erreur fréquente

Un vrai CSV accepte aussi les champs quotés : utiliser alors un parseur complet.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 03 - Importer un petit CSV sans mutation partielle|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
