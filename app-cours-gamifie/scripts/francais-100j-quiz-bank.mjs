const topics = {
  M1: [
    ['1.1', 'Comment s’accordent les adjectifs de couleur composés (ex. bleu marine) ?', 'Ils restent invariables', 'Ils prennent toujours la marque du pluriel'],
    ['1.1', 'Dans un nom composé (nom + nom), quels éléments peuvent prendre la marque du pluriel ?', 'Les deux noms selon le sens', 'Aucun élément jamais'],
    ['1.2', 'Comment distinguer un participe présent d’un adjectif verbal en -ant ?', 'Le participe présent est invariable et exprime une action', 'Le participe présent s’accorde toujours en genre et en nombre'],
    ['1.2', 'Dans quel ordre vérifier l’accord d’un verbe avec son sujet ?', 'Repérer le verbe, identifier le sujet réel, accorder en personne et nombre', 'Accorder avec le nom le plus proche'],
  ],
  M2: [
    ['2.3', 'À la 2e personne du singulier de l’impératif présent, que fait-on avec les verbes en -er ?', 'On supprime le -s final sauf devant en et y', 'On garde toujours le -s final'],
    ['2.3', 'Comment distinguer le futur simple du conditionnel présent à la 1re personne du singulier ?', 'Le futur se termine en -rai et le conditionnel en -rais', 'Les deux se terminent toujours en -rais'],
    ['2.4', 'Quand ajoute-t-on une cédille sous le c dans la conjugaison des verbes en -cer ?', 'Devant a et o pour conserver le son [s]', 'Devant e et i systématiquement'],
    ['2.4', 'Dans quel ordre accorder l’orthographe d’un radical verbal en -eler / -eter ?', 'Identifier l’infinitif, vérifier la règle du doublement ou de l’accent grave, écrire la forme', 'Doubler la consonne sans vérifier l’infinitif'],
  ],
  M3: [
    ['3.5', 'À la 2e personne du pluriel du présent, comment se conjuguent dire et redire ?', 'Vous dites et vous redites', 'Vous disez et vous redisez'],
    ['3.6', 'Avec l’auxiliaire avoir, quand le participe passé s’accorde-t-il ?', 'Uniquement si le COD est placé avant le verbe', 'Toujours avec le sujet de la phrase'],
    ['3.6', 'Quel mode emploie-t-on après « bien que » et « quoique » ?', 'Le subjonctif', 'L’indicatif futur'],
    ['3.6', 'Dans quel ordre vérifier l’accord d’un participe passé ?', 'Identifier l’auxiliaire, chercher le COD et sa position, appliquer l’accord', 'Accorder automatiquement avec le dernier nom'],
  ],
  M4: [
    ['4.7', 'Comment distinguer « quoique » (en un mot) de « quoi que » (en deux mots) ?', 'Quoique signifie « bien que » ; quoi que signifie « quelle que soit la chose que »', 'Les deux sont strictement interchangeables'],
    ['4.8', 'Quel accord entraîne l’emploi de « chaque » devant un nom ?', 'Le nom et le verbe restent au singulier', 'Le nom prend toujours le pluriel'],
    ['4.9', 'Quand « vingt » et « cent » prennent-ils un -s ?', 'Lorsqu’ils sont multipliés et ne sont suivis d’aucun autre adjectif numéral', 'Dès qu’ils sont utilisés dans un nombre'],
    ['4.10', 'Dans quel ordre relire un texte pour éliminer les dernières fautes ?', 'Vérifier les accords, contrôler les homophones, vérifier accents et typographie', 'Corriger uniquement la ponctuation finale'],
  ],
  M5: [
    ['5.1', 'Que consolide le premier projet de relecture ?', 'Les accords nominaux, adjectifs et accords sujet-verbe', 'Les accords de participes passés complexes'],
    ['5.2', 'Que vérifie le deuxième projet ?', 'La maîtrise des temps simples, modes et radicaux verbaux', 'Uniquement les majuscules'],
    ['5.3', 'Que mobilise le troisième projet ?', 'Les familles irrégulières, participes passés et concordance des temps', 'Seulement le genre des noms'],
    ['5.4', 'Dans quel ordre conduire une relecture éditoriale complète zéro faute ?', 'Contrôler la structure, vérifier accords et verbes, valider homophones et typographie', 'Survoler le texte sans méthode'],
  ],
};

export function buildFrancais100jQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `fr100-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
    if (index === 1) return { ...base, type: 'matching', pairs: [
      { leftId: 'correct', left: 'Règle exacte', rightId: 'correct-answer', right },
      { leftId: 'incorrect', left: 'Erreur fréquente', rightId: 'incorrect-answer', right: wrong },
    ] };
    if (index === 3) return { ...base, type: 'logical_order', items: [
      { id: 'observe', label: 'Lire la phrase et repérer les indices' },
      { id: 'rule', label: 'Appliquer la règle grammaticale correspondante' },
      { id: 'verify', label: right },
    ], expectedOrder: ['observe', 'rule', 'verify'] };
    return { ...base, type: 'mcq', options: [
      { id: 'a', label: right, correct: true }, { id: 'b', label: wrong, correct: false },
      { id: 'c', label: 'Choisir la graphie au hasard sans analyse', correct: false },
    ] };
  })]));
}
