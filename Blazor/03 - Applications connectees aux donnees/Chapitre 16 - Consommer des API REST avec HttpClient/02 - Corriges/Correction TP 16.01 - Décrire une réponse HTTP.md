---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 1
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.01 — Décrire une réponse HTTP

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

Dans le terminal :
```powershell
curl.exe -i http://localhost:5168/api/ressources
curl.exe -i http://localhost:5168/api/ressources/999
```
**Résultat attendu :** première requête `200 OK` avec une liste JSON ; seconde requête `404 Not Found`. L’API doit être démarrée.

## Justification

HTTP transporte la réponse ; le JSON décrit les ressources. Un 404 signifie « ressource absente », pas « tableau vide ».

## À vérifier toi-même

- La distinction entre HTTP et JSON est écrite.
- Le code 200 et le code 404 ont une signification distincte.

**Test négatif :** Si l’API est arrêtée, une erreur réseau précède tout code HTTP.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.01 - Décrire une réponse HTTP|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
