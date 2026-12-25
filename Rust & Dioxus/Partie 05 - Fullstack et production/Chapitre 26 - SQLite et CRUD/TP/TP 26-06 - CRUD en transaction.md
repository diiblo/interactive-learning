# TP 26-06 — CRUD en transaction

**Niveau :** Avancé · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!warning] À résoudre sans consulter le corrigé
> Réserve la lecture de [[Corrige 26-06 - CRUD en transaction]] à l'étape d'analyse après ton essai.

## Situation
Tu développes un carnet de notes en Rust/Dioxus et dois répondre à un besoin précis.

## Mission
Créer une nouvelle note puis mettre à jour son contenu dans une transaction.

## Étapes attendues
1. Écrire les entrées, la sortie et les cas d'échec attendus.
2. Dessiner le flux ou les données si nécessaire, en distinguant client et serveur.
3. Implémenter progressivement dans un petit module ou projet.
4. Tester avec `cargo test`, `cargo check` et, si nécessaire, `dx serve` ; documenter les erreurs.
5. Comparer ton raisonnement à la solution de référence.

## Critères d'acceptation
- Écritures atomiques ; rollback automatique en cas d’erreur.
- Aucune erreur n'est dissimulée par un `unwrap()` sur une valeur non garantie.
- Ton résultat est reproductible et tu sais expliquer son fonctionnement.

## Questions de vérification
- Que se passe-t-il avec une entrée vide ou un identifiant inexistant ?
- Quelle étape doit impérativement rester côté serveur ?
- Comment prouver que la modification respecte les droits ?

**Retour :** [[26 - Index des TP]].
