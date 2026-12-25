# Démonstration — importer, exporter et attacher une note

**But :** obtenir un export CSV exploitable puis envoyer un petit document texte au projet courant.

## Étape A — Exporter un tableau local

Dans `src/utils/files.ts`, crée :

```ts
export type CsvProject={title:string;status:'active'|'done'};
export function exportCsv(rows:CsvProject[]){
 const csv=['title,status',...rows.map(r=>[
   r.title,r.status].map(v=>`"${(/^[=+\-@\t\r]/.test(v)?"'":"")+v.replaceAll('"','""')}"`).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const anchor=document.createElement('a');anchor.href=url;anchor.download='projets.csv';anchor.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
```

Le petit délai laisse au navigateur le temps de traiter le clic. Il ne dispense pas de révoquer une URL d'aperçu quand son composant disparaît.

## Étape B — Importer un CSV limité

Écris `title,status` puis deux lignes `Projet A,active` et `Projet B,done`. Utilise `file.text()`, valide toutes les lignes, affiche un aperçu et ne conserve aucune ligne si l'une échoue.

## Étape C — Envoyer une note dans TeamSpace

1. Lance le serveur et connecte un compte de démonstration.
2. Ouvre un projet auquel ce compte a accès.
3. Choisis `compte-rendu.txt` de moins de 64 Ko ; envoie-le.
4. Vérifie sa présence dans la liste de pièces jointes.
5. Essaie le même appel avec un projet non accessible et constate le **403**.

L'interface de référence se trouve dans `Projets/03 - TeamSpace/Code/src/pages/ProjectsPage.tsx` et les validations serveur dans `Code/mock-api/server.mjs`.

## Contrôle

- [ ] L'export conserve correctement les guillemets et protège une valeur commençant par `=`.
- [ ] L'import rejette un en-tête inconnu et ne garde pas de lignes partielles.
- [ ] Une pièce jointe est refusée si l'utilisateur n'appartient pas au projet.
- [ ] L'API limite la taille **indépendamment** de React.
