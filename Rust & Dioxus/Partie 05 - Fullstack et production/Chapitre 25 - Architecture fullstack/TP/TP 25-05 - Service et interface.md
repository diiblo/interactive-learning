# TP 25-05 — Service et interface

**Niveau :** Avancé · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!warning] À résoudre sans consulter le corrigé
> Réserve la lecture de [[Corrige 25-05 - Service et interface]] à l'étape d'analyse après ton essai.

## Situation
Tu développes un carnet de notes en Rust/Dioxus et dois répondre à un besoin précis.

## Mission
Appeler `bonjour` depuis une interface à bouton et gérer chargement/succès/erreur.

## Étapes attendues
1. Écrire les entrées, la sortie et les cas d'échec attendus.
2. Dessiner le flux ou les données si nécessaire, en distinguant client et serveur.
3. Implémenter progressivement dans un petit module ou projet.
4. Tester avec `cargo test`, `cargo check` et, si nécessaire, `dx serve` ; documenter les erreurs.
5. Comparer ton raisonnement à la solution de référence.

## Critères d'acceptation
- Le bouton déclenche l’appel ; les erreurs ne provoquent pas de panic.
- Aucune erreur n'est dissimulée par un `unwrap()` sur une valeur non garantie.
- Ton résultat est reproductible et tu sais expliquer son fonctionnement.

## Questions de vérification
- Que se passe-t-il avec une entrée vide ou un identifiant inexistant ?
- Quelle étape doit impérativement rester côté serveur ?
- Comment prouver que la modification respecte les droits ?

**Retour :** [[25 - Index des TP]].
