# Sommaire — Programmation orientée objet en C#

Cette **partie 3** prolonge les fondamentaux (chapitres 01 à 09) et les collections (chapitres 10 à 14). Les premières parties sont disponibles dans cette formation ; aucun prérequis avancé des applications professionnelles n’est nécessaire ici.

**Ordre conseillé :** cours → ateliers et corrections → jalon Helpdesk ; projet de consolidation facultatif si tu souhaites approfondir. Ne saute pas les chapitres 15 et 16 : tous les suivants en dépendent.

## Chapitres et déblocages

### 15 — [[Chapitre 15 - Créer des classes et manipuler des objets]]

Regrouper dans une classe les informations et les actions d’un ticket, puis créer plusieurs instances indépendantes.

- **Consolidation facultative :** [[Projet 08 - Modéliser un parc informatique]].

- **Fil rouge obligatoire :** [[Étape 11 - Créer les premiers objets Ticket]].

### 16 — [[Chapitre 16 - Encapsuler les données avec propriétés et constructeurs]]

Faire respecter des invariants de métier et empêcher les modifications incohérentes.

- **Consolidation facultative :** [[Projet 09 - Protéger un portefeuille de crédits]].

- **Fil rouge obligatoire :** [[Étape 12 - Protéger les données des tickets]].

### 17 — [[Chapitre 17 - Comprendre l’héritage et le polymorphisme]]

Distinguer héritage, spécialisation et polymorphisme avec un cas d’usage justifié.

- **Fil rouge obligatoire :** [[Étape 13 - Spécialiser les interventions]].

### 18 — [[Chapitre 18 - Définir des contrats avec interfaces et classes abstraites]]

Décrire des capacités partagées avec des interfaces et choisir l’abstraction adaptée.

- **Consolidation facultative :** [[Projet 10 - Concevoir un système de notifications]].

- **Fil rouge obligatoire :** [[Étape 14 - Séparer les règles et la notification]].

### 19 — [[Chapitre 19 - Choisir entre génériques, records et structures]]

Créer des composants réutilisables et choisir entre identité et égalité par valeur.

### 20 — [[Chapitre 20 - Gérer les exceptions et fiabiliser les traitements]]

Différencier une saisie invalide d’une défaillance et garantir la cohérence après une erreur.

### 21 — [[Chapitre 21 - Organiser une bibliothèque et tester le code métier]]

Séparer les responsabilités en projets et écrire des vérifications automatiques lisibles.

- **Consolidation facultative :** [[Projet 11 - Construire une bibliothèque de facturation]].

- **Fil rouge obligatoire :** [[Étape 15 - Tester le coeur métier du Helpdesk]].

## Vue des dépendances

| Cours | Tu apprends à… | Avant de commencer |

|---|---|---|

| 15 | créer un objet et l’utiliser | chapitres 01–14 |

| 16 | protéger son état | 15 |

| 17 | spécialiser un objet et exploiter `virtual` / `override` | 16 |

| 18 | abstraire des capacités et partager des bases abstraites | 17 |

| 19 | réutiliser des types avec `<T>`, `record`, `struct` | 15–18 |

| 20 | traiter les erreurs sans corrompre les données | 16, 19 |

| 21 | séparer bibliothèque/console/tests | 15–20 |

## Ressources de travail

- [[00 - Guide des laboratoires - Programmation orientée objet|Sept démonstrations et projet multi-fichiers]].

- [[00 - Guide du fil rouge Helpdesk - Programmation orientée objet|Fil rouge : étapes 11 à 15]].

- [[Carte des notions et prérequis|Carte précise des notions]].

- [[Mémento de la programmation orientée objet|Mémento]].

- [[Méthode de travail et références|Méthode, liens Microsoft et limites]].



[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]]
