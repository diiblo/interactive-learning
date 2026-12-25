---
type: cours
parcours: blazor
chapitre: 1
partie: 1
statut: a-faire
tags: [blazor, cours, fondamentaux]
---
# Chapitre 01 — Comprendre Blazor, ASP.NET Core et son écosystème

> **Objectif pratique.** Savoir expliquer le parcours d'une page web, situer Blazor dans .NET et choisir un mode de rendu adapté, avant d'écrire du code.
>
> **Prérequis :** aucun. **Livrable :** un schéma d'architecture et une liste de critères de réussite pour notre application fil rouge **CarnetDev**.

## 1. Le problème que nous allons résoudre

Imagine une petite application de suivi d'apprentissage : tu arrives sur une page, lis les objectifs de la semaine et ouvres la liste des chapitres. Avec un site classique, le navigateur demande des documents à un serveur. Pour un site interactif, il faut aussi réagir aux actions de l'utilisateur, mettre à jour les informations affichées et éventuellement enregistrer des données.

Blazor permet de produire des interfaces web à partir de **composants Razor**, en utilisant principalement **C#** et le balisage **HTML**. Ce n'est ni une base de données, ni un langage de remplacement pour HTML et CSS, ni un navigateur. Il s'appuie sur **ASP.NET Core**, l'environnement web de .NET.

Le fil rouge du parcours s'appelle **CarnetDev** : d'abord trois pages, ensuite des composants, des interactions, des formulaires, puis des données réelles. Nous ne commencerons pas par une application déjà terminée : nous la ferons évoluer au rythme de tes compétences.

## 2. Ce qui se passe lors de l'ouverture d'une page

Schéma simplifié :

```text
Utilisateur → navigateur → requête HTTPS → application ASP.NET Core
          ← HTML / ressources / réponses ← serveur
```

- **Navigateur** : affiche HTML et CSS, exécute JavaScript quand nécessaire, envoie des requêtes.
- **Serveur web** : reçoit la requête, exécute la logique autorisée et prépare la réponse.
- **HTTP/HTTPS** : protocole de communication. HTTPS chiffre le transport et authentifie normalement le serveur.
- **Application** : contient les pages, composants et règles de traitement.

**Observation à faire :** dans ton navigateur, ouvre les outils de développement (`F12`) et regarde les onglets *Network/Réseau* et *Elements/Éléments* d'un site public. Une requête `document` correspond souvent au chargement initial d'une page. D'autres requêtes chargent CSS, images et scripts. Ne confonds pas le code HTML observé dans l'inspecteur avec le code source C# exécuté sur le serveur : ce dernier n'est pas envoyé tel quel au navigateur.

## 3. Pourquoi C# peut produire une page web

.NET est une plateforme de développement. C# est un langage de programmation de cette plateforme. ASP.NET Core fournit les fonctions nécessaires à une application web : traitement des requêtes, configuration, services et hébergement. Blazor s'intéresse aux **interfaces** de cette application.

Un composant Razor est stocké dans un fichier `.razor` :

```razor
<h2>Bienvenue dans CarnetDev</h2>
<p>Ton espace d'apprentissage Blazor.</p>
```

La partie affichée est du balisage HTML. Plus tard, tu associeras du code C# à ce balisage grâce à Razor et à la directive `@code`.

**À retenir :** une page peut contenir plusieurs composants réutilisables. La page et le composant ne sont pas deux langages : ce sont deux usages de fichiers Razor, une page ajoutant généralement une route via `@page`.

## 4. Rendu et interactivité : deux questions différentes

**Rendu** : où le HTML affiché est-il préparé ? **Interactivité** : où s'exécutent les réponses aux actions de l'utilisateur ?

| Mode | Où s'exécute le rendu / l'interactivité ? | À retenir |
|---|---|---|
| Static SSR | Le serveur génère du HTML ; pas d'interactivité Blazor persistante | Adapté à de nombreuses pages de contenu |
| Interactive Server | Les événements des composants sont traités sur le serveur via une connexion temps réel | Démarrage simple pour nos TP |
| Interactive WebAssembly | Du code .NET est exécuté dans le navigateur | Téléchargement initial plus important, contraintes d'accès aux ressources serveur |
| Interactive Auto | Démarre côté serveur interactif, puis peut utiliser WebAssembly lors de visites ultérieures | À étudier après les fondamentaux |

Un formulaire HTML peut fonctionner sans interactivité Blazor persistante : « statique » ne veut pas dire « site inutilisable ». De même, un composant interactif ne remplace pas à lui seul les contrôles de sécurité du serveur.

**Notre choix pour ce cours :** `Blazor Web App`, `.NET 10`, mode **Server**. Nous utiliserons l'option globale `--all-interactive` dans le projet de laboratoire pour que les pages de démonstration puissent réagir sans configuration supplémentaire. Le chapitre 25 comparera les modes en détail.

## 5. Différencier les grandes technologies

| Technologie | Rôle dans CarnetDev |
|---|---|
| HTML | Structure : titres, paragraphes, liens, formulaires |
| CSS | Présentation : couleurs, espacements, responsive |
| C# | Logique de l'application et valeurs calculées |
| Razor | Lien entre balisage et C# dans les composants |
| ASP.NET Core | Hébergement et infrastructure de l'application |
| Blazor | Composants UI et mécanismes d'interaction |
| SQL Server (plus tard) | Stockage durable des données |

Il est important de ne pas appeler tout cela « Blazor ». Cette distinction permettra de diagnostiquer précisément les problèmes : absence d'image (ressource statique), erreur C# (compilation), page inaccessible (route), requête rejetée (serveur).

## 6. Cas concret : concevoir CarnetDev sans coder

Nous visons une petite application possédant :

1. Une page d'accueil indiquant l'objectif du parcours.
2. Une page « À propos » expliquant à quoi sert le site.
3. Une page « Mon parcours » présentant les trois chapitres du lot 01.

Dessine le trajet : **clic sur un lien → URL → page Razor → HTML affiché**. La liste des chapitres sera statique pour ce premier lot ; la progression calculée et l'enregistrement des résultats viendront ensuite. L'objectif n'est pas de tout apprendre d'un coup, mais de construire une base propre.

## 7. Méthode de diagnostic avant toute recherche

Pose trois questions : **qu'observe-t-on ?**, **à quel étage cela se produit-il ?**, **comment vérifier la correction ?**

Exemple : un lien affiche « page introuvable ». Le symptôme est la page absente, l'étage probable est le routage, le test consiste à vérifier la directive `@page` et l'adresse exacte. Évite de modifier le CSS dans ce cas.

## 8. Ce que tu dois savoir expliquer

- La différence entre navigateur, serveur et application web.
- Le rôle de .NET, d'ASP.NET Core, de C# et de Blazor.
- Le sens de `.razor`, de « composant » et de « page ».
- Pourquoi Interactive Server a besoin d'une connexion active.
- Pourquoi le code C# exécuté sur le serveur n'est pas exposé au navigateur comme du JavaScript.

### Passage à la pratique

Réalise les six ateliers dans `01 - Ateliers`. Ne consulte les corrigés qu'après une première tentative. **Livrable final du chapitre :** schéma de CarnetDev + critères de recette. Les termes « SSR », « Server » et « WebAssembly » doivent pouvoir être expliqués avec tes propres mots.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi]] · Début du parcours · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|Chapitre 02 →]]
