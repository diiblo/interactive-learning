# TP 18-06 — Supprimer avec 404

**Niveau :** Avancé · **Cours :** [[18 - HTTP, API REST et Axum]]

## Problème
Créer `DELETE /tasks/{id}` : renvoyer 204 si l’élément est présent et 404 sinon, avec un état partagé.

## Préparation
1. Crée un projet autonome avec `cargo new tp_18_06`.
2. Ajoute les dépendances nécessaires : `cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.
3. Démarre le serveur via `cargo run`, puis envoie les requêtes avec `curl` ou `curl.exe`.

## Résultat attendu
DELETE /tasks/1 → 204, puis le même DELETE → 404.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[18 - HTTP, API REST et Axum]].

**Corrigé à consulter après ton essai :** [[Corrige 18-06 - Supprimer avec 404]] · [[18 - Index des TP]].
