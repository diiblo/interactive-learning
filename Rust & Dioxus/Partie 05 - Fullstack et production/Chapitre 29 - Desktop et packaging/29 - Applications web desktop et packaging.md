# Chapitre 29 — Applications web, desktop et packaging

> [!abstract] Objectif
> Configurer et distribuer la même logique Rust/Dioxus sur le web et le bureau, en identifiant ce qui dépend de la plateforme.

**Prérequis :** [[28 - Tests, debogage et performance]]. **Outils :** Rust stable, Cargo, Dioxus 0.7 ; environnement adapté au TP.

## Compétences attendues
- Comprendre les choix techniques et leurs limites.
- Pratiquer les notions sur de petits exemples reproductibles.
- Réussir six TP puis expliquer les corrigés.
- Valider connaissances et raisonnement par les évaluations.

## 1. Choisir une cible

Dioxus permet de cibler plusieurs plateformes à partir d’une base de composants. **Web** : navigateur, WebAssembly selon le montage ; **desktop** : WebView du système et exécutable natif. Les API de fichiers et d’accès réseau ne se comportent pas identiquement : identifier les fonctions réservées au serveur et au bureau. Une application fullstack n’est pas un simple site statique.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 2. Outils et projets

Depuis un projet Dioxus 0.7 construit avec `dx new`, vérifier `dx doctor`, `dx serve --web`, `dx serve --desktop`. La présence des features `web`/`desktop` dépend du modèle Cargo généré : ne pas copier un `Cargo.toml` d’une ancienne version.

```bash
# À exécuter dans le répertoire du projet
dx doctor
dx serve --web
# Dans une autre session, après arrêt du premier processus :
dx serve --desktop
```

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 3. Fichiers et chemins

Ne pas écrire directement dans le répertoire des binaires empaquetés. Définir un dossier de données utilisateur et de configuration adapté au système ; exclure les secrets des assets et ne pas embarquer la base de données de production. Les données d’une version desktop locale demandent une stratégie de migration et de sauvegarde.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 4. Assets et styles

Images, polices et CSS doivent être inclus par les outils Dioxus ; tester leurs chemins une fois empaquetés. Le style du WebView peut différer des navigateurs : vérifier les tailles, le contraste, le focus clavier, les polices installées et les composants critiques. Préférer les ressources déclarées au système de build au lieu de chemins absolus.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 5. Compilation et livraison

Utiliser `dx bundle --release` comme point de départ, puis choisir le type de package compatible avec l’OS. La documentation 0.7 rappelle que le packaging desktop est natif à la plateforme de construction : construire les artefacts Windows sur Windows, macOS sur macOS, Linux sur Linux (ou prévoir un environnement de CI compatible). La signature et la notarisation peuvent être nécessaires à la distribution.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## 6. Recette multiplateforme

Construire une matrice par OS : ouverture, affichage, navigation, appels réseau, authentification, écriture locale, désinstallation. Une capture d’écran de l’UI ne prouve pas que le package fonctionne. Tester sur une machine cible ou un environnement représentatif, puis produire un changelog et une somme SHA-256 de l’artefact.

> [!question] À expliquer
> Quel défaut cette technique permet-elle d'éviter dans StudyFlow ? Comment le prouverais-tu ?

## Mise en pratique

Commence par [[29 - Index des TP]], puis [[QCM Chapitre 29]] et [[Correspondances Chapitre 29]]. Ne lis les corrigés qu'après ton essai.

## À retenir
- Distinguer code d'exemple, pseudo-code et commande réellement exécutable.
- Décrire le contexte et le résultat d'un test, pas seulement « ça marche ».
- Refaire seul au moins un TP sans consulter le corrigé.

## Références techniques (documentation 0.7)
- https://dioxuslabs.com/learn/0.7/guides/testing/
- https://dioxuslabs.com/learn/0.7/guides/deploy/
- https://dioxuslabs.com/learn/0.7/tutorial/bundle/
- https://doc.rust-lang.org/book/

**Suite :** [[29 - Index des TP]]
