---
title: "Atelier 10-02 - Lire les sept lignes"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-02 - Lire les sept lignes

**Durée indicative :** 20 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Reconstituer la source de Lookup en conservant les résultats du chapitre 09.

## Manipulations à réaliser

Vérifie 3 lignes dans `TauxValidesWeb` et 4 dans `TauxValidesAutres`. Crée l’OLE DB Source avec la requête `UNION ALL` fournie dans le chapitre 10. Observe les identifiants.

## Preuve à déposer dans tes notes

7 lignes `1,2,3,4,5,8,9` et aucune répétition.

<details>
<summary>Indice (après un premier essai)</summary>

Les deux sources sont disjointes ; `UNION ALL` empile sans dédupliquer.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-02 - Lire les sept lignes]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
