const topics = {
  M1: [
    ['1.1', 'Pourquoi préparer son état d’esprit avant un échange ?', 'Pour mieux écouter et répondre avec recul', 'Pour imposer immédiatement son avis'],
    ['1.1', 'Quelle attitude soutient une écoute attentive ?', 'Accueillir le propos avant de répondre', 'Couper systématiquement la parole'],
    ['1.2', 'Comment limiter un jugement hâtif ?', 'Vérifier sa compréhension du propos', 'Supposer les intentions de l’autre'],
    ['1.3', 'Dans quel ordre préparer une réponse réfléchie ?', 'Observer, clarifier, puis répondre', 'Répondre sans comprendre'],
  ],
  M2: [
    ['2.4', 'Quel geste crée une connexion dans la conversation ?', 'Écouter et reformuler le besoin exprimé', 'Ramener chaque sujet à soi'],
    ['2.4', 'Comment manifester une écoute active ?', 'Reformuler sans déformer le propos', 'Préparer sa réponse sans écouter'],
    ['2.5', 'Quel comportement soutient un leadership constructif ?', 'Donner un cap clair et écouter les retours', 'Ignorer les questions du groupe'],
    ['2.6', 'Dans quel ordre présenter une idée au groupe ?', 'Écouter, formuler un cap, vérifier la compréhension', 'Imposer un cap sans écouter'],
  ],
  M3: [
    ['3.7', 'Quelle pratique rend une proposition plus persuasive ?', 'Relier ses arguments aux besoins exprimés', 'Répéter une formule sans contexte'],
    ['3.7', 'Comment vérifier que son influence reste respectueuse ?', 'Laisser une place au choix de l’autre', 'Masquer les alternatives'],
    ['3.8', 'Que faire pour installer la confiance ?', 'Tenir ses engagements et reconnaître ses limites', 'Promettre sans pouvoir agir'],
    ['3.8', 'Dans quel ordre adapter son style ?', 'Observer, choisir un ton, formuler, recueillir le retour', 'Choisir un ton sans observer'],
  ],
  M4: [
    ['4.9', 'Que faire avant une proposition commerciale ?', 'Comprendre le besoin du client', 'Dérouler un argumentaire identique pour tous'],
    ['4.9', 'Quel échange aide à développer son réseau ?', 'Une conversation réciproque et suivie', 'Une demande immédiate sans présentation'],
    ['4.10', 'Comment aborder une différence culturelle ?', 'Poser des questions et éviter les suppositions', 'Appliquer un stéréotype'],
    ['4.10', 'Dans quel ordre ajuster un échange interculturel ?', 'Observer, questionner, adapter, vérifier', 'Supposer puis conclure'],
  ],
  M5: [
    ['5.1', 'Que consolide le premier projet ?', 'Les fondations psychologiques et cognitives', 'Une technique réservée au dernier module'],
    ['5.2', 'Quel acquis mobilise le deuxième projet ?', 'La connexion et le leadership', 'Un concept encore non étudié'],
    ['5.3', 'Que met en pratique le troisième projet ?', 'Une influence respectueuse et la confiance', 'Une promesse sans fondement'],
    ['5.4', 'Dans quel ordre mener le projet final ?', 'Comprendre, adapter, proposer, vérifier', 'Proposer sans comprendre'],
  ],
};

export function buildRhetorique60jQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `rhet-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
    if (index === 1) return { ...base, type: 'matching', pairs: [
      { leftId: 'correct', left: 'Approche pertinente', rightId: 'correct-answer', right },
      { leftId: 'incorrect', left: 'Approche à éviter', rightId: 'incorrect-answer', right: wrong },
    ] };
    if (index === 3) return { ...base, type: 'logical_order', items: [
      { id: 'prepare', label: 'Préparer le sujet et le public' },
      { id: 'analyze', label: 'Identifier les arguments' },
      { id: 'respond', label: right },
    ], expectedOrder: ['prepare', 'analyze', 'respond'] };
    return { ...base, type: 'mcq', options: [
      { id: 'a', label: right, correct: true }, { id: 'b', label: wrong, correct: false },
      { id: 'c', label: 'Écarter le sujet sans justification', correct: false },
    ] };
  })]));
}
