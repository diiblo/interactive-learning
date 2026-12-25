# Corrigé 22.02 — Contrôler la taille et le type

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
export function validateTextFile(file:Pick<File,'name'|'size'>){
 if(!/\.txt$/i.test(file.name))return 'Extension refusée';
 if(file.size===0)return 'Fichier vide';
 if(file.size>65536)return '64 Ko maximum';
 return null;
}
// if(error){setError(error);return;}
```

## Explication

Le contrôle de taille client évite une mauvaise expérience, mais le serveur doit refaire le contrôle.

## Vérification

Vérifie `NOTE.TXT` accepté, `a.exe` refusé, taille 65 537 rejetée.

## Erreur fréquente

L’attribut HTML `accept` n’est pas une barrière de sécurité.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 02 - Contrôler la taille et le type|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
