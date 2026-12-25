# Chapitre 08 - Preparing for an Architecture Interview

> [!tip] Objectif Learning by Doing
> Préparer méthodiquement un entretien d'architecte logiciel : recherche entreprise, storytelling de projets réels, gestion du tableau blanc (system design) et posture de leadership.

Il va de soi que passer un entretien d'embauche en architecture logicielle exige une préparation rigoureuse afin de renforcer la confiance du candidat. Dans cette optique, la dimension « plan de défense » (*Defense Plan*) d'une stratégie d'entretien repose sur la recherche et l'étude destinées à consolider les connaissances fondamentales avant le jour J. Par exemple, si vous constatez une lacune sur les patrons d'intégration d'entreprise (*Enterprise Integration Patterns* — ressource recommandée : `www.enterpriseintegrationpatterns.com/`), achetez des ouvrages de référence, documentez-vous en ligne, échangez avec vos pairs ou suivez une formation adaptée. Enfin, ce travail de comblement des lacunes ne doit être engagé qu'après avoir minutieusement analysé les exigences précisées dans chaque fiche de poste, puisque ces prérequis sont toujours publiés en amont de l'entretien.

## Préparer un plan d'attaque pour l'entretien d'embauche

L'autre volet de la stratégie d'entretien est le plan d'attaque (*Attack Plan*). Il incite le candidat à se doter d'un arsenal de connaissances approfondies sur les sujets susceptibles d'être abordés. Cette maîtrise permet d'enrichir ses réponses aux questions posées et de démontrer une expertise étendue et remarquable dans le domaine de l'architecture logicielle. Par ailleurs, un bon plan d'attaque réduit la tentation du recruteur d'enchaîner avec une nouvelle salve de questions pièges. Il envoie un signal clair : le candidat est préparé, compétent et motivé face aux défis de l'entretien.

Stratégiquement, l'objectif est de prendre les rênes de l'échange afin d'éviter les situations délicates. Cela implique d'apporter un éclairage à forte valeur ajoutée, voire de nourrir la réflexion des recruteurs. Par exemple, si l'on vous demande de définir l'acronyme SOLID (ressource vidéo : `www.youtube.com/watch?v=A6ZqNQdJPjc`), il pourrait suffire d'indiquer dans les grandes lignes qu'il regroupe des principes visant la flexibilité, la simplicité et la maintenabilité du logiciel. Mais grâce à un plan d'attaque avisé, le candidat va plus loin : outre cette présentation synthétique, il élève le niveau en citant les cinq principes — principe ouvert/fermé (*Open-Closed Principle*), ségrégation des interfaces (*Interface Segregation Principle*), responsabilité unique (*Single-Responsibility Principle*), substitution de Liskov (*Liskov Substitution Principle*) et inversion de dépendance (*Dependency Inversion Principle*).

> [!important] Restez concis et pertinent
> Évitez les réponses interminables et étouffantes. Ne noyez jamais un recruteur sous des détails triviaux sans lien direct avec la question posée. Mettre à l'épreuve la patience d'un évaluateur est une erreur grave, généralement difficile à rattraper. Le plan d'attaque doit enrichir la discussion, jamais compromettre vos chances d'être recruté.

## Modèle de préparation à l'entretien d'architecture logicielle

Avant un entretien imminent, rien n'est plus essentiel qu'une préparation méthodique. Cette démarche doit suivre un processus ordonné, étape par étape, pour aborder l'épreuve avec assurance. Le modèle de préparation proposé ci-dessous combine l'élargissement de vos connaissances en architecture logicielle avec des outils concrets pour vous familiariser avec l'organisation qui recrute. Enrichir ses connaissances techniques ne suffit pas : il faut aussi plonger dans le modèle économique (*Business Model*), les services et le secteur d'activité de l'entreprise.

D'autres aspects de la préparation sont tout aussi déterminants : adopter une communication claire pour démontrer ses compétences relationnelles (*Soft Skills* — aptitudes d'interaction sociale et de communication permettant de collaborer efficacement), et maîtriser le jargon de l'architecture logicielle (*Software Architecture Lingo*) afin de présenter des concepts et méthodologies cohérents. Le tableau 8.1 synthétise ce modèle comme une véritable liste de contrôle vers la réussite. Considérez chaque point comme une tâche à accomplir avant l'entretien et prenez le temps de répéter les scénarios probables.

> [!note] Combiner défense et attaque
> Déployez la puissance du plan de défense lorsque la situation l'exige, et lancez le plan d'attaque pour vous démarquer de la concurrence.

### Tableau 8.1 : Modèle de préparation à l'entretien d'architecture logicielle

| Type de plan | Domaines de recherche et d'étude |
| :--- | :--- |
| **Défense (*Defense*)** | - Étudier et analyser la fiche de poste<br>- Créer un modèle de compétences d'architecte logiciel (*Skill Competency Model*) adapté à la fiche de poste<br>- Évaluer si le poste visé constitue une évolution de carrière stratégique<br>- Mener des entretiens blancs (*Mock Interviews*) en architecture logicielle |
| **Attaque (*Attack*)** | - Étudier le métier et le modèle économique de l'entreprise qui recrute<br>- Comprendre l'écosystème technologique de l'entreprise<br>- Adopter le vocabulaire métier de l'architecture logicielle (*Lingo*)<br>- Maîtriser les outils d'architecture logicielle<br>- Se familiariser avec les méthodes d'analyse et d'évaluation d'architecture<br>- Savoir discuter des normes d'analyse et de qualité d'architecture logicielle |

Les sections suivantes détaillent chacun de ces deux volets et montrent comment ils contribuent concrètement à la réussite de votre entretien.

---

## Plan de défense pour l'entretien d'architecture logicielle

L'un des premiers objectifs du plan de défense est de vous préparer à répondre de manière satisfaisante aux questions de présélection élémentaires posées par l'entreprise. Ces questions fondamentales ouvrent systématiquement l'entretien : échouer à cette étape condamne la candidature. Mais le plan de défense ne se limite pas à ces bases ; son véritable cœur consiste à repérer les lacunes de connaissances que vous devez combler avant le jour J. Compenser un manque d'expérience sur un domaine précis exige étude, recherche et compréhension fine des attentes du poste.

Pour bâtir un plan de défense solide, suivez ce processus en cinq étapes :

1. **Étudier et analyser** la fiche de poste d'architecte logiciel.
2. **Comprendre** les exigences sous-jacentes du poste.
3. **Construire** un modèle de compétences (*Skill Competency Model*) calqué sur la fiche de poste.
4. **Identifier** vos lacunes de connaissances en architecture logicielle.
5. **Mener un entretien blanc** et évaluer objectivement la qualité de votre préparation.

### Étudier et analyser la fiche de poste

Étudier les exigences d'un poste avant un entretien revient simplement à faire ses devoirs. Sans examiner, comprendre et décortiquer la fiche de poste, vos chances d'être recruté sont quasi nulles. Quel que soit le niveau de précision ou de détail de l'annonce, cette préparation reste indispensable, car chaque étape d'évolution de carrière dépend directement de ces opportunités.

> [!note]
> Aucune opportunité n'est attribuée sans passer par l'épreuve de l'entretien.

#### Identifier le périmètre des exigences d'architecture

L'entretien d'architecture logicielle figure parmi les étapes les plus exigeantes du processus de recrutement, car de plus en plus d'organisations recherchent des profils dotés d'une large culture technologique. Les candidats doivent souvent prouver leur maîtrise de disciplines couvrant la majeure partie du cycle de vie de développement produit (*Product Development Life Cycle*). En conséquence, de nombreuses fiches de poste exigent à la fois des **connaissances verticales** et des **connaissances horizontales** :

- **Connaissances verticales (*Vertical Knowledge*)** : expertise approfondie sur un périmètre ciblé. Par exemple, un architecte spécialisé en tests applicatifs, chargé de l'évaluation des performances fonctionnelles et non fonctionnelles, maîtrise finement les outils de planification de capacité (*Capacity Planning*), mais son champ d'intervention demeure focalisé sur une discipline précise.
- **Connaissances horizontales (*Horizontal Knowledge*)** : compétences technologiques transverses couvrant plusieurs disciplines d'architecture logicielle, telles que l'intégration, la migration vers le cloud, la cybersécurité ou encore la conception de bases de données.

La comparaison entre un **architecte applicatif** (*Application Architect*) et un **architecte d'entreprise** (*Enterprise Architect*) illustre bien cette distinction. Les livrables d'un architecte applicatif se concentrent sur un périmètre restreint : diagrammes de modélisation d'une application donnée, schéma de base de données ou guide utilisateur. À l'inverse, un architecte d'entreprise doit couvrir un spectre beaucoup plus vaste : intégration de *middlewares*, agrégation de données et stratégies d'interopérabilité à l'échelle de l'organisation.

> [!important]
> Les profils combinant véritablement expertise verticale et largeur horizontale sont rares. Plus important encore, une fiche de poste qui ne précise pas clairement le périmètre d'expertise attendu est souvent confuse, voire irréaliste.

Gardez ces quatre recommandations à l'esprit :

- **Périmètre de connaissances** : n'envisagez pas une offre dont les exigences n'indiquent ni le périmètre d'expertise ni les responsabilités attendues.
- **Exigences vagues ou génériques** : méfiez-vous des annonces floues ou trop généralistes.
- **Adéquation des compétences** : vérifiez que les compétences requises correspondent réellement à votre champ d'expertise et à vos capacités.
- **Réalisme** : évaluez si la combinaison de compétences verticales et horizontales demandée par l'entreprise est pragmatique ou irréaliste.

#### Approfondir l'analyse de la fiche de poste

Une fois le périmètre identifié, il convient de vérifier si le poste vous correspond véritablement. Une fiche de poste typique s'articule en trois volets :

- **Résumé (*Summary*)** : présente généralement la justification du recrutement (enjeux métiers, initiatives stratégiques, projets en cours ou planifiés) et indique le type d'architecte recherché.
- **Responsabilités (*Responsibilities*)** : détaille les principaux livrables et missions dont l'architecte aura la charge.
- **Compétences (*Skills*)** : précise les domaines d'expertise et prérequis techniques attendus.

> [!note] Exemple de fiche de poste d'architecte logiciel
> **Résumé (*Summary*)**
> Notre division de prêts immobiliers recherche actuellement un architecte applicatif expérimenté pour son nouveau portail emprunteur hébergé dans le cloud. Le candidat retenu sera responsable de la conception applicative pour notre projet de portail de prêt immobilier. Un leadership technique sera également requis afin d'orienter et de guider concrètement les équipes de développement. Il s'agit d'une excellente opportunité de carrière pour une personne motivée, dotée d'un solide talent en conception architecturale et d'excellentes qualités relationnelles.
>
> **Responsabilités (*Responsibilities*)**
> - Assurer le leadership technologique et le mentorat pour guider les équipes de développement.
> - Superviser la cybersécurité applicative afin de garantir l'intégrité des données.
> - Mener la sélection et l'évaluation de progiciels du marché (*Commercial Off-The-Shelf*, COTS) et produire les exigences techniques produits, les documents d'évaluation et les manuels d'installation afin de promouvoir des capacités technologiques à l'état de l'art.
>
> **Compétences (*Skills*)**
> - Master en informatique ou génie informatique.
> - Au moins sept ans d'expérience en conception applicative, avec la capacité de produire des modèles d'architecture conceptuels, logiques et physiques.
> - Connaissance avérée en cybersécurité et capacité à concevoir des modèles de vulnérabilité applicative, des bonnes pratiques de contrôles de sécurité et des guides de tests d'intrusion (*Penetration Testing*).
> - Excellente maîtrise du cycle de vie de développement logiciel (*Software Development Life Cycle*, SDLC) et solide expérience dans la rédaction de listes de vérification de conception (*Design Verification Checklists*), d'exigences de tests et de modèles d'intégration applicative.

Pour décrypter ce que recouvrent réellement les exigences, posez systématiquement cinq questions simples :

1. **Justification** : pourquoi l'entreprise recrute-t-elle un architecte logiciel ?
2. **Type d'architecte** : quel profil précis recherche-t-elle (architecte données, sécurité, intégration, applicatif, entreprise) ?
3. **Impératif métier** : quel enjeu business impose ce recrutement ?
4. **Livrables** : quels artefacts concrets l'architecte devra-t-il produire ?
5. **Expertise** : quelles disciplines d'architecture l'organisation cible-t-elle ?

#### Étape 1 : Analyser la section « Résumé » (*Summary*)

Trois éléments clés doivent être extraits du résumé : le **projet** (ou l'initiative métier), le **type d'architecte** et le **domaine d'expertise**. Dans notre exemple, cette lecture révèle immédiatement :

- **Type d'architecte** : Architecte applicatif (*Application Architect*).
- **Expertise / Discipline** : Conception applicative (*Application Design*).
- **Projet** : Portail de prêt immobilier (*Home Loan Portal*).

On initialise alors un premier tableau de synthèse (tableau 8.2).

##### Tableau 8.2 : Synthèse d'analyse de la fiche de poste — Version 1

| Rôle : Architecte applicatif (*Application Architect*) | | |
| :--- | :--- | :--- |
| **Projet** | **Expertise / Discipline d'architecture** | **Livrables** |
| Portail de prêt immobilier (*Home Loan Portal*) | Conception applicative (*Application Design*) | *(à compléter)* |

#### Étape 2 : Analyser la section « Responsabilités » (*Responsibilities*)

Cette section met en lumière les **livrables d'architecture** (artefacts de conception, guides de développement, bonnes pratiques) et les **domaines d'expertise** recherchés pour résoudre les problèmes de l'entreprise (sécurité cloud, *Big Data* — environnement informatique traitant d'importants volumes de données structurées et non structurées dépassant les capacités des outils traditionnels —, intégration applicative, etc.).

Dans notre exemple, l'analyse des responsabilités ajoute :

- **Expertise / Discipline** : Cybersécurité (*Cybersecurity*).
- **Expertise / Discipline** : Sélection et évaluation de produits COTS (*COTS Product Selection and Evaluation*).
- **Livrables associés** : exigences techniques produit (*Product Technical Requirements*), documents d'évaluation produit (*Product Evaluation Documents*), manuels d'installation produit (*Product Installation Manuals*).

##### Tableau 8.3 : Synthèse d'analyse de la fiche de poste — Version 2

| Rôle : Architecte applicatif (*Application Architect*) | | |
| :--- | :--- | :--- |
| **Projet** | **Expertise / Discipline d'architecture** | **Livrables** |
| Portail de prêt immobilier | Conception applicative | *(à compléter)* |
| | **Cybersécurité** | *(à compléter)* |
| | **Sélection et évaluation de produits COTS** | **Exigences techniques produit, documents d'évaluation produit, manuels d'installation produit** |

#### Étape 3 : Analyser la section « Compétences » (*Skills*)

La section « Compétences » regorge de mots-clés précisant les expertises et dévoilant de nouveaux livrables. Dans notre exemple, elle fait ressortir :

1. **Conception applicative** → *Livrables* : modèles d'architecture (conceptuel, logique, physique).
2. **Cybersécurité** → *Livrables* : modèles de vulnérabilité applicative, bonnes pratiques de contrôles de sécurité, guides de tests d'intrusion.
3. **Cycle de vie de développement logiciel (SDLC)** → *Livrables* : listes de vérification de conception (*Design Verification Checklists*), exigences de tests, modèles d'intégration applicative.

*(Note : la conception applicative et la cybersécurité ayant déjà été recensées, on complète simplement leurs livrables et on ajoute la discipline SDLC.)*

##### Tableau 8.4 : Synthèse d'analyse de la fiche de poste — Version 3 (complète)

| Rôle : Architecte applicatif (*Application Architect*) | | |
| :--- | :--- | :--- |
| **Projet** | **Expertise / Discipline d'architecture** | **Livrables** |
| Portail de prêt immobilier | Conception applicative | **Modèles d'architecture** (conceptuel, logique, physique) |
| | Cybersécurité | **Modèles de vulnérabilité applicative, bonnes pratiques de contrôles de sécurité, guides de tests d'intrusion** |
| | Sélection et évaluation de produits COTS | Exigences techniques produit, documents d'évaluation produit, manuels d'installation produit |
| | **Cycle de vie de développement logiciel (SDLC)** | **Listes de vérification de conception, exigences de tests, modèles d'intégration applicative** |

---

### Créer un modèle de compétences pour la fiche de poste

Le tableau 8.4 constitue une version condensée du modèle de compétences d'architecte logiciel (*Software Architect Skill Competency Model*, présenté au chapitre 1 avec le *Capability Model*). À partir de ces données, vous pouvez construire le modèle complet dédié à l'annonce (figure 8.1) afin de visualiser exactement les compétences attendues et d'identifier vos propres zones de faiblesse.

#### Structure de la Figure 8.1 : Modèle de compétences pour les exigences du poste

Le modèle s'organise de haut en bas en cinq strates reliées entre elles :

1. **Exigences (*Requirements*)** : *Exigences métier du portail de prêt immobilier* et *Spécifications techniques du portail de prêt immobilier*.
2. **Pratique (*Practices*)** : *Architecture applicative* (*Application Architecture*).
3. **Disciplines (*Disciplines*)** : *Conception* (*Design*), *Cybersécurité* (*Cybersecurity*), *Sélection et évaluation de produits* (*Product Selection & Evaluation*), *SDLC*.
4. **Livrables (*Deliverables*)** : les artefacts précis attendus pour chaque discipline (détaillés ci-dessous).
5. **Niveau de compétence (*Competency*)** : échelle quantifiée de 10 % à 100 % évaluant le degré de maîtrise requis pour chaque livrable.

#### Détail des livrables par discipline

- **Discipline Conception (*Design*)** :
  - *Modèle d'architecture conceptuel* (*Conceptual Architecture Model*) : diagrammes décrivant la décomposition globale des composants applicatifs ainsi que leurs relations internes et externes avec d'autres logiciels.
  - *Modèle d'architecture logique* (*Logical Architecture Model*) : schémas illustrant le comportement logiciel, les échanges de messages, les interactions et les flux de données entre composants internes et entités externes.
  - *Modèle d'architecture physique* (*Physical Architecture Model*) : schéma de déploiement de l'application en production (serveurs, topologie réseau, routeurs, passerelles).

- **Discipline Cybersécurité (*Cybersecurity*)** :
  - *Modèle de vulnérabilité applicative* (*Application Vulnerability Model*) : contrôles de sécurité protégeant la confidentialité, l'intégrité et la disponibilité (chiffrement des données, contrôle d'accès, traitement des menaces potentielles, politiques d'authentification et d'autorisation).
  - *Bonnes pratiques de contrôles de sécurité* (*Security Controls Best Practices*) : recommandations, méthodes, plans et solutions techniques (plateformes de supervision sécurité, pare-feu, solutions anti-malwares) pour guider les équipes IT dans l'atténuation des risques.
  - *Guide de tests d'intrusion* (*Penetration Testing Guidance*) : documentation encadrant la simulation de cyberattaques contre les applications et systèmes afin d'en détecter les vulnérabilités opérationnelles.

- **Discipline Sélection et évaluation de produits (*Products Selection and Evaluation*)** :
  Lorsque la bibliothèque interne ne couvre pas un besoin, l'architecte recourt à des produits COTS (*Commercial Off-The-Shelf* — progiciels prêts à l'emploi tels qu'applications, services ou *middlewares* acquis pour éviter un développement sur mesure) :
  - *Exigences techniques produit* : fonctionnalités clés, attributs, performances, capacités d'intégration et ressources informatiques estimées avant sélection.
  - *Documents d'évaluation produit* : étude comparative des solutions du marché justifiant le choix final.
  - *Manuels d'installation produit* : vérification de l'existence et de la mise à jour des prérequis de compatibilité, procédures d'installation et guides techniques facilitant l'intégration.

- **Discipline SDLC (*Software Development Life Cycle*)** :
  - *Listes de vérification de conception* (*Design Verification Checklists*) : validation formelle lors des revues de conformité confirmant que le code source respecte les spécifications d'architecture.
  - *Exigences de tests applicatifs* (*Application Testing Requirements*) : définition des méthodes, procédures, jalons et objectifs de test garantissant la conformité aux exigences **fonctionnelles** (processus métiers et interface utilisateur) et **non fonctionnelles** (performances, temps de réponse, capacité des ressources).
  - *Vérification de l'intégration applicative* (*Application Integration Verification*) : validation officielle de l'intégration de l'application avec les dépôts de données, les applications paires et les *middlewares*.

#### Évaluer la dimension « Compétence » (*Competency*)

La dernière strate du modèle quantifie le niveau de maîtrise exigé pour chaque discipline et livrable. Comme la fiche de poste indique rarement un pourcentage précis, le candidat s'appuie sur son expérience, ses recherches ou une estimation raisonnée. Par exemple, sur la figure 8.1, les trois livrables de la discipline Conception sont fixés à **100 %**, partant du principe qu'un architecte applicatif doit posséder une maîtrise complète des modèles conceptuel, logique et physique. La même logique d'évaluation s'applique à la cybersécurité, à la sélection de produits et au SDLC.

---

### Identifier ses lacunes de connaissances avant l'entretien

Une fois le modèle de compétences du poste établi, l'objectif est de repérer visuellement vos écarts de compétences avant l'entretien en quatre étapes :

1. **Modèle personnel** : créez votre propre modèle de compétences (selon la méthode du chapitre 1).
2. **Profil personnel (*Personal Skill Competency Pattern*)** : tracez la courbe de votre niveau de maîtrise par livrable (de 10 % à 100 %).
3. **Profil exigé par le poste (*Job Requirements Skill Competency Pattern*)** : tracez la courbe correspondante pour la fiche de poste.
4. **Comparaison des profils (*Pattern Comparison*)** : superposez les deux courbes (figure 8.2) pour mettre immédiatement en évidence les lacunes à combler dans chacune des quatre disciplines (Conception, Cybersécurité, Sélection de produits, SDLC) et leurs livrables associés.

---

### Évaluer si le poste est une évolution de carrière stratégique

Les candidats peinent souvent à déterminer si un poste décrit dans une annonce représente réellement la bonne étape suivante pour leur carrière. Toutes les fiches de poste ne sont pas suffisamment détaillées pour révéler les défis quotidiens réels. La règle d'or consiste à rester pragmatique : chaque changement de poste doit être une **démarche stratégique**, et non un choix tactique par défaut. Le **sous-emploi** (*Underemployment* — accepter un poste en dessous de son niveau de compétence et de sa rémunération normale) freine durablement la progression, entraîne des pertes financières importantes et, plus grave encore, interrompt le développement de vos compétences d'architecte.

Avant de postuler, appliquez ces cinq garde-fous :

- **Alignement** : la fiche de poste doit s'aligner sur votre stratégie de carrière, et non l'inverse.
- **Sous-emploi** : faites preuve de patience ; n'acceptez jamais un poste sous-qualifié si le marché offre de meilleures perspectives.
- **Rémunération** : n'acceptez qu'une rémunération équitable, comparée aux études salariales du marché, sans vous brader.
- **Décisions précipitées** : une annonce ne reflète pas toujours la réalité du terrain ; ne prenez jamais de décision hâtive sans analyse approfondie.
- **Mélange de pratiques IT** : soyez lucide ; évitez les postes d'architecte qui mélangent des tâches sans rapport (développement de code au quotidien, support bureautique, maintenance réseau).

---

### Mener un entretien blanc d'architecture logicielle

Un bon plan de défense inclut systématiquement des entretiens blancs (*Mock Interviews*). Cet entraînement renforce votre sang-froid face à la pression et aux imprévus, tout en vous aidant à formuler des réponses claires et convaincantes. Se présenter à un entretien d'architecte sans agenda clair ni points clés préparés (*Talking Points*) conduit presque certainement à l'échec. Préparer ses axes de discours permet de fluidifier l'échange, d'incarner le leadership technologique, d'apparaître comme un expert du domaine (*Subject-Matter Expert*, SME) et de garder la maîtrise de la conversation.

#### Préparer une fiche mémo d'entretien (*Cheat Sheet*)

Il est impossible de « tricher » lors d'un entretien technique d'architecture : un manque de préparation se détecte en quelques minutes. La fiche mémo (*Cheat Sheet*) n'est pas un subterfuge, mais une liste structurée de points de discussion dérivés de la fiche de poste afin de structurer des réponses pertinentes (tableau 8.5).

##### Tableau 8.5 : Exemples de notes pour une fiche mémo d'entretien

| Contexte de la note | Quand l'utiliser | Exemples de termes et notions |
| :--- | :--- | :--- |
| **Simplification de concepts complexes** | Mots-clés et expressions pour vulgariser des concepts complexes ou exposer des principes | Implémentation fortement couplée (*Tightly Coupled*), interopérabilité d'environnement, fédération d'actifs, couche d'accès aux données (*Data Access Layer*), agrégation de données, principe de ségrégation des interfaces (*Interface Segregation Principle*, ISP — principe SOLID visant à réduire la redondance des interfaces et éliminer les méthodes inutilisées) |
| **Mécanismes d'implémentation d'architecture** | Termes clés pour expliquer l'architecture et les choix de développement | Authentification unique (*Single Sign-On*, SSO — mécanisme permettant d'accéder à plusieurs systèmes avec un seul jeu d'identifiants), orchestration de messages, découverte et liaison de services (*Service Discovery & Binding*), enregistrement de services, *Software as a Service* (SaaS), microservices, API RESTful (*Representational State Transfer* — interface client-serveur sur réseau) |
| **Environnements d'architecture** | Décrire les environnements technologiques de déploiement et d'intégration | Cloud public, cloud hybride, entrepôt de données (*Data Warehouse*), ferme de serveurs, serveurs virtuels, reprise après sinistre (*Disaster Recovery*), sites à haute disponibilité (*High-Availability*) |
| **Intégration d'architecture** | Donner des exemples de briques d'intégration, de *middlewares* et d'infrastructures | Transformateur de données, traducteur de langages/protocoles, fusionneur de données (*Data Merger*), hub de messages, passerelle (*Gateway*), migration de données, bus de services d'entreprise (*Enterprise Service Bus*, ESB) |

#### Se préparer aux questions d'entretien possibles

Le chapitre 9 est entièrement consacré aux catégories de questions d'entretien d'architecture logicielle. Classer les questions par thématiques permet de bâtir une stratégie efficace pour simplifier les sujets complexes et prouver son leadership technologique en prenant de la hauteur.

> [!note]
> Généralisez les problèmes spécifiques afin de proposer des solutions architecturales globales et transverses — c'est précisément le cœur du métier d'architecte logiciel.

#### Dérouler l'entretien blanc

Installez-vous dans un endroit calme simulant une salle d'entretien, puis appliquez ces règles :

- **Répondez aux questions les plus difficiles** en simplifiant les concepts complexes (en vous appuyant sur les catégories du chapitre 9).
- **Restez calme et méthodique** dans vos réponses.
- **Évitez de sauter d'un sujet à l'autre** : gardez le cap et la structure de votre raisonnement.
- **Évitez les réponses trop longues.**
- **Mettez l'accent** sur les stratégies, approches, principes, normes, bonnes pratiques, politiques et aspects du cycle de vie de développement.
- **Généralisez d'abord vos réponses**, et ne descendez dans le détail (technologies précises, code source, structures de bases de données) que lorsque l'interlocuteur vous le demande.
- **Transformez vos réponses en dialogues technologiques** : ne vous contentez jamais de soulever des problèmes ; démontrez votre leadership en proposant des solutions d'architecture concrètes.

#### Après l'entretien blanc : itérer jusqu'à la maîtrise

Une fois la simulation terminée, recommencez. Reprenez les questions les plus ardues sans jamais les esquiver et poussez-vous dans vos retranchements. À chaque itération, évaluez et notez vos propres réponses : cette auto-évaluation vous indiquera clairement si vous êtes réellement prêt pour le jour J.

> [!important]
> Si un sujet nécessite des recherches supplémentaires, reprenez-le immédiatement. Ne vous contentez jamais d'une auto-évaluation inférieure à 100 %.

---

## Plan d'attaque pour l'entretien d'architecture logicielle

Le plan d'attaque vise à démontrer une maîtrise exceptionnelle de l'architecture logicielle et un véritable leadership technologique. Il repose sur une recherche approfondie qui élève votre niveau de compréhension au-delà des strictes exigences de la fiche de poste : modèle économique de l'entreprise, technologies en place, projets, vision, défis et vocabulaire métier. Maîtriser le jargon de l'architecture logicielle (patrons de conception, bonnes pratiques, principes, politiques) rassure les recruteurs sur votre capacité réelle à concevoir des solutions efficaces face aux enjeux de l'organisation.

Le plan d'attaque s'appuie sur six piliers fondamentaux :

1. **Vue métier (*Business View*)** : tout apprendre du métier de l'entreprise qui recrute.
2. **Vue technologique (*Technology View*)** : comprendre ses technologies et environnements de production.
3. **Jargon (*Lingo*)** : communiquer naturellement dans la langue de l'architecture logicielle.
4. **Outils (*Tools*)** : illustrer ses solutions avec des exemples d'outils d'architecture.
5. **Analyse et évaluation (*Analysis and Evaluation*)** : maîtriser les méthodes d'évaluation d'architecture.
6. **Qualité (*Quality*)** : s'appuyer sur les normes d'analyse pour discuter de la qualité architecturale.

---

### Étudier le métier de l'organisation qui recrute

Démontrer une compréhension fine du métier de l'entreprise est l'un des leviers les plus puissants du plan d'attaque. Bien que cette recherche puisse sembler fastidieuse, son impact est décisif : rien n'est plus persuasif que de maîtriser le modèle économique, la culture, les sources de revenus, la clientèle, les concurrents, l'historique de l'entreprise et la façon dont elle mobilise l'architecture logicielle au service de sa vision.

#### Trouver des informations sur l'entreprise

De nombreuses bases de données économiques et bibliothèques (publiques ou universitaires) fournissent des informations clés : secteur d'activité, chiffre d'affaires annuel, effectifs, états financiers, rapports de crédit et activités commerciales (tableau 8.6).

##### Tableau 8.6 : Exemples de fournisseurs d'informations économiques *(d'après la New York Public Library)*

| Fournisseur d'information | Liens de référence | Informations économiques proposées |
| :--- | :--- | :--- |
| **Reference USA / Reference Solutions** | `www.nypl.org/collections/articles-databases/reference-usa`<br>`dataverse.harvard.edu/dataset.xhtml?persistentId=hdl:1902.1/22281` | Informations de base sur plus de 25 millions d'entreprises et 270 millions de consommateurs ; offres d'emploi |
| **Mergent Intellect** | `www.nypl.org/collections/articles-databases/mergent-intellect`<br>`libguides.colostate.edu/c.php?g=481949&p=3295824` | Annuaire couvrant 100 millions d'entreprises, 6 000 sociétés cotées américaines, 200 millions de résidents et commerces locaux |
| **D&B Hoover's** | `www.nypl.org/collections/articles-databases/hoovers`<br>`www.dnb.com/products/marketing-sales/dnb-hoovers/dnb-hoovers-free-trial.html` | 43 000 fiches d'entreprises privées et publiques ; données sur 600 secteurs industriels |
| **D&B (Dun & Bradstreet)** | `www.dnb.com/about-us/data-cloud.html`<br>`www.dnb.com/solutions/analytics.html` | Données cloud et analyses complètes : plus de 300 millions de dossiers d'entreprises et 375 millions d'enregistrements |
| **Standard & Poor's Capital IQ** | `www.nypl.org/collections/articles-databases/standard-and-poors-net-advantage`<br>`www.spglobal.com/marketintelligence/en/solutions/sp-capital-iq-platform` | Informations financières, dossiers d'entreprises, rapports boursiers |
| **Plunkett Research Online** | `www.nypl.org/collections/articles-databases/plunkett-research-online` | Études de marché, rapports analytiques sur 500 secteurs, benchmarks sur 3 800 grandes entreprises |
| **Business Insights: Essentials** | `www.nypl.org/collections/articles-databases/business-insights-essentials`<br>`www.gale.com/c/business-insights-essentials` | Profils d'entreprises, profils sectoriels, données produits et marques, rapports financiers |
| **Library of Congress** | `guides.loc.gov/company-research` | Services de référence et guides de recherche sur les entreprises |

#### Exploiter la connaissance métier pendant l'entretien

Vos réponses aux questions d'architecture doivent intégrer des exemples proches du modèle économique, de la culture, de la taille et du secteur de l'entreprise. Si l'on vous interroge sur les défis de communication et de partage d'information entre environnements de production, et que l'entreprise opère en **franchise de restauration**, illustrez votre réponse par la manière dont les applications des différentes régions franchisées échangent leurs données. Vous impressionnerez davantage encore le recruteur en précisant le déploiement dans ces environnements distribués ainsi que les protocoles, *middlewares* et infrastructures permettant aux applications de communiquer.

#### Comprendre le modèle économique (*Business Model*)

Le modèle économique révèle la vision, la stratégie, la structure et les métiers de l'entreprise, ce qui permet par déduction d'anticiper les technologies et architectures déployées (tableau 8.7).

##### Tableau 8.7 : Composants du modèle économique et déductions architecturales pour le candidat

| Composant du modèle économique | Explication | Découverte du candidat | Intérêt technologique du candidat |
| :--- | :--- | :--- | :--- |
| **Offres (*Offerings*)** | Types de produits et services fournis aux clients | Types de données utilisées (assurance, trading d'actions, banque, dossiers médicaux) | Formats, fournisseurs et protocoles d'échange de données : **HL7** *(Health Level Seven, standard clinique)*, **ACORD XML** *(standard d'échange du secteur de l'assurance)*, **FIX** *(Financial Information Exchange, transactions boursières)* |
| **Industrie et secteur (*Industry & Sector*)** | Classification sectorielle (ex. NAICS, *North American Industry Classification System*) | Activités principales (secteurs : finance, énergie, santé ; industries : banque, assurance, transport aérien, hôtellerie) | Systèmes et applications métiers associés : plateforme de trading, portail bancaire, système de santé, application d'assurance habitation |
| **Clients (*Customers*)** | Segmentation clientèle (géographie, démographie, préférences sociales, habitudes de consommation) | Canaux d'accès aux clients : web, réseaux sociaux, communautés cloud, boutiques en ligne, portails consommateurs | Technologies d'expérience utilisateur (UX), interfaces clients, applications web, SaaS, applications bureautiques |
| **Processus métiers (*Business Process*)** | Moyens par lesquels les services sont délivrés aux clients | Types de systèmes et technologies mobilisés pour délivrer les services | Architecture orientée services (SOA), microservices, modélisation de processus métiers (*Business Process Modeling*, BPM), orchestration, découverte de services, **SOAP** *(Simple Object Access Protocol)*, **REST** *(Representational State Transfer)* |
| **Structure** | Répartition géographique (régions, États, continents) des effectifs et lignes métiers | Déploiement géographique des applications de l'entreprise | Patrons d'intégration, *Message-Oriented Middleware* (MOM — infrastructure logicielle ou matérielle assurant l'échange de messages entre applications distribuées), modèle d'interopérabilité |
| **Politiques (*Policies*)** | Pratiques commerciales, règles internes et conformité réglementaire | Applications garantissant la conformité légale et sectorielle (ex. loi **Sarbanes-Oxley** sur le contrôle financier interne, droit du travail, droit de la concurrence / *antitrust*) | Intégration de produits **COTS** ou **MOTS** (*Modifiable Off-The-Shelf* — progiciels du marché dont le code source et la configuration peuvent être adaptés) dans l'environnement de production |
| **Infrastructure** | Technologies de soutien | Principales technologies de l'environnement de production | Cloud, *middleware*, modèle de messagerie, modèle de sécurité, protocoles réseau, *Infrastructure as a Service* (IaaS) |

#### Se familiariser avec la culture d'entreprise

La culture d'entreprise désigne le code de conduite, les règles de comportement, les valeurs et les politiques internes. Si elle ne révèle pas directement les détails d'architecture, elle éclaire la communication interne et les interactions avec les clients et fournisseurs. L'élément culturel le plus important pour un architecte est de savoir si l'entreprise **s'appuie réellement sur la technologie pour résoudre ses défis métiers** (automatisation, initiatives proactives plutôt que réaction dans l'urgence). Cherchez notamment à vérifier si l'organisation est :

- disposée à investir dans la technologie pour soutenir ses initiatives métiers ;
- engagée à sponsoriser durablement des projets IT ;
- attachée au développement de carrière de ses professionnels IT.

#### Réaliser une analyse SWOT rapide

L'analyse **SWOT** (*Strengths, Weaknesses, Opportunities, Threats* — Forces, Faiblesses, Opportunités, Menaces) permet d'évaluer le positionnement concurrentiel d'une entreprise :

- **Forces (*Strengths*)** : avantages concurrentiels (technologie, capacités d'investissement, qualité de service, équipes formées).
- **Faiblesses (*Weaknesses*)** : désavantages liés à des lacunes de stratégie ou d'exécution.
- **Opportunités (*Opportunities*)** : leviers de croissance, acquisition clients, expansion opérationnelle.
- **Menaces (*Threats*)** : risques pesant sur les revenus ou la pérennité.

En tant que candidat architecte, orientez cette analyse sous l'angle **technologique** en vous posant quatre questions :

1. Quelles technologies l'entreprise possède-t-elle pour maintenir son avance sur la concurrence ?
2. Pourquoi peine-t-elle éventuellement à adopter une stratégie technologique performante, la plaçant en retrait face à certains concurrents ?
3. Comment une supériorité technologique pourrait-elle accélérer sa croissance ?
4. Comment des capacités technologiques de pointe pourraient-elles réduire ses menaces métiers ?

---

### Comprendre la technologie de l'organisation qui recrute

Comprendre comment l'entreprise utilise la technologie pour servir sa stratégie se heurte souvent à deux obstacles : le manque de temps avant l'entretien et la brièveté des fiches de poste. Il faut donc mobiliser des sources d'information complémentaires.

#### Sources d'information technologique

Les communiqués de presse révèlent souvent des projets majeurs (migration vers le cloud, partenariats avec des fournisseurs de données, etc.). Les revues technologiques, salons professionnels (virtuels ou physiques), réseaux sociaux, newsletters, vidéos de dirigeants et formations en ligne constituent autant de mines d'informations :

- **Bibliothèques** : bibliothèques municipales et universitaires.
- **Plateformes d'actualités** : communiqués de presse, actualités du développement logiciel (`sdtimes.com`, `www.eweek.com`, `t3technologyhub.com`), lettres d'information électroniques.
- **Magazines et publications** : revues d'innovation, revues scientifiques, magazines de développement, d'architecture logicielle, de cybersécurité (`www.scmagazine.com`) et de réseaux (`www.networkcomputing.com`).
- **Salons et conférences** : salons virtuels (`www.vfairs.com/solutions/virtual-trade-shows`) et événements en présentiel.
- **Formation et éducation** : formations virtuelles, podcasts, séminaires, formation continue, cursus universitaires.
- **Réseaux sociaux et plateformes d'échange** : plateformes marketing, partage photo/vidéo, messageries et communautés professionnelles.

#### Découvrir la pile technologique de l'environnement (*Environment's Technology Stack*)

Même sans accès direct à la documentation interne, le bon sens permet de déduire une partie de l'environnement de production. Une entreprise fournissant de l'analytique de données pour l'industrie automobile s'appuiera vraisemblablement sur des technologies *Big Data*, des *middlewares* pour sécuriser l'accès aux données (plutôt qu'un accès direct risqué) et une architecture cloud tirant parti de l'**élasticité** (*Cloud Elasticity* — capacité à allouer automatiquement davantage de ressources informatiques selon la demande). Utilisez le tableau 8.8 comme grille d'exploration.

##### Tableau 8.8 : Exploration de la pile technologique d'environnement

| Couche de la pile technologique | Exemples |
| :--- | :--- |
| **Cloud computing** | Amazon Web Services (AWS), Microsoft Azure, Google Cloud |
| **Langages et plateformes** | Python, Java, C++, PHP |
| **Systèmes d'exploitation** | Linux, Windows |
| **Middleware** | Couche d'accès aux données, orchestrateur de messages, découverte de services, agrégateur de données, bus de services (*Service Bus*) |
| **Dépôts de données (*Data Repositories*)** | MySQL, MongoDB, Hadoop |
| **Frameworks** | Flask, Ruby on Rails, Swift, Django, Objective-C |
| **Serveurs** | NGINX, Apache |
| **Outils DevOps** *(pratiques d'intégration et de livraison continues)* | Jenkins, Chef, Git, Puppet, Ansible |
| **Plateformes de conteneurs** | Docker, Kubernetes |
| **Communication et collaboration** | Slack, Microsoft Teams |
| **Supervision (*Monitoring*)** | AppDynamics, Splunk |
| **Gestion de tickets IT (*IT Ticketing*)** | ServiceNow |

#### Connaître la pile technologique de développement (*Development Technology Stack*)

Les candidats (tant en architecture applicative qu'en architecture d'entreprise) doivent identifier les piles de développement utilisées pour construire et exploiter les applications : serveurs, langages, bases de données et systèmes d'exploitation. Le tableau 8.9 présente deux piles web classiques : **LAMP** (très répandue pour les sites et applications web dynamiques) et **MEAN** (qui utilise un langage unique — JavaScript — côté serveur comme côté client).

> [!note]
> Construisez votre propre synthèse de la pile technologique de l'entreprise à partir des indices recueillis sur ses systèmes de production.

##### Tableau 8.9 : Exemples de piles technologiques de développement courantes

| Nom de la pile | Technologie | Type |
| :--- | :--- | :--- |
| **LAMP** | Linux | Système d'exploitation |
| | Apache | Serveur web |
| | MySQL | Base de données |
| | PHP | Langage de programmation |
| **MEAN** | MongoDB | Base de données |
| | Express.js | Framework d'application web côté serveur |
| | Angular | Framework d'application côté client |
| | Node.js | Environnement d'exécution côté serveur |

#### Étudier les applications métiers

Il existe une corrélation directe entre le secteur d'une organisation et son portefeuille applicatif : une banque exploite des applications de prêts, paiements, virements et relevés de compte ; une société de gestion d'actifs gère des outils de portefeuille, de trading et de données de marché. Structurez vos recherches par secteur comme dans l'exemple du tableau 8.10 pour l'assurance.

##### Tableau 8.10 : Applications métiers associées à un secteur (exemple : Assurance)

| Secteur | Applications associées |
| :--- | :--- |
| **Assurance** | Questionnaire client, profilage client assurance, souscription (*Underwriting*), gestion des sinistres (*Claims Processing*), tarification d'assurance, analyse de crédit |

#### Identifier les projets IT spécifiques

Les annonces donnent souvent des indices sur des projets en cours ou imminents (ex. conception d'un portail client d'assurance, impliquant un cycle de vie long et un budget conséquent) ou sur un produit cible (système de gestion documentaire, cloud, *middleware*). Votre préparation doit suivre quatre axes directeurs :

- Comprendre le périmètre réel du travail d'architecture logicielle.
- Se familiariser avec les lignes métiers concernées.
- Assimiler la stratégie et la vision business.
- Étudier le secteur et l'industrie de l'organisation.

#### Démontrer sa connaissance de l'architecture d'entreprise (*Enterprise Architecture*)

Même si vous postulez pour un rôle d'architecte applicatif ou solution, démontrer une compréhension solide de l'architecture d'entreprise de l'organisation constitue un atout majeur. Ne vous limitez pas aux exigences fonctionnelles des applications : concentrez-vous sur l'infrastructure de production qui soutient l'organisation et sur la manière dont l'architecture d'entreprise résout des enjeux globaux. Décomposez cet environnement selon la structure du tableau 8.11.

##### Tableau 8.11 : Exemple de décomposition d'un environnement d'architecture d'entreprise

| Éléments d'architecture | Fonction | Mécanismes / Capacités |
| :--- | :--- | :--- |
| **Middleware orienté messages (MOM)** | Infrastructure logicielle ou matérielle assurant l'échange de messages entre fournisseurs et consommateurs de services | Bus de services d'entreprise (ESB), bus de messages, files de messages (*Message Queueing*), courtier de messages (*Message Broker*) |
| **Intégration d'actifs (*Asset Integration*)** | Mécanismes d'infrastructure reliant les actifs en production | Intégration de données clients (CDI), automatisation de workflows, découverte, liaison et orchestration de services |
| **Interopérabilité** | Infrastructure permettant une communication fluide entre environnements hétérogènes | Passerelle de messages (*Message Gateway*), hub de messages, routage, transformation de données et de messages |
| **Gestion des données (*Data Management*)** | Persistance, routage, filtrage et conversion des données | Dépôts de données, entrepôt de données (*Data Warehouse*), couche d'accès aux données, data hub, couche d'abstraction, transformation, opérations **CRUD** *(Create, Read, Update/Write, Delete)* |
| **Styles, patrons d'architecture et patrons de conception** | Modèles de solutions réutilisables pour résoudre des problèmes récurrents | Patrons d'intégration, patrons de messagerie, patrons de gestion de données, patron *Message Bus*, patron *Data Access* |

---

### Adopter le jargon de l'architecture logicielle (*Software Architecture Lingo*)

À l'instar des neurochirurgiens, des pilotes de ligne ou des médecins, les architectes logiciels disposent d'un lexique spécialisé permettant d'exprimer avec précision des concepts difficiles à formuler en langage courant. Les recruteurs avertis sont très attentifs à ce vocabulaire : le manier avec aisance confirme votre expérience terrain.

Préparez des fiches de révision (*Flashcards*) ciblées en fonction de la fiche de poste. Si le poste exige une forte expertise en patrons de conception, incluez par exemple :

- **Façade** : interface frontale masquant la complexité d'une architecture structurelle ou d'un code source.
- **Contrôleur (*Controller*)** : composant logiciel gérant les flux de données et de messages entre consommateurs et composants internes.
- **Modèle *Hub and Spoke*** : modèle de distribution centralisant les échanges de messages autour d'un nœud central (*Hub*) relié aux différents consommateurs (*Spokes*).

#### Utiliser le vocabulaire des patrons de conception (*Design Patterns*)

Les recruteurs attendent des réponses courtes et précises. Si l'on vous demande de décrire un style architectural reposant sur un point de connexion central pour intégrer plusieurs applications, nommer immédiatement la **topologie en étoile (*Star Topology*)** ou l'**architecture *Hub and Spoke*** (le *hub* comme point central de médiation, les *spokes* comme routes reliant les applications) montre votre maîtrise. Préparez un tableau similaire au tableau 8.12.

##### Tableau 8.12 : Vocabulaire des patrons de conception

| Vocabulaire | Points clés de discussion (*Talking Points*) |
| :--- | :--- |
| **Façade** | Fournit une interface centrale et simplifiée vers une application ou un service complexe |
| **Front Controller** | Service central prenant en charge l'ensemble des requêtes des consommateurs pour un site ou une application web |
| **Proxy** | Intermédiaire logiciel contrôlant l'accès à une application ou un service cible |
| **Modèle-Vue-Contrôleur (MVC)** | Définit l'interaction entre trois composants : le *Modèle* (gestion des données), la *Vue* (présentation) et le *Contrôleur* (interactions utilisateur et manipulation du modèle) |

#### Utiliser le vocabulaire des lignes directrices d'architecture

Les principes, bonnes pratiques, normes et politiques constituent les lignes directrices (*Guidelines*) qui encadrent le cycle de vie produit et évitent le chaos organisationnel lors des évolutions technologiques.

> [!note]
> En entretien, mobilisez ce vocabulaire précis (principes, bonnes pratiques, normes, politiques) dès que vous devez exposer des stratégies, des approches ou des orientations de conception.

- **Principes d'architecture (*Architecture Principles*)** : règles décisionnelles guidant la conception et le développement.
  - *Séparation des préoccupations* (*Separation of Concerns*) : évite le couplage fort (et la faible cohésion) en dissociant la logique métier, l'interface utilisateur et l'infrastructure, facilitant maintenance, réutilisation et tests.
  - *Principe de moindre connaissance* (*Law of Demeter*, LoD) : favorise le couplage lâche et l'encapsulation en limitant le partage des données privées d'un composant avec des composants non liés.

- **Bonnes pratiques (*Best Practices*)** : méthodes éprouvées répondant au « comment » afin de réduire les coûts, améliorer la qualité et accélérer la mise sur le marché (*Time to Market*). Exemples : l'analyse **acheter ou construire** (*Buy versus Build*), les vérifications de conformité entre code et plans d'architecture, les revues de code jalonnées et les tests applicatifs et systèmes. Elles répondent à cinq questions fondamentales :
  1. Comment le logiciel doit-il être conçu ?
  2. Comment l'architecture logicielle doit-elle être testée ?
  3. Comment les applications doivent-elles être intégrées en production ?
  4. Comment les applications doivent-elles exploiter l'infrastructure de messagerie en production ?
  5. Comment les patrons d'architecture d'entreprise doivent-ils être appliqués pour assurer l'interopérabilité ?

- **Normes et standards (*Standards*)** : référentiels promouvant un langage commun à l'échelle de l'industrie (tableau 8.13).

##### Tableau 8.13 : Exemples de normes et cadres d'architecture logicielle

| Organisme émetteur | Norme / Cadre |
| :--- | :--- |
| **ISO/IEC/IEEE** (`ieeexplore.ieee.org/document/6129467`) | **Norme 42010:2011** : terminologie, concepts, cadres et définitions d'architecture |
| **The Open Group** (`www.opengroup.org/togaf`) | **TOGAF** (*The Open Group Architecture Framework*) : gouvernance et développement de l'architecture d'entreprise |
| **The Open Group / ArchiMate** (`www.opengroup.org/archimate-forum/archimate-overview`) | **ArchiMate** : visualisation et documentation de l'architecture d'entreprise |
| **Department of Defense (DoD)** (`dodcio.defense.gov/library/dod-architecture-framework/`) | **DoDAF** (*DoD Architecture Framework*) : points de vue pour le développement d'architectures et d'artefacts |

> [!note]
> Citer un ou deux standards pertinents à l'appui de vos réponses renforce immédiatement votre crédibilité et témoigne d'une solide culture sectorielle.

- **Politiques d'architecture (*Architecture Policies*)** : règles pragmatiques et codes de gouvernance garantissant la continuité d'activité en production. Exemples courants :
  - Les architectes logiciels sont responsables et redevables de la conception et du déploiement en production.
  - Aucune copie d'une source de données faisant autorité ne doit être déployée en production.
  - Toute implémentation logicielle doit être accompagnée de documents de conception système (*System Design Documents*, SDD) et de manuels d'exploitation.
  - Les exigences métiers et spécifications techniques doivent être présentées aux équipes de réalisation avant le lancement d'un projet.
  - Des mécanismes de protection doivent garantir la confidentialité des données personnellement identifiables (*Personally Identifiable Information*, PII).
  - Toutes les données d'entreprise doivent être protégées et sauvegardées dans un emplacement sécurisé.
  - Les exigences métiers doivent spécifier la durée maximale d'interruption admissible (*Recovery Time Objective*, RTO).

En matière de gouvernance, ces politiques définissent également l'autorité, la responsabilité, le périmètre d'action et les structures hiérarchiques des architectes. Le tableau 8.14 résume ce vocabulaire pour votre préparation.

##### Tableau 8.14 : Vocabulaire des lignes directrices d'architecture logicielle

| Type de ligne directrice | Exemple | Explication |
| :--- | :--- | :--- |
| **Principe** | Séparation des préoccupations (*Separation of Concerns*) | Principe de conception favorisant le couplage lâche par la décomposition des capacités |
| **Bonne pratique** | Analyse *Buy versus Build* | Pratique amenant la direction IT à évaluer si l'acquisition d'un logiciel l'emporte sur un développement interne |
| **Politique** | Rôles et responsabilités | Politique définissant formellement le rôle, l'autorité et les responsabilités des architectes dans l'organisation |
| **Norme / Standard** | Modélisation logicielle | Standard de conception permettant aux architectes de visualiser et décrire les implémentations |

---

### Maîtriser les outils d'architecture logicielle

Les outils employés tout au long du cycle de vie d'architecture reviennent très fréquemment en entretien. Il ne suffit pas d'en citer quelques noms : vous devez connaître les phases couvertes et le niveau d'architecture ciblé (un outil d'architecture applicative n'est pas forcément adapté à l'architecture d'entreprise — voir par exemple `www.gartner.com/reviews/market/enterprise-architecture-tools`).

#### Classification des outils d'architecture logicielle

Préparez une liste d'outils alignée sur la fiche de poste en les regroupant selon six grandes catégories (tableau 8.15) :

1. **Domaine métier (*Business Domain*)** : stratégie, vision, analyse métier, transformation digitale, analyse de risques et proposition de valeur.
2. **Visualisation d'architecture (*Architecture Visualization*)** : diagrammes, modélisation et simulation logicielle.
3. **Stratégie d'architecture (*Architecture Strategy*)** : migration d'actifs, modernisation, analyse et évaluation d'architecture.
4. **Découverte d'architecture (*Architecture Discovery*)** : cartographie de la production, dépendances applicatives et topologie réseau.
5. **DevOps et DevSecOps** : pipelines CI/CD, supervision, capacité et intégration des pratiques de sécurité (*DevSecOps*) dans les opérations agiles.
6. **Dépôts (*Repositories*)** : gestion documentaire, gestion de versions de code source, partage de connaissances et gestion des métadonnées.

##### Tableau 8.15 : Catégories, fonctionnalités et capacités des outils d'architecture

| Catégorie d'outils | Fonctionnalités | Capacités |
| :--- | :--- | :--- |
| **Domaine métier (*Business Domain*)** | Gestion des concepts métiers | Structurer des idées produits et lancer des initiatives métiers |
| | Analyse métier (*Business Analysis*) | Identifier les problèmes métiers, proposer des solutions, suivre l'évolution et produire les exigences métiers |
| | Transformation digitale | Automatiser les processus, stimuler l'innovation, l'agilité et l'efficacité |
| | Gestion du portefeuille applicatif (*APM*) | Aligner vision métier et IT, gérer l'inventaire applicatif, favoriser la réutilisation |
| | Analyse des risques métiers | Identifier les risques et proposer des alternatives |
| | Transformation métier | Accompagner la croissance et tracer l'évolution organisationnelle |
| | Architecture métier | Cartographier besoins, stratégies, objectifs et processus métiers |
| | Analyse de la proposition de valeur | Suivre le retour sur investissement (ROI) et la création de valeur |
| **Visualisation d'architecture** | Diagrammes (*Diagramming*) | Produire des représentations visuelles des solutions techniques |
| | Modélisation (*Modeling*) | Concevoir formellement des solutions logicielles |
| | Simulation | Analyser le comportement logiciel dans des environnements simulés |
| **Stratégie d'architecture** | Conceptualisation d'architecture | Stimuler l'innovation technologique par de nouveaux concepts |
| | Modernisation et transformation | Accompagner l'adoption de méthodes, plateformes et équipements modernes |
| | Interopérabilité des systèmes | Permettre l'échange d'informations entre environnements hétérogènes |
| | Intégration des systèmes | Relier applications, systèmes et données en solutions cohérentes |
| | Analyse d'architecture | Évaluer et valider l'architecture selon les bonnes pratiques, la faisabilité et les écarts techniques |
| | Migration d'actifs | Planifier et faciliter la migration depuis les systèmes hérités (*Legacy*) vers des plateformes nouvelle génération |
| | Sécurité des systèmes | Définir les bonnes pratiques et orchestrer les contrôles de sécurité |
| | Vérification d'architecture | Confirmer la conformité de l'implémentation aux modèles d'architecture |
| **Découverte d'architecture** | Découverte applicative | Localiser le déploiement des applications en production |
| | Découverte de la topologie réseau | Étudier la structure réseau et les liens topographiques entre nœuds |
| | Cartographie des dépendances applicatives | Identifier les relations et dépendances entre applications déployées |
| **DevOps et DevSecOps** | Automatisation des pipelines | Automatiser l'intégration continue (CI) et le déploiement continu (CD) |
| | Planification de capacité et performances | Superviser la production, créer des tableaux de bord, modéliser la capacité actuelle et prédictive |
| | Outils et plateformes de cybersécurité | Appliquer les contrôles de sécurité, superviser, mener des tests de vulnérabilité et d'intrusion |
| **Dépôts (*Repositories*)** | Dépôt de connaissances d'architecture | Partager méthodes, solutions de conception et retours sur les outils |
| | Dépôt de code source et versionnement | Garantir l'intégrité du code, le partage et la réutilisation |
| | Gestion documentaire | Indexation, catalogage, stockage et suivi de versions |
| | Gestion des métadonnées | Analyser, évaluer et faciliter la découverte et la gouvernance des données |
| | Gestion des données | Modélisation, partage, protection, intégrité et techniques d'accès aux données |

#### Se préparer particulièrement aux questions sur les outils de visualisation

Savoir nommer des outils de visualisation ne suffit pas : vous devez savoir quels **diagrammes** utiliser selon la perspective de conception et quels bénéfices chacun apporte (tableau 8.16).

##### Tableau 8.16 : Exemples de diagrammes de conception selon la perspective

| Perspective de conception | Diagramme | Définition | Bénéfices |
| :--- | :--- | :--- | :--- |
| **Conceptuelle** | **Architecture de référence** (*Reference Architecture*) | Abstraction d'un environnement d'architecture d'entreprise présentant les fonctions et composants qui coopèrent pour fournir des solutions | Favorise l'interopérabilité, encourage la réutilisation logicielle et instaure un vocabulaire commun entre parties prenantes |
| **Logique** | **Diagramme de composants** (*Component Diagram*) | Représentation des éléments liés (niveau système ou applicatif) et de leurs relations | Offre un langage partagé entre acteurs du projet, clarifie l'intention de conception et la feuille de route |
| | **Diagramme d'activité** (*Activity Diagram*) | Organigramme illustrant les flux de données, processus et activités | Montre le cheminement étape par étape vers la solution et aide les développeurs à visualiser algorithmes et procédures |
| **Physique** | **Diagramme de déploiement** (*Deployment Diagram*) | Représentation du déploiement physique des composants sur les environnements de test et de production | Visualise l'environnement d'exécution réel et la répartition des composants sur le réseau |

---

### Se familiariser avec les méthodes d'analyse et d'évaluation d'architecture

L'**évaluation d'architecture** (*Architecture Evaluation*) analyse dans quelle mesure une conception répond aux exigences métiers et techniques (en examinant propriétés, styles et patrons d'architecture, souvent à l'aide de simulations, modèles mathématiques ou raisonnements par l'expérience — voir Shanmugapriya & Suresh, 2012). Elle garantit la qualité, la stabilité et la conformité fonctionnelle et non fonctionnelle.

Elle peut intervenir à deux moments clés du cycle de vie :

- **Évaluation précoce (*Early Architecture Evaluation*)** : menée dès le début du projet, voire avant la phase de conception détaillée, afin d'éviter des coûts de développement inutiles.
- **Évaluation tardive (*Late Architecture Evaluation*)** : réalisée après déploiement en production pour vérifier l'efficacité réelle de l'architecture et corriger les dérives.

#### Méthodes d'évaluation précoce (*Early Architecture Evaluation Methods*)

Les méthodes basées sur des scénarios (*Scenario-based Methods* — Babar & Gorton, 2004) examinent l'architecture selon plusieurs points de vue (parties prenantes métiers, utilisateurs, partenaires) afin de détecter les défauts très tôt (tableau 8.17).

##### Tableau 8.17 : Exemples de méthodes d'évaluation précoce

| Méthode | Objectifs |
| :--- | :--- |
| **SAAM** (*Scenario-based Software Architecture Analysis Method* — Kazman et al., 1994) | 1) Compter les composants impactés par un scénario ; 2) Tester la fonctionnalité des composants ; 3) Examiner les résultats du scénario ; 4) Estimer le coût de remédiation architecturale |
| **ALMA** (*Architecture-Level Modifiability Analysis* — Bengtsson et al., 2004) | 1) Prédire les coûts de maintenance de l'architecture ; 2) Évaluer les risques et défaillances potentielles |
| **SAAMCS** (*SAAM for Complex Scenarios* — Lassing et al., 1999) | 1) Déterminer si l'architecture est trop complexe à implémenter ; 2) Accroître la simplicité et la flexibilité de l'architecture |

Lors de l'invocation de scénarios, on teste l'exécution des composants clés (algorithmes, processus, modules, services). Si un scénario échoue, une modification d'architecture s'impose et le coût de remédiation doit être communiqué aux sponsors métiers.

#### Méthodes d'évaluation tardive (*Late Architecture Evaluation Methods*)

En production, bon nombre d'incidents proviennent d'architectures mal conçues : couplage fort, non-respect des exigences non fonctionnelles, patrons inadaptés, capacité insuffisante des bases de données ou bande passante réseau sous-dimensionnée. Les méthodes d'évaluation tardive ciblent la performance, le respect des exigences non fonctionnelles et la conformité du code aux plans de conception (tableau 8.18).

##### Tableau 8.18 : Exemples de méthodes d'évaluation tardive

| Méthode | Objectif |
| :--- | :--- |
| **Tvedt et al.** *(2002 — évaluation par métriques)* | Améliorer les performances système en garantissant l'adhérence de l'architecture aux exigences fonctionnelles et non fonctionnelles |
| **Murphy et al.** *(1995 — Software Reflexion Models)* | Valider la conformité du code source implémenté vis-à-vis des artefacts de conception de haut niveau |
| **Lindvall et al.** *(2003 — processus empirique)* | Évaluer la maintenabilité logicielle en vérifiant le respect des principes de conception orientée composants |

---

### Parler des normes d'analyse d'architecture logicielle

Les questions d'analyse d'architecture en entretien exigent souvent la connaissance des **normes internationales de qualité logicielle et système**. L'analyse ne porte pas uniquement sur le code : elle examine de manière globale (à 360 degrés) l'adéquation entre l'architecture, l'environnement de production, l'infrastructure allouée et la capacité informatique afin de garantir la continuité d'activité et la stabilité opérationnelle. Appuyez-vous sur les références du tableau 8.19 pour structurer vos réponses.

##### Tableau 8.19 : Exemples de normes de qualité des systèmes et logiciels

| Norme | Domaine d'application | Critères / Exigences couverts |
| :--- | :--- | :--- |
| **ISO/IEC 25010:2011** (`www.iso.org/obp/ui/#iso:std:iso-iec:25010:ed-1:v1:en`) | Modèle de qualité des systèmes et logiciels | Pertinence fonctionnelle, efficacité de performance, compatibilité, utilisabilité, fiabilité, sécurité, maintenabilité, portabilité |
| **CISQ** (*Consortium for IT Software Quality* — `www.it-cisq.org/standards/code-quality-standards/`) | Évaluation et benchmarking de la qualité logicielle IT | Fiabilité, sécurité, efficacité de performance, maintenabilité |
| **ISO/IEC 25023:2016** (`www.iso.org/obp/ui/#iso:std:iso-iec:25023:ed-1:v1:en`) | Mesure de la qualité des produits systèmes et logiciels | Mesure externe de la qualité système et logicielle, mesure interne de la qualité logicielle |

---

## Checklist terrain avant de passer à l'action

- [ ] J'ai préparé 3 études de cas personnelles structurées (contexte, contraintes, décisions, résultats).
- [ ] J'ai pratiqué une démarche claire de System Design (clarification -> contraintes -> architecture -> trade-offs).
- [ ] J'ai préparé des questions stratégiques à poser au jury / recruteur.
