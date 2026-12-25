---
title: "Atelier 09-01 - Séparer les rejets métier"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-01 - Séparer les rejets métier

**Durée indicative :** 25 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Écarter les lignes détectées comme métier invalides tout en les conservant.

## Travail demandé

Ajoute le Conditional Split en sortie de Derived 2. Place en premier `MotifRejet != "OK"` vers `RejetsMetier`. Branche la sortie sur la table et contrôle les trois motifs.

## Livrable / preuve

Capture de la première condition et SELECT des trois rejets.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Pour un Conditional Split, une condition doit retourner un booléen ; les noms de sorties sont libres.

</details>

## Critères d'acceptation

- [ ] Trois lignes métier rejetées : 6, 7, 12, avec trois motifs différents.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-01 - Séparer les rejets métier]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
