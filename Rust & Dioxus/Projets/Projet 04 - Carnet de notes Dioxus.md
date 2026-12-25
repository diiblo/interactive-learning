# Projet 04 — Carnet de notes Dioxus

> [!abstract] Projet de synthèse — Chapitres 19 à 24
> Construire une interface de notes consultables, recherchables et modifiables en mémoire. Le stockage persistant et l’authentification seront traités dans la partie Fullstack (chapitres 25–27).

## Contexte
Une personne prépare ses cours Rust et souhaite centraliser ses notes dans une application web Dioxus 0.7.

## Travail attendu
1. Accueil : tableau de bord avec nombre de notes.
2. Liste : afficher les notes avec un titre et un aperçu.
3. Recherche : filtrer les titres sans recharger la page.
4. Ajout : formulaire titre et contenu ; refuser un titre vide.
5. Détail : page `/notes/:id` avec message si l’ID n’existe pas.
6. Édition et suppression en mémoire (aucune persistance demandée dans ce projet).
7. Bonus : chargement d’exemples JSON depuis une API de démonstration, en gérant l’attente et l’erreur.

## Contraintes techniques
- Dioxus 0.7, composants RSX et Router typé.
- `Signal<Vec<Note>>` pour l’état des notes ; logique métier en fonctions testables.
- Routes et `Link` ; validation avant mise à jour ; pas d’`unwrap()` sur les entrées utilisateur.
- Ne pas mettre de clé API ni de secret dans le client web.

## Tests d’acceptation
- [ ] Le lien vers une note ouvre son détail.
- [ ] Une URL `/notes/9999` affiche « Note introuvable ».
- [ ] Une saisie vide n’ajoute rien.
- [ ] Après ajout, le compteur et la liste changent immédiatement.
- [ ] Une recherche insensible à la casse filtre les notes.
- [ ] La suppression est visible dans la liste et le compteur.
- [ ] La navigation arrière/avant fonctionne.

## Livrables
- Code source Cargo/Dioxus ; README de démarrage.
- Captures de l’accueil, de la liste et du formulaire.
- Liste des tests réalisés avec leurs résultats.

## Barème (/100)
- Navigation et URLs : 20 ; composants : 15 ; état et CRUD : 30 ; validation : 15 ; qualité/tests : 15 ; présentation : 5.

> [!warning] Autonomie
> Développe ta version avant de consulter [[Projet 04 - Pistes et solution de reference]].
