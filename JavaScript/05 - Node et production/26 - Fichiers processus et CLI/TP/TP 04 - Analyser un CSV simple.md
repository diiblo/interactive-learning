# TP 26-04 — Analyser un CSV simple

**Niveau :** Consolidation · **Durée indicative :** 35–45 min

## Mission

Créer `csvSummary(text)` qui lit un mini-CSV `produit,prix,quantite` et calcule la valeur du stock.

## Résultat attendu

Renvoyer `{lines,total}` ; ignorer les lignes vides ; rejeter un prix négatif, une quantité négative ou un nombre non valide.

## Fichier de départ

`Code/CH26-TP04-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP04-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Renvoyer `{lines,total}` ; ignorer les lignes vides ; rejeter un prix négatif, une quantité négative ou un nombre non valide.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Sépare par lignes, puis par virgule ; ce format pédagogique ne gère pas les guillemets CSV complexes.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 04 - Analyser un CSV simple|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
