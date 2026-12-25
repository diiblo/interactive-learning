# Chapitre 06 - Software Architecture Environment Construction

> [!tip] Objectif Learning by Doing
> Concevoir et structurer un environnement d'architecture logiciel cohérent (vues, domaines, couches, intégration, gouvernance et contraintes organisationnelles).

Des plans d'architecture (*blueprints*) élaborés à partir d'e-mails arbitraires, d'échanges verbaux informels ou de spéculations sur les impératifs métier ou techniques mènent, dans la grande majorité des cas, à un échec financier et technologique.

> [!important] Concept clé
> Rien ne justifie de lancer un projet de développement logiciel sans comprendre les impératifs métier, les problèmes à résoudre et les exigences. Rien ne justifie d'adopter des progiciels du commerce (*Commercial Off-The-Shelf*, COTS) sans comprendre les problèmes métier et technologiques associés. Rien ne justifie d'allouer des ressources humaines et des budgets à la construction d'applications et de systèmes sans avoir défini de jalons ni d'objectifs clairs.

Cette affirmation semble logique et évidente pour la plupart des professionnels de la technologie. Pourtant, certains architectes logiciels ont encore tendance à lancer des projets de conception en dehors de tout cycle de vie institutionnel de développement produit, lequel impose pourtant l'analyse préalable des problèmes et le recueil des exigences. Les conséquences de telles initiatives irresponsables sont généralement graves : dérapages budgétaires, dépenses imprévues et pertes de chiffre d'affaires ne sont que quelques-uns des risques que l'entreprise risque de devoir supporter.

---

## Ne jamais démarrer un projet de conception logicielle sans comprendre les problèmes

Les architectes logiciels sont généralement sollicités pour apporter des solutions à deux grandes catégories de problèmes : les **problèmes métier** et les **problèmes technologiques**.

- **Problèmes métier** : l'éventail des défis auxquels une organisation peut être confrontée est pratiquement illimité — perte de parts de marché, concurrence féroce, absence de produits métier efficaces, voire incapacité à exécuter la stratégie d'entreprise.
- **Problèmes technologiques** : ils concernent notamment des applications et systèmes défaillants, un manque de ressources de calcul, une intégration logicielle défectueuse ou encore l'incapacité à se conformer aux stratégies d'architecture logicielle.

Il ne faut jamais élaborer de solutions de conception logicielle en l'absence de descriptions précises des problèmes métier ou techniques. Un document narratif de définition des problèmes (*problem narrative document*) répond classiquement aux quatre questions suivantes :

| Dimension | Question clé |
| --- | --- |
| **Définition des problèmes** | Quels sont précisément les problèmes rencontrés ? |
| **Causes (*Reasons*)** | Quelles sont les raisons à l'origine de ces problèmes ? |
| **Criticité (*Criticality*)** | Ces défis exposent-ils l'entreprise à un risque substantiel ? Quel est leur niveau de criticité ? |
| **Priorisation (*Prioritization*)** | Quels problèmes doivent être résolus en priorité ? |

---

## Ne jamais démarrer un projet de conception logicielle sans exigences

La même rigueur s'applique face à l'absence d'exigences (*requirements*) métier ou techniques. Se lancer dans un effort de conception logicielle sans exigences revient à tirer à l'aveugle : une quête vaine qui n'aboutit à rien. Par conséquent, les plans d'architecture (*blueprints*) qui ne reposent pas sur des exigences échouent à démontrer une quelconque valeur métier. Les implémentations logicielles issues de ces plans ne répondent pas aux impératifs de l'entreprise et finissent par être retirées de la production.

Les **exigences métier** doivent justifier la conception, le développement ou l'acquisition d'applications ou de systèmes. Par exemple, si une banque ne parvient pas à rester compétitive sur son marché faute de proposer des comptes d'épargne retraite, ce sont les exigences métier qui doivent piloter les initiatives d'architecture et de développement correspondantes.

De la même manière, si une organisation rencontre des difficultés technologiques, des **exigences techniques** doivent être formalisées avant le début de tout travail de conception. Par exemple, un manque de ressources de calcul, une dégradation des performances ou des politiques de sécurité insuffisantes nécessitent des spécifications techniques précises avant de proposer des solutions d'architecture logicielle.

---

## Les structures d'architecture logicielle (*Software Architecture Structures*)

On distingue deux types de structures d'architecture logicielle correspondant à deux niveaux différents d'implémentation : le **niveau micro** et le **niveau macro**.

- **Niveau micro** (*Micro level — Software implementation level structures*) : associé à une brique élémentaire (*building block*), une ossature qui représente la formation sous-jacente d'une implémentation logicielle.
- **Niveau macro** (*Macro level — Software architecture environment structures*) : comparable à la trame (*fabric*) d'un environnement d'architecture logicielle, au sein de laquelle les produits logiciels communiquent entre eux pour fournir des solutions métier et techniques plus larges.

### Niveau micro : structures multidimensionnelles des implémentations logicielles

Au niveau micro, une structure désigne l'armature porteuse d'une implémentation logicielle telle qu'une application, un service, un *middleware* ou un référentiel de données. Dans ce contexte, le terme « structure » est analogue à la charpente d'une maison (en acier, béton ou bois), assemblée pour donner sa solidité à l'édifice.

En architecture logicielle, une structure de niveau micro est conçue pour maintenir ensemble tous les composants d'une implémentation logicielle. Elle supporte la logique de programmation qui exécute des processus métier ou techniques — des opérations appelées **comportement logiciel** (*software behavior*). L'échange de messages, le partage d'informations, les transactions métier, la consommation de ressources de calcul et la persistance des données sont autant d'exemples de comportements logiciels qui concrétisent des solutions métier ou techniques. Ce comportement logiciel repose toujours sur une structure logicielle.

> [!note] Illustration — Figure 6.1 : Exemple de structure logicielle porteuse au niveau micro
> La figure 6.1 illustre une brique élémentaire qui soutient en interne la construction d'une application. Cette structure fédère la logique applicative chargée d'exécuter les processus métier, les procédures d'interface utilisateur, les opérations de persistance des données et les routines d'échange de messages.

*Remarque : le chapitre 7 décrit plus en détail ces structures logicielles de niveau micro en tant que formations multidimensionnelles (zéro, une, deux et trois dimensions), utilisables comme briques géométriques pour supporter toute logique de programmation, processus, service ou donnée.*

### Niveau macro : structure 3D de l'environnement d'architecture logicielle

Une structure d'environnement d'architecture logicielle (*software architecture environment structure*) est une trame géométrique et topologique en trois dimensions (3D) qui héberge l'ensemble des implémentations logicielles déployées : applications, services et systèmes. Cette structure doit permettre l'intégration, l'interaction et la collaboration entre les implémentations qu'elle accueille.

> [!note] Illustration — Figure 6.2 : Structure d'un environnement d'architecture logicielle
> La figure 6.2 représente un environnement d'architecture logicielle en 3D contenant des entités logicielles déployées. Cet environnement s'appuie sur une structure géométrique — une trame (*fabric*) — qui facilite la communication, les relations et la collaboration entre produits logiciels afin de délivrer des solutions métier et technologiques.

> [!important] Concept clé
> Une structure d'environnement d'architecture logicielle est la trame 3D qui entretient un réseau de relations entre les implémentations logicielles afin de favoriser des solutions collaboratives. Le rôle de l'architecte logiciel consiste à construire des environnements d'architecture équilibrés en production en exploitant les attributs géométriques et topologiques de leurs structures porteuses.

---

## L'environnement d'architecture logicielle : un paysage quantique incontrôlé

Un environnement d'architecture logicielle hébergé au sein d'un écosystème de production constitue l'un des paysages technologiques les plus volatils qui soient : ni la stabilité ni la continuité d'activité n'y sont jamais garanties. Non seulement le comportement des applications et des systèmes est imprévisible[^1], mais la cause racine d'une défaillance s'avère souvent indétectable.

La nature erratique d'un tel environnement résulte généralement d'un nombre croissant de facteurs d'évolution : modernisation technologique, déploiement continu (*Continuous Deployment*, CD), intégration continue (*Continuous Integration*, CI) et modifications récurrentes de l'architecture logicielle. Toutefois, les dysfonctionnements ou sous-performances ne proviennent pas uniquement de la transformation technologique. Les lacunes dans la stratégie d'architecture, l'absence de méthodologies efficaces pour absorber l'accélération du rythme des déploiements, la négligence opérationnelle et le manque de supervision managériale figurent également parmi les principales causes de dégradation des environnements d'architecture.

Il n'existe malheureusement pas de remède miracle à ces faiblesses :
- Les approches par tâtonnement (*trial-and-error*) pour accompagner la croissance métier ne font qu'aggraver la situation.
- L'architecture logicielle spéculative exacerbe la tension qui pèse déjà sur les applications et les systèmes.
- Le manque de ressources humaines qualifiées et formées compromet davantage encore la qualité des services délivrés aux consommateurs.

Certes, l'expansion d'un environnement d'architecture logicielle est un signe de maturité métier et technologique. Mais au fil du temps, l'empilement des piles technologiques alourdit la complexité architecturale et rend l'ensemble toujours plus difficile à maintenir. Il est donc vital de corriger les insuffisances croissantes d'un site de déploiement.

> [!important] Concept clé
> Il est indispensable de minimiser le comportement logiciel quantique imprévisible au sein d'un environnement d'architecture logicielle.

[^1]: L'imprévisibilité des systèmes établit une analogie avec le principe d'incertitude d'Heisenberg appliquée au comportement des systèmes en production (David Lindley, *Uncertainty: Einstein, Heisenberg, Bohr, and the Struggle for the Soul of Science*, Anchor Publishing, 2008).

---

## L'environnement d'architecture logicielle : un espace topologique intelligent

L'un des aspects les plus fascinants d'un environnement d'architecture logicielle réside dans les mécanismes sous-jacents qui permettent aux implémentations logicielles de fonctionner : échanger des messages, diffuser des informations aux consommateurs, distribuer des données à travers les frontières géographiques, etc.

L'une des propriétés les plus puissantes d'un environnement d'architecture logicielle est sa capacité à traiter les produits logiciels comme des **entités intelligentes**, capables d'apprendre le comportement des consommateurs et de coopérer pour produire des solutions métier ou techniques pertinentes — agissant comme des décideurs dotés d'intelligence artificielle sans intervention humaine. Une autre propriété topologique majeure est la capacité à nouer des **relations sociales** formant des communautés intégrées d'implémentations logicielles.

Trois grands facteurs contribuent à ces propriétés topologiques :
1. **L'infrastructure physique traditionnelle** offerte par l'environnement de production hébergeant les systèmes (serveurs, équipements réseau).
2. **Les recherches et avancées scientifiques récentes** favorisant l'utilisation de systèmes matériels dédiés à l'intelligence artificielle (*AI hardware–based systems*)[^2].
3. **Les attributs de l'environnement d'architecture logicielle** conférés dès la phase de conception (*design-time*) par les architectes logiciels.

Les architectes logiciels doivent exploiter la puissance de la conception pour accroître l'intelligence opérationnelle de l'environnement, tirer parti de ses propriétés topologiques à l'exécution (*runtime*) pour soutenir la croissance métier, rendre les transactions plus intelligentes et efficaces, et faciliter une intégration solide entre applications, services et systèmes. Il leur incombe d'utiliser efficacement les forces de l'environnement pour instaurer une architecture équilibrée.

> [!important] Concept clé
> Un **espace topologique** (*topological space*) est un environnement d'architecture logicielle multidimensionnel et intégré, gouverné par ses attributs topologiques.

[^2]: Exemples de systèmes matériels pour l'IA : IBM Research (*Why we need analog AI hardware*, `https://research.ibm.com/blog/why-we-need-analog-AI-hardware`) et IEEE Xplore (`https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=9057570`).

---

## Aspects de déformation d'un environnement d'architecture logicielle multidimensionnel

Un environnement d'architecture logicielle évolue en permanence pour une multitude de raisons : transformation et innovation métier ou technologique, maintenance continue, intégration et déploiement continus (CI/CD), interactions entre implémentations, consommation de ressources de calcul, croissance des volumes de données et de transactions, et comportement global des logiciels.

> [!important] Concept clé
> L'environnement d'architecture logicielle 3D se **déforme** constamment en réponse à ces changements et activités. Lors de cette déformation, ses dimensions et sa topologie se modifient sous l'effet des demandes métier, des impératifs technologiques et des opérations logicielles.

Par exemple, une intégration inappropriée reposant excessivement sur un style d'architecture centralisé modifie les dimensions de l'environnement. De nombreuses autres pressions peuvent faire fléchir l'environnement sous le poids des forces qui s'exercent dans son espace.

> [!note] Illustration — Figure 6.3 : Espace topologique d'un environnement d'architecture logicielle
> La figure 6.3 représente l'environnement sous la forme d'une formation géométrique multidimensionnelle englobant des produits logiciels. L'impact de chaque implémentation sur l'environnement se matérialise par les **empreintes ou déformations** (*dents*) qu'elle imprime dans ses fondations.

---

## Effets d'intrication (*Entanglement Effects*) dans un environnement d'architecture logicielle

Dès que des applications, services ou systèmes sont déployés dans un environnement d'architecture logicielle, ils commencent à influencer son espace topologique. Les déformations qu'ils provoquent s'étendent bien au-delà de leur voisinage immédiat : non seulement ils consomment des ressources de calcul généralement limitées, mais ils peuvent aussi exercer une pression extrême sur les échanges de messages et le partage d'informations avec leurs pairs.

Ces défauts opérationnels à l'exécution résultent typiquement d'une conception inadaptée de l'intégration logicielle et des corrélations entre entités autonomes. L'échange de messages, la distribution de données et le partage d'informations affectent toujours les parties en interface ; il est donc critique de surveiller attentivement ces influences bidirectionnelles. Quelle que soit la distance qui sépare deux produits logiciels, ils demeurent constamment **intriqués** (*entangled*) dans une relation virtuelle ou physique qui influence leurs comportements.

> [!note] Illustration — Figure 6.4 : Représentation schématique des relations entre entités logicielles
> La figure 6.4 schématise l'interdépendance des entités logicielles au sein d'un environnement d'architecture logicielle.

Plus encore, l'effet d'intrication ne se limite pas aux produits logiciels entretenant un couplage étroit (lien logique ou physique). Même des entités logicielles qui ne sont ni intégrées ni directement dépendantes l'une de l'autre peuvent être affectées par la communauté des produits déployés dans le même environnement. Pourquoi ? Principalement à cause d'un espace de calcul mal conçu : défauts d'intégration et de configuration, absence d'outils intelligents de déploiement et de supervision, élasticité architecturale insuffisante et ressources de calcul inadaptées. Ces erreurs de conception exacerbent la compétition entre implémentations logicielles à l'exécution.

> [!important] Concept clé
> L'incapacité à évaluer et atténuer les contraintes opérationnelles d'un environnement d'architecture logicielle dans sa globalité coûte cher aux organisations. Négliger les conséquences d'un environnement mal conçu peut engendrer une catastrophe métier et technologique irréversible.

---

## Les forces de l'environnement d'architecture logicielle pilotent le comportement logiciel

Les principes et approches de conception logicielle — agencement des formations logicielles, patrons d'intégration (*integration patterns*), schémas d'échange d'informations — génèrent les forces qui régissent l'environnement d'exécution.

> [!important] Concept clé
> En termes simples, une **force d'architecture logicielle** (*software architecture force*) est une énergie, une puissance, une pression, une onde ou une poussée générée par les performances et le comportement d'un logiciel à l'exécution, capable d'influencer profondément les opérations au sein de l'environnement d'architecture logicielle.

Ces forces se manifestent lors des échanges de messages, des transactions métier, de la consommation de ressources de calcul et des autres activités d'exécution. Elles créent des pressions environnementales affectant la performance applicative, le partage d'informations ou la persistance des données. On distingue **quatre grandes catégories de forces** :

1. **Forces gravitationnelles (*Gravitational forces*)** : pouvoir architectural conféré à une implémentation logicielle centralisée (comme un *hub* ou un *middleware*) pour fournir des services réutilisables à des consommateurs.
2. **Forces concurrentes (*Competing forces*)** : force exercée par une implémentation logicielle pour survivre et rivaliser avec d'autres produits au sein de l'environnement.
3. **Forces harmonisantes (*Harmonizing forces*)** : force attribuée à un logiciel pour contrôler et coordonner les opérations dans l'environnement.
4. **Forces désharmonisantes (*Disharmonizing forces*)** : force qui nuit à l'harmonisation globale de l'environnement d'architecture logicielle.

L'intensité d'une force dépend principalement des bonnes pratiques, standards et politiques d'architecture de l'organisation, ainsi que des styles d'architecture, patrons d'architecture (*architecture patterns*) et patrons de conception (*design patterns*) retenus (voir le chapitre 9 sur les différences entre styles et patrons). Cette intensité est **mesurable** : consommation de données et de messages, temps de réponse des applications et systèmes, utilisation de la bande passante réseau, etc.

### Évaluation probabiliste des opérations et du comportement logiciels

Bien que l'intensité d'une force soit mesurable, cette évaluation réelle ne peut avoir lieu qu'**après le déploiement** du logiciel dans l'environnement. Les modèles prédictifs produits par les outils courants ne fournissent que des scénarios probables de comportement.

> [!important] Concept clé
> Les outils de modélisation prédictive reposent sur des algorithmes probabilistes qui ne peuvent pas prévoir avec exactitude comment une implémentation fonctionnera réellement dans un environnement d'architecture logicielle, ni anticiper le comportement quantique d'un espace de calcul ou l'influence d'une force sur son espace topologique.

### Forces positives et négatives de l'environnement d'architecture logicielle

Des forces **positives** et **négatives** coexistent au sein d'un environnement :
- Les **forces positives** visent à instaurer une **architecture équilibrée** (*balanced architecture*), c'est-à-dire un environnement dans lequel applications, systèmes et structures opèrent comme prévu, sans provoquer de pannes graves, d'interruptions d'échanges de messages ni de perturbations envers leurs pairs.
- Les **forces négatives** abondent en production et entravent la continuité opérationnelle : par exemple, la lutte entre applications pour accaparer la bande passante réseau suite à un mauvais usage des patrons d'intégration, ou la saturation d'une plateforme de *middleware* sous un volume excessif de transactions.

> [!important] Concept clé
> L'objectif ultime d'un architecte logiciel est de libérer des forces environnementales positives au service des solutions métier et technologiques. Sans ces énergies maîtrisées, les applications et systèmes ne pourraient fonctionner et l'environnement serait incapable de soutenir la stratégie de l'entreprise.

---

### Forces gravitationnelles de l'environnement d'architecture logicielle

Une **force gravitationnelle d'architecture logicielle** est un pouvoir privilégié, accordé par conception à une implémentation centralisée, qui lui permet d'intégrer et de connecter des produits logiciels distribués. Sa mission principale est de partager des informations et d'échanger des messages avec ses applications, services et systèmes consommateurs.

Tout style d'architecture s'appuyant sur un composant central pour relayer les échanges avec des consommateurs dépendants introduit une force gravitationnelle :
- Un *middleware* ou un *hub* de messagerie (comme dans le patron *hub-and-spoke*) exerce une force gravitationnelle en raison de sa relation de type un-à-plusieurs (*one-to-many*) avec ses consommateurs.
- Une application d'entreprise centrale (gestion des avantages sociaux des employés, référentiel clients, etc.) exerce également une force gravitationnelle du fait des liens étroits qu'elle entretient avec les consommateurs dépendant de ses services exclusifs.

> [!important] Concept clé
> Les implémentations centralisées — *Message-Oriented Middleware* (MOM), *hubs* de messages, intercepteurs, médiateurs, intermédiaires logiciels, passerelles (*gateways*), applications centrales et même équilibreurs de charge (*load balancers*) — possèdent toutes les propriétés d'une force gravitationnelle d'architecture logicielle.

> [!note] Illustration — Figure 6.5 : Impact de *hubs* logiciels centralisés sur un environnement d'architecture
> La figure 6.5 montre deux *hubs* logiciels (représentés par deux grandes sphères opposées) entourés chacun de cinq consommateurs dépendants. Les déformations que ces *hubs* impriment dans la géométrie de l'environnement montrent comment des entités centrales déforment l'ensemble du paysage d'exécution.

#### Les raisons d'octroyer un pouvoir gravitationnel aux implémentations logicielles

La centralisation naît d'une **nécessité de conception** (*design necessity*) guidée par les bonnes pratiques : favoriser la réutilisation logicielle, éliminer les redondances, réduire la duplication des processus métier, ou encore isoler et protéger les actifs logiciels (données ou applications) contre un accès direct des consommateurs.

En plaçant des intermédiaires (MOM, courtiers d'accès aux données, passerelles) à des emplacements centraux, les architectes leur confèrent des pouvoirs gravitationnels. Si la gestion d'un *hub* central réduit souvent les coûts de maintenance à l'exécution, elle n'est pas sans risques : un *hub* peut céder sous un afflux massif de demandes de données, et une infrastructure porteuse sous-dimensionnée entraîne rapidement une dégradation des performances.

#### Intensité d'une force gravitationnelle en architecture logicielle

Deux facteurs majeurs déterminent l'intensité d'une force gravitationnelle :
- **Le nombre de consommateurs** : plus le nombre d'applications et de services utilisant le *hub* central est élevé, plus sa force gravitationnelle est intense.
- **Le volume de données demandé** : la force gravitationnelle est proportionnelle à la taille et au volume des données sollicitées par les consommateurs.

#### Le coût des forces gravitationnelles déséquilibrées

Un *hub* central doté d'une force gravitationnelle excessive provoque des perturbations majeures des processus métier. Une force trop intense est **déséquilibrée** et doit être contrôlée et optimisée afin de préserver l'**équilibre de l'environnement** (*environment equilibrium*), état dans lequel la communauté des implémentations logicielles ne subit pas les effets négatifs d'un style d'architecture trop centralisé.

> [!important] Concept clé
> Les déformations imprimées par les *hubs* centralisés dans la géométrie d'un environnement d'architecture logicielle impactent directement la consommation de capacité de calcul et les performances globales.

Une architecture déséquilibrée libérant des forces gravitationnelles extrêmes entraîne trois conséquences graves :
- Une entité centralisée dotée d'une force gravitationnelle incontrôlée monopolise l'attention technique au détriment d'enjeux plus prioritaires.
- Le coût de maintenance de ces produits à forte intensité gravitationnelle finit par dépasser leurs bénéfices technologiques.
- Ces implémentations génèrent une complexité architecturale extrêmement difficile à maîtriser.

---

### Forces concurrentes de l'environnement d'architecture logicielle (*Competing Forces*)

Pour survivre dans un environnement d'architecture logicielle, applications et systèmes doivent bénéficier de **conditions satisfaisantes** leur permettant de délivrer des solutions efficaces sans être involontairement interrompus, bridés, ralentis ou arrêtés.

Les ressources de calcul (bande passante réseau, espace de stockage, mémoire, CPU) constituent une condition primordiale, mais ne représentent qu'un élément parmi d'autres : scalabilité adaptée, intégration efficace, élasticité architecturale, reprise après sinistre (*Disaster Recovery*, DR), haute disponibilité (*High Availability*, HA) et configurations adéquates sont tout aussi indispensables.

> [!important] Concept clé
> La communauté des produits logiciels doit constamment survivre dans un environnement où l'augmentation des besoins en ressources de calcul et l'excellence architecturale conditionnent directement leur capacité d'endurance.

#### L'environnement d'architecture logicielle : un espace de jeu de survie

Une compétition de survie — visible ou sous-jacente — oppose en permanence les implémentations déployées :
- **Les logiciels bien conçus** disposent des conditions techniques pour étendre leurs opérations : ils absorbent de forts volumes de transactions, montent en charge pour éviter les pannes serveur, subissent peu d'interruptions et perdent rarement de données. Ils gagnent le jeu de survie.
- **Les logiciels mal conçus** échouent : dégradation des performances, lenteur de réponse, incapacité à se remettre de cyberattaques, vulnérabilité extrême aux pics de transmission de données. Ils perdent le jeu de survie.

Ces deux catégories ne disposent pas des mêmes armes : les produits dotés de forces concurrentes plus puissantes captent davantage de ressources, tandis que les plus faibles succombent à la famine de ressources (*resource starvation*).

> [!important] Concept clé
> Dans un environnement d'architecture logicielle mal conçu, les ressources de calcul sont en quantité finie. Dans cet écosystème contraint, la compétition est remportée par les produits supérieurement conçus aux dépens des plus faibles. Selon la **théorie des jeux** (*zero-sum game*), les gains totaux de ressources sont exactement égaux aux pertes totales : la variation nette de la somme des ressources ou des capacités architecturales est toujours nulle.

#### Maintenir un équilibre pragmatique entre forces concurrentes

Les architectes doivent doter les produits logiciels de forces concurrentes proportionnées à leurs besoins opérationnels réels. Toutes les implémentations ne requièrent pas le même niveau de capacités architecturales : certaines consomment davantage de ressources ou traitent de plus gros volumes de données, tandis que d'autres répondent à un périmètre métier plus restreint.

Une approche pragmatique consiste à analyser soigneusement les exigences métier et les spécifications techniques, puis à allouer à chaque entité logicielle des capacités architecturales alignées sur sa criticité et les impératifs de l'environnement.

#### Atténuer le défi des forces concurrentes

Pour garantir la pérennité des logiciels et atténuer la rivalité des forces concurrentes, deux axes critiques doivent être traités :
- **Développement métier (*Business development*) — Répondre à la croissance métier incrémentale** : les applications métier consomment naturellement davantage d'espace topologique et de ressources à mesure que de nouveaux processus, modules, services ou couches applicatives sont ajoutés. Accompagner cette croissance métier réduit l'intensité des forces concurrentes et favorise l'équilibre.
- **Architecture agile (*Agile architecture*) — Activer l'élasticité de l'environnement** : l'**élasticité architecturale** (*architecture elasticity*) désigne la capacité d'un logiciel et de son environnement à s'adapter dynamiquement aux variations (à la hausse comme à la baisse) de la demande métier.

Quatre questions guident les décisions d'élasticité architecturale :
- Les implémentations logicielles sont-elles suffisamment dimensionnées (*scaled*) pour absorber une hausse soudaine des volumes de partage d'informations ?
- Sont-elles suffisamment faiblement couplées (*loosely coupled*) pour améliorer la réutilisation logicielle ?
- Les patrons d'intégration retenus favorisent-ils réellement une architecture équilibrée limitant la compétition pour les ressources ?
- L'environnement d'architecture logicielle est-il prêt à satisfaire les besoins de survie de ses implémentations ?

---

### Forces harmonisantes et désharmonisantes

Les produits logiciels déployés sont conçus pour résoudre des problèmes organisationnels en **collaborant**. Un déploiement et une intégration appropriés favorisent l'**harmonisation** en production, c'est-à-dire des relations entre produits logiciels n'introduisant aucun conflit d'opérations — à l'opposé des forces concurrentes qui s'affrontent pour survivre.

> [!important] Concept clé
> Un environnement d'architecture logicielle harmonisé regroupe des implémentations conçues pour produire des solutions synergiques sans que leurs puissances ne s'annulent mutuellement. Le rôle de l'architecte est de bâtir un écosystème solide et équilibré garantissant la continuité des opérations.

À l'inverse, les **forces désharmonisantes** perturbent l'exécution ordonnée des transactions métier, dégradent les performances applicatives et entravent l'interopérabilité. Les architectes doivent évaluer leur impact afin de réduire les conflits de forces dans l'environnement.

#### Principales propriétés des forces harmonisantes

L'architecture logicielle ne se limite pas à la conception interne des applications : une large part consiste à façonner un environnement où les implémentations coexistent, coopèrent et partagent des informations selon des règles d'intégration communes. Dès qu'un produit déroge à cette responsabilité collective, l'environnement perd sa capacité à résoudre efficacement les défis métier.

La coordination, l'ordonnancement et la priorisation des échanges de messages constituent les propriétés clés de l'harmonisation. Un *Enterprise Service Bus* (ESB), par exemple, ne sert pas seulement à connecter des applications dispersées : il coordonne, priorise et planifie leurs échanges. Sans ces mécanismes, le chaos s'installe rapidement.

**Tableau 6.1 : Propriétés des principales forces harmonisantes d'un environnement d'architecture logicielle**

| Propriété de conception (*Design Property*) | Fonctionnalité |
| --- | --- |
| **Priorisation (*Prioritization*)** | Classement des processus métier et techniques critiques selon leur niveau de criticité. |
| **Orchestration (*Orchestration*)** | Coordination centralisée des échanges de messages entre producteurs et consommateurs de services. |
| **Chorégraphie (*Choreography*)** | Acheminement des messages selon des routes prédéfinies sans contrôle par une force d'orchestration centrale (comme un *hub*). |
| **Synchronisation de messages (*Message synchronization*)**[^3] | Coordination d'événements ou de processus devant se dérouler simultanément. |
| **Courtage de messages (*Message brokering*)** | Interception de messages conçue pour isoler et protéger les référentiels de données et applications contre un accès direct des consommateurs. |
| **Facilitation de la collaboration (*Collaboration enablement*)** | Promotion d'une intégration, d'interactions et de partenariats adéquats entre produits logiciels. |
| **Application de contrôles de sécurité (*Application of security controls*)** | Mise en œuvre de contrôles visant à réduire les vulnérabilités et à préserver l'harmonisation contre les cyberattaques. |
| **Agrégation de données (*Data aggregation*)** | Agrégation et exploitation (*mining*) de données au service des applications. |
| **Accessibilité des données (*Data accessibility*)** | Ouverture de l'accès aux données via des API, des interfaces et des adaptateurs. |
| **Réutilisabilité logicielle (*Software reusability*)** | Facilitation de la réutilisation et élimination des redondances de produits, services et processus. |
| **Centralisation des services (*Service centralization*)** | Conception de styles d'architecture centrés sur des *hubs* interceptant les messages et échangeant les données avec les consommateurs. |
| **Intégration de sources de données (*Integrating data source*)** | Combinaison d'informations issues de sources et référentiels de données dispersés. |
| **Intégration de technologies (*Integration of technologies*)** | Combinaison de technologies complémentaires pour renforcer les solutions métier et techniques. |
| **Parallélisme (*Parallelism*)** | Exécution de processus asynchrones permettant des opérations de service simultanées. |
| **Élasticité (*Elasticity*)** | Mobilisation de capacités architecturales pour répondre à l'évolution des exigences métier et des implémentations. |
| **Approche pilotée par contrat (*Contract-driven*)** | Partage d'informations et échange de données conformes à des accords de niveau de service (*Service-Level Agreements*, SLA). |
| **Facilitation de l'interopérabilité (*Interoperability enablement*)** | Capacité pour des implémentations autonomes et des environnements hétérogènes de communiquer et d'échanger des informations. |

[^3]: Contrairement à la *synchronisation de messages*, la *synchronisation d'environnement* (abordée dans le Cas d'usage V) concerne l'harmonisation de l'environnement d'architecture logicielle dans son ensemble.

#### Principales propriétés des forces désharmonisantes

L'absence de stratégie d'architecture et le manque de contrôle opérationnel conduisent à un écosystème désharmonisé, dominé par des forces négatives génératrices de chaos topologique. Cela se traduit par des interruptions de processus métier, des chutes de performance, des échecs de transactions et une rigidité face aux variations de charge.

Une architecture déséquilibrée dictée par des **nécessités tactiques** — c'est-à-dire des choix court-termistes dépourvus de planification stratégique — finit inévitablement par vaciller. De même, les décisions de conception extrêmes (distribution radicale, fédération excessive sur de vastes territoires, redondance applicative, manque d'interopérabilité technique) constituent les principaux facteurs de désordre.

**Tableau 6.2 : Propriétés des forces désharmonisantes d'un environnement d'architecture logicielle**

| Propriété de conception (*Design Property*) | Impact sur l'environnement |
| --- | --- |
| **Isolement extrême (*Extreme isolation*)** | Produits logiciels isolés faute d'interfaces ou d'adaptateurs adéquats pour communiquer avec leurs consommateurs. |
| **Distribution logicielle radicale (*Radical software distribution*)** | Implémentations déployées dans des zones géographiques très éloignées sans mécanismes de contrôle garantissant l'intégrité des données et des performances acceptables. |
| **Fédération logicielle excessive (*Excessive software federation*)** | Fédération démesurée de produits logiciels dépourvus de capacités d'interopérabilité technique ou métier adaptées. |
| **Redondance et duplication (*Redundancy and duplication*)** | Redondance d'implémentations et duplication de fonctionnalités métier compromettant la réutilisation logicielle. |
| **Décentralisation (*Decentralization*)** | Architecture logicielle décentralisée avec un contrôle minimal sur la coordination des échanges d'informations. |
| **Distribution extrême des données (*Extreme data distribution*)** | Dispersion de l'information sur de vastes zones géographiques sans souci de maintenir des sources de données faisant autorité (*authoritative data sources*). |
| **Structure monolithique (*Monolithic structure*)** | Couplage fort des produits logiciels limitant l'agilité architecturale et la réutilisation. |
| **Opérations asynchrones / sérielles (*Asynchronous operations*)** | Mode d'exécution sériel dans lequel les opérations sont traitées une par une, la suivante ne démarrant qu'à l'achèvement de la précédente *(note : l'auteur emploie ici le terme pour désigner l'absence de parallélisme effectif)*. |
| **Faible disponibilité (*Low availability*)** | Environnement dépourvu de mécanismes de redondance permettant d'éviter les interruptions de service. |
| **Incompatibilité technologique (*Technological incompatibility*)** | Environnement de production ne prenant pas en charge les technologies standard nécessaires à une intégration et une collaboration efficaces. |

---

## Encodage génétique d'un environnement d'architecture logicielle (*Genetic Encoding*)

Il est frappant de constater que de nombreuses organisations sont incapables de **reconstruire** leur environnement d'architecture logicielle après un sinistre majeur (cyberattaque, inondation, incendie, panne irrécupérable) mettant l'écosystème d'exécution hors d'état de fonctionner pendant de longues périodes. Certes, la plupart des environnements disposent de sites de reprise après sinistre (*Disaster Recovery*, DR) offrant une redondance opérationnelle temporaire, mais ces dispositifs ne permettent généralement ni de restaurer fidèlement la version originale complète de l'écosystème, ni de remplacer durablement l'environnement nominal.

### Difficultés de restructuration d'un environnement d'architecture logicielle

L'incapacité à répliquer exactement la configuration originale (*original setting*) d'un environnement hors service constitue un risque majeur pour toute organisation ne pouvant tolérer des interruptions prolongées. Par « configuration originale », on n'entend pas seulement la restauration d'images de serveurs isolés ou de paramètres réseau, mais le **réassemblage complet** d'un environnement piloté par ses stratégies d'architecture, modèles de conception, patrons d'intégration et styles d'architecture. Malgré les outils d'automatisation et de scripting existants, cette reconstruction intégrale reste ardue. Il faut donc capturer et encoder les attributs de conception holistiques de l'environnement afin de pouvoir restaurer intégralement les caractéristiques originelles des applications, des systèmes et des données.

### Encoder un environnement d'architecture logicielle

En raison de la complexité croissante des environnements d'exécution, l'encodage de l'espace topologique doit être stocké **à l'extérieur** de l'environnement lui-même, dans un emplacement distant et sécurisé. Cette information encodée doit s'apparenter à une image tridimensionnelle reproduisant l'espace topologique et l'ensemble de ses composants : produits logiciels, configurations système, patrons d'intégration, styles d'architecture, relations inter-applicatives, données, etc. En somme, elle joue le rôle d'un **hologramme**[^4] contenant le code génétique de l'écosystème.

> [!important] Concept clé
> Cet hologramme constitue le **code génétique faisant autorité** d'un environnement d'architecture logicielle. Pour reconstruire la configuration d'origine, il suffit de décoder l'hologramme afin d'en restituer toutes les dimensions topologiques.

[^4]: L'analogie de l'hologramme s'inspire des travaux de physique théorique de Gerard 't Hooft (`arxiv.org/pdf/gr-qc/9310026.pdf`) et Leonard Susskind (`arxiv.org/pdf/hep-th/9409089.pdf`).

---

## Influences sur les objectifs sociaux, comportementaux et métier

La transformation incessante d'un environnement d'architecture logicielle a des répercussions profondes sur le **comportement social** des utilisateurs. Les modifications apportées aux interfaces utilisateur, patrons d'intégration, relations entre produits, infrastructures, structures de données, modèles de sécurité et protocoles changent la façon dont les collaborateurs communiquent avec leurs collègues, clients et fournisseurs, ainsi que la manière dont ils recherchent et partagent l'information.

L'architecture logicielle étant à l'épicentre de ces évolutions, l'accompagnement par la formation des utilisateurs et l'octroi d'une période d'adoption sont indispensables. Par ailleurs, des changements radicaux et brutaux peuvent gravement entraver les opérations et les objectifs métier. La règle d'or consiste donc à privilégier une **transformation graduelle**, appuyée sur une planification stratégique à long terme afin de limiter les risques pour la continuité d'activité.

---

## Cycle de vie de construction d'un environnement d'architecture logicielle

Le processus de construction d'un environnement d'architecture logicielle n'est réellement efficace que si l'architecte procède par **itérations successives** pour atteindre une **construction optimale** (*optimal software architecture construction*), c'est-à-dire une solution caractérisée par des attributs équilibrés et non extrêmes.

Prenons l'exemple du couplage :
- Une conception **excessivement couplée** (*tightly coupled*) produit un logiciel trop rigide pour évoluer rapidement et être maintenu facilement.
- Une conception **extrêmement faiblement couplée** (*loosely coupled*) génère un écosystème difficile à administrer, superviser et supporter.

L'architecture optimale réside dans le compromis le plus avantageux entre ces deux extrêmes.

> [!important] Concept clé
> Le cycle de vie de construction d'un environnement d'architecture logicielle repose sur des activités de conception itératives visant à obtenir une composition architecturale optimale, capable de répondre aux problèmes organisationnels complexes par des solutions d'intégration efficaces.

> [!note] Illustration — Figure 6.6 : Exemple de cycle de vie de construction d'un environnement d'architecture
> La figure 6.6 schématise une boucle itérative d'activités de conception permettant de converger vers un juste milieu entre deux attributs radicaux à l'échelle de l'environnement global : le couplage fort extrême et le couplage faible extrême. Une fois ce point d'équilibre atteint, le processus de construction se conclut.

### Processus de construction d'un environnement d'architecture logicielle

Tout processus itératif de construction doit s'appuyer sur une conception progressive et pragmatique pour éviter les approches extrêmes et instaurer un véritable équilibre architectural.

> [!important] Concept clé
> La construction d'un environnement d'architecture logicielle doit être guidée par des approches pragmatiques promouvant l'équilibre architectural. Cette symétrie doit être maintenue et protégée tout au long du cycle de vie : conception, développement, déploiement et intégration.

### Créer un tableau d'équilibre de construction (*Construction Balance Table*)

Avant de démarrer la construction de l'environnement, il est fortement recommandé de dresser un **tableau d'équilibre** recensant les paires d'attributs extrêmes à équilibrer à partir des spécifications techniques du projet, accompagnées des activités de conception permettant d'atteindre le juste milieu.

**Tableau 6.3 : Exemple de tableau d'équilibre de construction d'une architecture logicielle**

| Attribut de conception I | Attribut de conception II | Activités de conception logicielle |
| --- | --- | --- |
| **Couplage fort (*Tightly coupled*)** | **Couplage faible (*Loosely coupled*)** | Trouver le juste milieu entre ces deux extrêmes de couplage au sein de l'environnement. |
| **Composants à granularité fine (*Fine-grained*)** | **Composants à granularité grossière (*Coarse-grained*)** | Maintenir une symétrie architecturale entre composants fins et composants grossiers dans la solution. |
| **Extrêmement en couches (*Extremely layered*)** | **Plat (*Flat*)** | Éviter les empilements trop profonds tout en évitant les structures plates lorsque la conception requiert une architecture en couches. |
| **Trop fédéré (*Too federated*)** | **Isolé (*Isolated*)** | Concevoir un compromis évitant une fédération ingérable sans tomber dans l'isolement qui freine la réutilisation et le partage d'informations. |
| **Sécurité excessive (*Tightly secured*)** | **Sécurité légère (*Lightly secured*)** | Éviter le sur-verrouillage source de blocages opérationnels, tout en déployant un niveau raisonnable de contrôles de sécurité pour protéger les implémentations vulnérables. |
| **Environnement fortement intégré (*Tightly integrated*)** | **Environnement faiblement intégré (*Loosely integrated*)** | Éviter la multiplication excessive d'interfaces, adaptateurs, *middlewares* et passerelles, tout en évitant une sous-intégration qui nuit à la réutilisation et au partage de données. |
| **Trop de relations (*Too many relationships*)** | **Trop peu de relations (*Too few relationships*)** | Supprimer les relations inutiles ou redondantes tout en établissant un nombre raisonnable de liens pour assurer un échange de données efficace. |

Les propriétés à équilibrer varient d'un plan d'architecture à l'autre : chaque environnement de déploiement, système et application possède ses propres contraintes, styles d'architecture et patrons de conception. L'équilibre doit donc toujours découler d'une analyse minutieuse du contexte réel.

### Activités de conception pour la construction d'un environnement d'architecture logicielle

Atteindre une construction optimale exige des séquences répétitives d'activités de conception et de compromis architecturaux (*trade-offs*). Pour façonner un environnement d'architecture logicielle (et, le cas échéant, manipuler ses structures logicielles), l'architecte dispose de **10 activités de conception** regroupées en **5 paires complémentaires** (illustrées à la figure 6.7) :

1. **Composition (*Composition*)** : consolider, unifier, augmenter et agréger des architectures logicielles afin d'élargir le périmètre des solutions métier et technologiques.
2. **Décomposition (*Decomposition*)** : découper un environnement d'architecture en sous-architectures afin d'optimiser son périmètre, ses fonctionnalités et ses capacités.
3. **Intégration (*Integration*)** : établir des relations entre actifs logiciels déployés, favoriser la réutilisation, et distribuer ou fédérer les implémentations.
4. **Désintégration (*Disintegration*)** : réduire la complexité architecturale, consolider les actifs, restreindre l'étendue de la distribution et unifier des produits logiciels.
5. **Centralisation (*Centralization*)** : octroyer des forces gravitationnelles à des implémentations, réduire la redondance fonctionnelle, standardiser les technologies et consolider les intermédiaires logiciels.
6. **Décentralisation (*Decentralization*)** : réduire l'intensité des forces gravitationnelles, favoriser le couplage faible et optimiser la distribution et la fédération des implémentations.
7. **Élasticité (*Elasticity*)** : concevoir des systèmes agiles, fournir des ressources de calcul adéquates, améliorer réutilisation et performances, et renforcer l'agilité pour atténuer les forces concurrentes.
8. **Inélasticité (*Inelasticity*)** : ajuster finement le niveau d'élasticité, optimiser la consommation de ressources et supprimer les mécanismes superflus de *clustering* et de scalabilité.
9. **Synchronisation (*Synchronization*)** : renforcer l'harmonie de l'environnement et coordonner, chorégraphier et orchestrer efficacement les opérations à l'exécution.
10. **Désynchronisation (*Desynchronization*)** : ajuster finement le contrôle des opérations et transactions, et assouplir les politiques organisationnelles qui pèsent excessivement sur les performances en production.

Les cinq cas d'usage qui suivent détaillent chacune de ces paires d'activités :
- **Cas d'usage I** : Composition et décomposition
- **Cas d'usage II** : Intégration et désintégration
- **Cas d'usage III** : Centralisation et décentralisation
- **Cas d'usage IV** : Élasticité et inélasticité
- **Cas d'usage V** : Synchronisation et désynchronisation

---

## Cas d'usage I : activités de composition et de décomposition

Les activités de **composition** et de **décomposition** sont les tâches de construction d'environnement les plus courantes : elles permettent aux architectes de façonner les capacités architecturales et le périmètre des solutions métier et technologiques. Bien qu'elles impliquent la manipulation de structures logicielles, l'accent porte ici sur leur influence sur l'environnement hôte — en particulier sur la distribution et la fédération des architectures — plutôt que sur la modification des structures internes individuelles (traitée au chapitre 7).

- **Composition d'environnement** : agencer et combiner des architectures logicielles pour élargir, optimiser ou consolider le périmètre de solutions face à un éventail plus large de problèmes, en unifiant les capacités et en mobilisant la puissance de calcul de l'environnement. Quatre méthodes clés : **unification**, **augmentation**, **consolidation** et **agrégation**.
- **Décomposition d'environnement** : découper des architectures logicielles en sous-architectures afin de réduire ou retirer certaines capacités ou propriétés, produisant des sous-ensembles d'architectures distribuées. Quatre méthodes clés : **séparation**, **détachement**, **découplage** (*decoupling*, mentionné aussi sous *decompiling* dans le texte introductif) et **isolation** (*insulating*).

### Phase de conception vs phase d'exécution (*Design-Time vs. Runtime*)

Trop souvent, la composition et la décomposition ont lieu bien après la fin du développement, directement en production (*runtime*) — une démarche post-conception qui entre fréquemment en conflit avec la stratégie d'architecture. Le moment idéal pour mener ces activités est la **phase de conception (*design-time*)**, et non l'exécution :
- Le coût d'une modification en phase de conception est nettement inférieur à celui d'une intervention sur un environnement vivant.
- En phase de conception, on manipule des plans (*blueprints*) sans aucun risque pour la production, alors qu'en exécution toute modification menace la continuité d'activité, l'intégration et l'intégrité des données.

### Méthodes de composition et de décomposition

Les méthodes choisies dépendent des attributs architecturaux à faire évoluer (réutilisation, couplage, distribution, fédération). Par exemple, pour accroître la réutilisation ou démanteler une architecture monolithique trop couplée, on privilégie la **décomposition** en sous-architectures ; pour éliminer des redondances, on recourt à la **composition**. Toute transformation de cet ordre doit s'accompagner d'analyses rigoureuses et de preuves de concept (*Proof of Concept*, PoC).

**Tableau 6.4 : Méthodes de composition et de décomposition d'un environnement d'architecture logicielle**

| Activité de conception | Méthode | Tâche |
| --- | --- | --- |
| **Composition** | **Unification (*Unifying*)** | Créer une architecture unifiée en combinant deux architectures ou plus, en fusionnant leurs attributs et fonctionnalités pour élargir le périmètre de solution. |
| **Composition** | **Augmentation (*Augmenting*)** | Assembler deux architectures ou plus afin de tirer parti de leurs capacités mutuelles sans modifier ni fusionner leurs attributs ou fonctionnalités. |
| **Composition** | **Consolidation (*Consolidating*)** | Consolider des architectures logicielles en supprimant les capacités métier ou techniques redondantes. |
| **Composition** | **Agrégation (*Aggregating*)** | Élargir le périmètre métier et technique d'une architecture existante en agrégeant les capacités d'autres architectures uniquement par le biais d'interfaces. |
| **Décomposition** | **Séparation (*Separating*)** | Découper une architecture logicielle en sous-architectures indépendantes dotées chacune d'attributs et de fonctionnalités propres. |
| **Décomposition** | **Détachement (*Detaching*)** | Dissocier deux architectures liées ou plus sans modifier aucun de leurs attributs. |
| **Décomposition** | **Découplage (*Decoupling*)** | Accroître l'autonomie d'une architecture en réduisant ses dépendances (diminution des interfaces et des échanges de données). |
| **Décomposition** | **Isolation (*Insulating*)** | Isoler une architecture logicielle en réduisant ses capacités architecturales et son périmètre de solution. |

### Aperçu du processus de composition et de décomposition

> [!note] Illustration — Figure 6.8 : Exemple d'activités de composition et de décomposition
> La figure 6.8 illustre trois états de conception (A, B et C) et deux sens de parcours :
> - **État A (Conception déficiente)** : architecture monolithique fortement couplée couvrant un large périmètre métier/technique, candidate à la décomposition pour améliorer la réutilisation.
> - **État B (Conception optimale)** : construction d'architecture optimale obtenue par décomposition depuis l'état A ou par composition depuis l'état C.
> - **État C (Conception déficiente)** : environnement excessivement décomposé, générateur de coûts de maintenance et de défis opérationnels (résultant de deux étapes de décomposition depuis A via B).
> - **Direction A → B → C** : décomposition en deux étapes.
> - **Direction C → B → A** : composition en deux étapes.

---

## Cas d'usage II : activités d'intégration et de désintégration

L'intégration logicielle répond toujours à des impératifs métier et technologiques visant à améliorer le partage d'informations, la réutilisation, les performances et l'efficacité. Elle nécessite une stratégie définissant comment « relier les points » (*connecting the dots*) pour diffuser l'information à moindre coût et distribuer efficacement les actifs logiciels, tout en réduisant la redondance et en maîtrisant la complexité technologique.

> [!important] Concept clé
> Une intégration efficace doit instaurer un environnement de déploiement équilibré, porté par une architecture logicielle symétrique.

L'objectif est d'atteindre l'équilibre entre « trop d'intégration » (foisonnement ingérable d'interfaces et de relations) et « trop peu d'intégration » (silos nuisant à la réutilisation). L'architecte s'appuie sur deux outils complémentaires :
- **L'intégration** pour connecter les actifs logiciels.
- **La désintégration** pour optimiser les relations existantes et modérer la distribution et la fédération des applications et systèmes.

### Quand appliquer l'intégration et la désintégration

Ces activités doivent débuter dès la **phase d'initialisation (*inception*)** du cycle de vie produit — afin de laisser le temps de mener des PoC et de valider les plans d'architecture — puis se **poursuivre jusqu'à l'exécution (*runtime*)** (déploiement, intégration et maintenance), moment clé pour valider les stratégies d'intégration face aux performances réelles.

### Méthodes d'intégration et de désintégration

Avant de concevoir l'intégration, l'architecte doit répondre à quatre questions directrices :
- Quel est l'objectif poursuivi ?
- La solution de conception satisfait-elle les exigences métier ou techniques ?
- Quelles méthodes d'intégration et de désintégration conviennent le mieux ?
- Quels patrons d'intégration offrent la solution la plus efficace tout en respectant les contraintes de l'environnement ?

**Tableau 6.5 : Méthodes d'intégration et de désintégration**

| Activité de conception | Méthode | Tâche |
| --- | --- | --- |
| **Intégration** | **Établissement de relations logicielles** | Former des relations un-à-un, plusieurs-à-plusieurs, un-à-plusieurs ou plusieurs-à-un entre implémentations logicielles. |
| **Intégration** | **Réutilisation (*Reuse*)** | Ouvrir l'accès aux informations et processus via des mécanismes de connectivité (API, adaptateurs, connecteurs). |
| **Intégration** | **Distribution et fédération** | Étendre la portée de l'architecture logicielle à d'autres entités organisationnelles (lignes métier, implantations géographiques). |
| **Intégration** | **Promotion de l'interopérabilité** | Permettre à des environnements hétérogènes de communiquer et d'échanger des données. |
| **Intégration** | **Liaison contractuelle (*Binding*)** | Établir des contrats exclusifs entre actifs logiciels. |
| **Désintégration** | **Optimisation des relations logicielles** | Supprimer ou consolider les relations, interfaces, adaptateurs, passerelles, *middlewares* ou autres intermédiaires superflus. |
| **Désintégration** | **Optimisation des charges d'information** | Réduire les charges de données (*data workloads*) et les volumes de transactions. |
| **Désintégration** | **Réduction du périmètre de distribution et de fédération** | Restreindre l'étendue géographique et organisationnelle de la distribution et de la fédération. |
| **Désintégration** | **Assouplissement des liaisons (*Relaxation of software binding*)** | Diminuer le nombre de contrats entre implémentations au sein de l'environnement. |

### Aperçu du processus d'intégration et de désintégration

Le processus est plus efficace lorsqu'il est **bidirectionnel** et itératif afin d'aboutir à un paysage symétrique assurant stabilité et continuité d'activité.

> [!note] Illustration — Figure 6.9 : Exemple d'activités d'intégration et de désintégration
> - **État A (Conception déficiente)** : maillage excessivement intégré (*mesh*) composé de relations point-à-point complexes, coûteuses à maintenir et risquées pour les opérations.
> - **État B (Conception optimale)** : état équilibré atteint par désintégration depuis l'état A ou par intégration depuis l'état C.
> - **État C (Conception déficiente)** : intégration trop faible compromettant la réutilisation logicielle et le partage d'informations.
> - **Direction A → B → C** : désintégration en deux étapes.
> - **Direction C → B → A** : intégration en deux étapes.

---

## Cas d'usage III : activités de centralisation et de décentralisation

Les activités de **centralisation** et de **décentralisation** déterminent l'**agencement** (*arrangement*) des actifs logiciels dans l'espace de calcul multidimensionnel, c'est-à-dire le degré de proximité ou d'indépendance entre consommateurs et services :
- Dans un **environnement centralisé**, les consommateurs échangent avec les fournisseurs via des *hubs* (*middleware*, passerelles, points d'accès aux données). Plus les consommateurs sont nombreux autour d'un *hub*, plus sa force gravitationnelle est élevée.
- Dans un **environnement décentralisé**, les *hubs* centraux n'exercent pas de force gravitationnelle forte : ils n'interceptent pas un grand volume de messages et ne sont pas liés à un nombre excessif de consommateurs.

> [!important] Concept clé
> Les architectes utilisent la centralisation et la décentralisation pour ajuster finement les forces gravitationnelles des entités logicielles afin d'équilibrer l'environnement d'architecture logicielle.

### Quand employer la centralisation et la décentralisation

La centralisation ou la décentralisation relèvent rarement des directions métier (concentrées sur la stratégie, les exigences et l'architecture métier) : ces décisions reviennent aux organisations IT responsables de la conception, du développement, des tests, du déploiement et de l'intégration.

Ces choix doivent impérativement intervenir **le plus tôt possible** dans le cycle de vie, lors des phases de **planification** et de **conception**. Modifier une intégration existante en production ou en cours de développement s'avère coûteux et perturbateur, car toute retouche sur des actifs symbiotiques impose d'importants efforts d'analyse et de tests pour préserver la continuité d'activité.

### Méthodes de centralisation et de décentralisation

**Tableau 6.6 : Méthodes de centralisation et de décentralisation**

| Activité de conception | Méthode | Tâche |
| --- | --- | --- |
| **Centralisation** | **Regroupement de consommateurs (*Consumer grouping*)** | Regrouper les consommateurs selon leurs intérêts communs en matière de services. |
| **Centralisation** | **Réutilisation logicielle (*Software reuse*)** | Promouvoir la réutilisation en éliminant la redondance fonctionnelle et en consolidant les fournisseurs de services. |
| **Centralisation** | **Consolidation des intermédiaires logiciels** | Réduire le nombre de *hubs* logiciels dans l'environnement d'architecture. |
| **Centralisation** | **Augmentation des forces gravitationnelles** | Accroître l'accès des consommateurs aux *hubs* logiciels centraux. |
| **Décentralisation** | **Fédération (*Federation*)** | Transformer une architecture centralisée en un style de distribution fédéré. |
| **Décentralisation** | **Augmentation des déploiements d'intermédiaires** | Multiplier le nombre d'intermédiaires logiciels dans l'écosystème. |
| **Décentralisation** | **Diminution des forces gravitationnelles** | Réduire le nombre de consommateurs rattachés aux *hubs* existants. |
| **Décentralisation** | **Extension du périmètre de distribution** | Étendre la portée des services métier vers des implantations géographiques distantes. |

### Aperçu du processus de centralisation et de décentralisation

> [!note] Illustration — Figure 6.10 : Cycle de vie des activités de centralisation et de décentralisation
> - **État A (Conception déficiente)** : centralisation radicale dotée d'une force gravitationnelle extrême affectant de larges pans de la production, avec des risques élevés sur les performances et les temps de réponse du *hub* central.
> - **État B (Conception optimale)** : symétrie architecturale et compromis équilibré entre les deux extrêmes A et C.
> - **État C (Conception déficiente)** : décentralisation excessive dépourvue de force gravitationnelle suffisante, peu pratique car elle n'encourage ni la réutilisation ni la consolidation fonctionnelle.
> - **Direction A → B → C** : deux étapes de décentralisation.
> - **Direction C → B → A** : deux étapes de centralisation.

---

## Cas d'usage IV : activités d'élasticité et d'inélasticité

L'**élasticité** est l'un des attributs les plus déterminants pour la survie d'un logiciel dans son environnement déployé. Non seulement l'implémentation doit être suffisamment agile pour résister à la compétition en production, mais l'environnement hôte lui-même doit offrir des conditions propices.

> [!note] Remarque importante
> Ce ne sont pas uniquement les choix de conception applicative qui permettent à un logiciel de prospérer dans l'écosystème de production : l'environnement d'hébergement doit également être assez agile pour soutenir la croissance métier et la transformation technologique.

L'agilité repose sur l'allocation incrémentale de ressources de calcul à la demande (bande passante, mémoire, stockage), complétée par une configuration adéquate, l'intégration, la scalabilité, le *clustering*, la haute disponibilité (HA), la reprise après sinistre (DR), l'équilibrage de charge (*load balancing*) et des styles/patrons d'architecture appropriés.

> [!note] Rôle des outils d'élasticité et d'inélasticité
> Les architectes mobilisent ces deux activités pour équilibrer l'environnement, limiter l'impact négatif des forces concurrentes en production et accroître le taux de survie des implémentations.

### Quand employer l'élasticité et l'inélasticité

Bien que l'élasticité se concrétise principalement lors du déploiement, de la configuration et de l'intégration en production, elle doit être **construite incrémentalement tout au long du cycle de vie** :
- En **conception** : *clustering*, gestion d'instances, scalabilité et patrons d'architecture.
- En **déploiement, configuration et intégration** : équilibrage de charge des messages, basculement automatique (*failover*) et haute disponibilité.
- À **chaque phase** : des tests d'agilité doivent évaluer la robustesse du logiciel et l'aptitude de l'environnement hôte à absorber la charge de données, les transactions et les échanges.

### Méthodes d'élasticité et d'inélasticité

Les méthodes d'**inélasticité** ne visent pas à dégrader les performances, mais à consolider ou supprimer les mécanismes d'élasticité superflus afin de réduire une complexité architecturale inutile et d'ajuster finement l'équilibre.

**Tableau 6.7 : Principales méthodes d'élasticité et d'inélasticité**

| Activité de conception | Méthode | Tâche |
| --- | --- | --- |
| **Élasticité** | **Renforcement de la scalabilité (*Boosting scalability*)** | Augmenter les instances de mise à l'échelle horizontale et verticale. |
| **Élasticité** | **Accroissement des capacités de *clustering*** | Ajouter des serveurs ou nœuds pour exécuter les tâches logicielles en parallèle. |
| **Élasticité** | **Ajout de technologies d'équilibrage de charge et de *failover*** | Augmenter le nombre d'équilibreurs de charge et de dispositifs de basculement. |
| **Élasticité** | **Renforcement de la haute disponibilité** | Étendre les sites de haute disponibilité de l'environnement. |
| **Inélasticité** | **Limitation de la haute disponibilité** | Réduire le nombre de sites de haute disponibilité de l'environnement. |
| **Inélasticité** | **Réduction des *clusters*** | Optimiser le nombre de machines ou nœuds pour diminuer le parallélisme superflu. |
| **Inélasticité** | **Réduction des mécanismes d'équilibrage de charge et de *failover*** | Limiter le nombre d'équilibreurs de charge et de dispositifs de basculement. |
| **Inélasticité** | **Réduction de la scalabilité** | Diminuer le nombre d'instances de mise à l'échelle horizontale et verticale. |

### Aperçu du processus d'élasticité et d'inélasticité

> [!note] Illustration — Figure 6.11 : Cycle de vie des activités d'élasticité et d'inélasticité
> - **État A (Conception déficiente)** : mécanismes d'élasticité excessifs et injustifiés (sur-dimensionnement de scalabilité ou de *clusters*).
> - **État B (Conception optimale)** : compromis équilibré offrant une agilité suffisante pour survivre et rivaliser efficacement (obtenu par élasticité depuis C ou inélasticité depuis A).
> - **État C (Conception déficiente)** : environnement rigide et non dimensionné (instance unique incapable de supporter la charge de messages en production).
> - **Direction A → B → C** : activité d'inélasticité.
> - **Direction C → B → A** : activité d'élasticité.

---

## Cas d'usage V : activités de synchronisation et de désynchronisation

Alors que la centralisation/décentralisation (Cas d'usage III) régit la distribution spatiale des actifs, la **synchronisation** et la **désynchronisation d'environnement** servent à piloter le **niveau d'harmonie des opérations** — c'est-à-dire la manière dont messages et données sont échangés, contrôlés, gérés et diffusés sur le réseau.

Ici encore, l'excès est nuisible : trop d'orchestration ou de chorégraphie peut ralentir les transactions métier, et une élasticité superflue ne garantit pas l'harmonie. À l'inverse, l'isolement extrême, la fédération excessive ou la décentralisation radicale désharmonisent l'environnement et compromettent les temps de réponse et la continuité d'activité.

> [!note] Rôle de la synchronisation et de la désynchronisation
> Ces deux activités permettent d'ajuster finement les forces harmonisantes à l'exécution afin que l'équilibre opérationnel soutienne la stabilité métier et technologique.

### Quand employer la synchronisation et la désynchronisation

Face aux multiples consommateurs, fournisseurs de services et partenariats formés dynamiquement sur le réseau, une simple stratégie de communication ne suffit pas. Il faut porter une attention soutenue au **comportement logiciel** (réponse aux requêtes, interactions entre pairs, échanges d'informations) à **chaque étape du cycle de vie** : planification, conception, développement, tests, déploiement et intégration. Bien que ces propriétés soient souvent invisibles, du temps de test spécifique doit leur être consacré pour garantir l'harmonie et la stabilité opérationnelle.

### Méthodes de synchronisation et de désynchronisation

**Tableau 6.8 : Principales méthodes de synchronisation et de désynchronisation d'environnement**

| Activité de conception | Méthode | Tâche |
| --- | --- | --- |
| **Synchronisation d'environnement** | **Harmonisation des messages** | Appliquer des mécanismes de coordination et de contrôle : orchestration, chorégraphie, synchronisation de messages et priorisation. |
| **Synchronisation d'environnement** | **Parallélisme des processus** | Coordonner et prioriser l'exécution des processus parallèles. |
| **Synchronisation d'environnement** | **Centralisation** | Recommander des styles et patrons d'architecture s'appuyant sur des *hubs* centraux. |
| **Synchronisation d'environnement** | **Partenariats pilotés par contrat (*Contract-driven*)** | Privilégier des implémentations régies par contrat favorisant l'harmonisation des échanges de données. |
| **Désynchronisation d'environnement** | **Décentralisation** | Réduire le nombre de *hubs* centraux et d'intermédiaires logiciels. |
| **Désynchronisation d'environnement** | **Fédération** *(ou défédération selon le contexte)* | Promouvoir la fédération des processus et des données au-delà des frontières organisationnelles. |
| **Désynchronisation d'environnement** | **Isolation logicielle (*Software isolation*)** | Concevoir des mécanismes pour isoler et protéger les logiciels. |
| **Désynchronisation d'environnement** | **Distribution logicielle à longue portée** | Déployer des implémentations vers des sites géographiques distants sans mécanismes lourds de contrôle des messages. |

### Aperçu du processus de synchronisation et de désynchronisation

Aucun ordre rigide n'est imposé : atteindre l'équilibre repose avant tout sur le jugement et l'expérience de l'architecte.

> [!note] Illustration — Figure 6.12 : Cycle de vie des activités de synchronisation et de désynchronisation
> - **État A (Conception déficiente)** : environnement « sur-harmonisé » à force de synchronisations répétées, multipliant les contrôles inutiles sur les messages, la complexité et les pénalités de performance.
> - **État B (Conception optimale)** : compromis équilibré obtenu par désynchronisation depuis A ou synchronisation depuis C.
> - **État C (Conception déficiente)** : absence de forces harmonisantes résultant de désynchronisations répétées, laissant l'environnement sans force d'équilibrage.
> - **Direction A → B → C** : désynchronisation.
> - **Direction C → B → A** : synchronisation.

---

## Lois de construction d'un environnement d'architecture logicielle

Les interdépendances entre un environnement d'architecture logicielle et son écosystème de production restent soumises aux lois du hasard et des probabilités : ni la meilleure stratégie ni les technologies les plus avancées ne garantissent jamais des opérations sans faille. Les **dix lois fondamentales** suivantes résument ces réalités :

1. **L'environnement de production est un écosystème quantique incontrôlé** : la stabilité technologique et la continuité d'activité ne sont jamais garanties dans un environnement d'architecture logicielle.
2. **Inséparabilité (*Inseparability*)** : les implémentations logicielles sont indissociables de tout environnement d'architecture logicielle intégré.
3. **Intrication (*Entanglement*)** : qu'elles soient intégrées, séparées ou isolées, les implémentations logicielles s'influencent toujours directement ou indirectement.
4. **Comportement social (*Social behavior*)** : les modifications apportées à l'environnement d'architecture logicielle impactent systématiquement le comportement social des utilisateurs.
5. **Préservation de l'information (*Information preservation*)** : rien ne peut garantir de manière absolue la sûreté et l'intégrité des données, même lorsque des mécanismes de redondance sont déployés contre la perte lors de la persistance ou des transformations.
6. **Forces gravitationnelles d'architecture logicielle** : les forces octroyées aux implémentations déforment l'espace topologique de l'environnement et impactent les opérations en production.
7. **Forces concurrentes d'architecture logicielle** : la compétition féroce pour les ressources de calcul est remportée par les produits logiciels dotés de la meilleure conception.
8. **Jeu à somme nulle (*The zero-sum game*)** : dans un environnement mal conçu, les gains totaux en ressources de calcul sont toujours égaux aux pertes totales des autres implémentations ; la variation nette globale est toujours nulle.
9. **Force gravitationnelle intense** : l'attribution de pouvoirs gravitationnels extrêmes à une implémentation se traduit par un environnement d'architecture déséquilibré.
10. **Architecture logicielle harmonisée** : des produits logiciels déployés sans conflits opérationnels favorisent un environnement d'architecture équilibré.

---

## Bonnes pratiques pour la construction d'un environnement d'architecture logicielle

Le tableau 6.9 synthétise les bonnes pratiques permettant d'équilibrer un environnement d'architecture logicielle en mobilisant judicieusement les forces gravitationnelles, concurrentes, harmonisantes et désharmonisantes, ainsi que les activités de conception du cycle de vie de construction.

**Tableau 6.9 : Bonnes pratiques de construction d'un environnement d'architecture logicielle**

| Bonne pratique | Tâche de conception logicielle | Exemples |
| --- | --- | --- |
| **Contrôle du comportement logiciel dans l'environnement** | Attribuer des forces équilibrées aux implémentations pour favoriser l'équilibre en production. | Mobiliser de façon maîtrisée les quatre forces principales : gravitationnelles, concurrentes, harmonisantes et désharmonisantes. |
| **Consolidation des forces gravitationnelles** | Réduire la redondance des forces gravitationnelles pour équilibrer l'architecture et encourager la réutilisation. | Consolider *hubs*, courtiers (*brokers*), passerelles, couches d'accès aux données, intercepteurs, orchestrateurs et applications centrales. |
| **Maîtrise des forces gravitationnelles extrêmes** | Évaluer et surveiller les volumes de charge des forces gravitationnelles pour préserver les ressources en production. | Réduire la charge d'échange de données et le nombre de consommateurs rattachés aux *hubs* de messages afin de stabiliser l'environnement. |
| **Prévention de la famine de ressources (*Starvation*)** | Atténuer la compétition pour les ressources de calcul par une planification de capacité (*capacity planning*) efficace. | Allouer suffisamment de ressources (comme la bande passante réseau) aux implémentations afin de limiter les effets du jeu de survie. |
| **Préservation de l'information** | Déployer des mécanismes de redondance pour minimiser les atteintes à l'intégrité et les pertes de données. | Environnements haute disponibilité (HA), reprise après sinistre (DR), sauvegardes, synchronisation de données avec *clustering*, scalabilité serveur et basculement automatique (*failover*). |
| **Élasticité de l'environnement d'architecture** | Concevoir une architecture agile favorisant la croissance métier et l'extension des capacités technologiques. | Automatiser la scalabilité des produits logiciels et l'extension des ressources (bande passante, stockage, mémoire) face à la hausse de la demande métier. |
| **Exploitation des forces harmonisantes** | Favoriser l'équilibre architectural en déployant des forces harmonisantes dans l'environnement. | Orchestration, chorégraphie, priorisation et synchronisation de messages. |
| **Réduction des forces désharmonisantes** | Limiter les forces désharmonisantes pour préserver l'équilibre de l'architecture. | Éviter la distribution logicielle extrême, la fédération excessive, la redondance et la duplication fonctionnelle. |
| **Encodage génétique de l'environnement** | Développer des approches et standards organisationnels pour encoder une vue holistique de l'écosystème à des fins de reconstruction. | Hologrammes 3D, ontologies de métadonnées, taxonomies, préservation des propriétés d'intégration (catalogage des interfaces et relations entre produits). |
| **Maîtrise de l'impact sur le comportement social des utilisateurs** | Limiter les chocs sur les habitudes des utilisateurs en planifiant une transformation technologique progressive. | Adoption mesurée et graduelle de nouveaux *middlewares*, applications et systèmes. |

---

## Checklist terrain avant de passer à l'action

- [ ] J'ai identifié les couches et frontières clés d'un environnement d'architecture cible.
- [ ] J'ai pris en compte les contraintes non fonctionnelles (sécurité, scalabilité, gouvernance, coûts).
- [ ] J'ai formalisé les interfaces entre domaines et équipes.
