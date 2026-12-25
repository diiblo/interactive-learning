const topics = {
  M1: [
    ['1.1', 'Quel est le but de la dialectique éristique ?', 'Étudier les procédés utilisés pour paraître avoir raison dans une dispute', 'Établir une démonstration mathématique'],
    ['1.1', 'Pourquoi distinguer vérité et victoire dans une discussion ?', 'Un argument peut emporter l’adhésion sans être vrai', 'La victoire prouve toujours la vérité'],
    ['1.1', 'Que faut-il identifier avant de répondre à un adversaire ?', 'La thèse exacte qu’il défend', 'Son caractère supposé'],
    ['1.1', 'Quelle attitude permet une analyse loyale ?', 'Reformuler la thèse avant de la critiquer', 'Changer discrètement la thèse'],
  ],
  M2: [
    ['2.2', 'Que fait une extension abusive de la thèse ?', 'Elle élargit la proposition adverse au-delà de ce qui a été affirmé', 'Elle cite précisément la proposition'],
    ['2.2', 'Quelle parade convient face à une généralisation excessive ?', 'Ramener la discussion à la portée exacte de la thèse', 'Accepter la généralisation sans examen'],
    ['2.3', 'Pourquoi préciser le sens d’un mot équivoque ?', 'Pour éviter qu’un glissement de sens change la question', 'Pour multiplier les sens possibles'],
    ['2.3', 'Quel signe indique un changement de cadrage ?', 'La conclusion répond à une autre question que la thèse initiale', 'Les termes restent définis de façon constante'],
  ],
  M3: [
    ['3.4', 'Comment réagir à une suite de questions orientées ?', 'Examiner séparément les prémisses avant de concéder la conclusion', 'Accepter chaque prémisse sous pression'],
    ['3.4', 'Pourquoi une concession arrachée peut-elle être trompeuse ?', 'Son contexte et sa portée peuvent être déformés', 'Elle rend toute conclusion vraie'],
    ['3.5', 'Quelle parade répond à une diversion ?', 'Revenir explicitement à la proposition en débat', 'Suivre chaque nouveau sujet'],
    ['3.5', 'Comment reconnaître une attaque personnelle ?', 'Elle vise la personne au lieu de sa proposition', 'Elle vérifie les raisons avancées'],
  ],
  M4: [
    ['4.6', 'Quel effet cherche une formule rhétorique frappante ?', 'Emporter l’adhésion sans établir à elle seule la thèse', 'Démontrer automatiquement la thèse'],
    ['4.6', 'Comment traiter une citation d’autorité ?', 'Vérifier sa pertinence et le raisonnement qui l’accompagne', 'La tenir pour une preuve suffisante'],
    ['4.7', 'Que faire si la discussion dégénère en invectives ?', 'Nommer le procédé et revenir aux arguments ou clore le débat', 'Répondre par une invective plus forte'],
    ['4.7', 'Pourquoi une conclusion spectaculaire peut-elle tromper ?', 'Elle peut dépasser les prémisses effectivement admises', 'Sa force oratoire garantit sa validité'],
  ],
  M5: [
    ['5.1', 'Première étape d’une parade dans un duel dialectique ?', 'Isoler la thèse et les termes employés', 'Attribuer une intention cachée'],
    ['5.2', 'Que vérifier avant de dénoncer une extension ?', 'La formulation exacte et la portée de la proposition initiale', 'Le ton de voix seulement'],
    ['5.3', 'Comment répondre à une diversion pendant un duel ?', 'Rappeler le point précis qui attend une réponse', 'Changer de sujet à son tour'],
    ['5.4', 'Quel critère rend une parade convaincante ?', 'Elle traite l’argument et respecte les concessions réellement faites', 'Elle humilie l’adversaire'],
  ],
};

export function buildSchopenhauerQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `schop-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef,
      explanation: right + '.' };
    if (index === 1) return { ...base, type: 'matching', pairs: [
      { leftId: 'thesis', left: 'Thèse', rightId: 'thesis-answer', right: right },
      { leftId: 'trap', left: 'Piège', rightId: 'trap-answer', right: wrong },
    ] };
    if (index === 3) return { ...base, type: 'logical_order', items: [
      { id: 'observe', label: 'Identifier la proposition' },
      { id: 'test', label: 'Examiner le procédé' },
      { id: 'answer', label: right },
    ], expectedOrder: ['observe', 'test', 'answer'] };
    return { ...base, type: 'mcq', options: [
      { id: 'a', label: right, correct: true }, { id: 'b', label: wrong, correct: false },
      { id: 'c', label: 'Interrompre la discussion sans examiner la thèse', correct: false },
    ] };
  })]));
}
