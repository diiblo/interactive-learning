# Corrigé 22.01 — Lire un fichier texte local

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
function TextPicker(){
 const [text,setText]=useState('');
 async function select(e:React.ChangeEvent<HTMLInputElement>){
  const f=e.currentTarget.files?.[0];if(!f)return;
  try{setText((await f.text()).slice(0,80));}catch{setText('Lecture impossible');}
  e.currentTarget.value='';
 }
 return <><label htmlFor="txt">Texte local</label><input id="txt" type="file" accept=".txt" onChange={select}/><output role="status">{text}</output></>;
}
```

## Explication

`File.text()` est asynchrone ; `?.[0]` évite un accès invalide si l’utilisateur annule.

## Vérification

Un fichier `Bonjour` affiche `Bonjour` ; annuler ne provoque pas d’exception.

## Erreur fréquente

Ne tente pas de lire `files[0]` sans vérifier sa présence.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 01 - Lire un fichier texte local|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
