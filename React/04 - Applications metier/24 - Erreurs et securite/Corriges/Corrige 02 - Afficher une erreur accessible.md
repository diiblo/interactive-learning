# Corrigé 24.02 — Afficher une erreur accessible

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
const [loading,setLoading]=useState(false),[error,setError]=useState('');
const [result,setResult]=useState('');
async function load(){setLoading(true);setError('');
 try{const r=await requestJson<{message:string}>('/api/example');setResult(r.message);}
 catch(e){setError(e instanceof Error?e.message:'Erreur inconnue');}
 finally{setLoading(false);}
}
// <button disabled={loading} onClick={()=>void load()}>Charger</button>
// {error&&<p role="alert">{error}</p>} <output>{result}</output>
```

## Explication

Le `finally` garantit le retour à un état normal même lorsque la requête échoue.

## Vérification

Bouton désactivé pendant la requête ; la panne affiche un texte compréhensible.

## Erreur fréquente

Ne pas annoncer « enregistré » avant une réponse 2xx.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 02 - Afficher une erreur accessible|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
