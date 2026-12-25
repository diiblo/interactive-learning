# TP 29-03 — Limiter un corps JSON reçu en HTTP

**Compétence :** Les requêtes sont des flux : sans limite, un client peut saturer la mémoire du serveur.

## Mission

Créer `readJson(req,maxBytes=4096)` pour lire un flux Node, refuser un corps trop long ou un JSON mal formé.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/29 - Tests et securite/01 - Cours|cours]].
2. Ouvrir `Code/CH29-TP03-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

JSON valide retourné ; JSON invalide signalé par code 400 ; corps au-delà de maxBytes par code 413.

## Indice (si bloqué)

`for await...of req` ; compter les octets avec Buffer ; annoter l’erreur `status`.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/29 - Tests et securite/Corriges/Corrige 03 - Limiter un corps JSON reçu en HTTP|Ouvrir le corrigé après tentative]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Retour au parcours]]
