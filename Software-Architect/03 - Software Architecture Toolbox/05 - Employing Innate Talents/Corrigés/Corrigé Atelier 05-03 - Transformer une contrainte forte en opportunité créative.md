# Corrigé Atelier 05-03 — Transformer une contrainte forte en opportunité créative

- Utiliser une **migration incrémentale (*Strangler Fig*)** : placer une façade devant le legacy, extraire en priorité le module le plus douloureux ou à plus forte valeur, basculer le trafic progressivement avec garde-fous et rollback rapide.

**Pourquoi cette solution :** La créativité architecturale brille sous contrainte : livrer tôt avec risque maîtrisé bat toujours le Big Bang.
