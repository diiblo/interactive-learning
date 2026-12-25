const topics = {
  M1: [
    ['1.1', 'Pourquoi définir le but du débat avant de parler ?', 'Pour choisir une stratégie adaptée à la situation', 'Pour éviter toute préparation'],
    ['1.2', 'Quel élément précise le cadre du débat ?', 'La question soumise à discussion', 'Le nombre de spectateurs seulement'],
    ['1.3', 'Que faut-il identifier chez son public ?', 'Ses attentes et ses objections probables', 'Sa seule préférence vestimentaire'],
    ['1.3', 'Dans quel ordre préparer son intervention ?', 'Définir le but, cerner le public, choisir un angle', 'Commencer par improviser une conclusion'],
  ],
  M2: [
    ['2.4', 'À quoi sert un argumentaire structuré ?', 'À relier chaque raison à la thèse défendue', 'À accumuler des affirmations sans lien'],
    ['2.4', 'Que faire face à une objection prévisible ?', 'Préparer une réponse fondée sur le sujet', 'Ignorer systématiquement l’objection'],
    ['2.5', 'Quelle posture aide un orateur à être entendu ?', 'Une présence calme et attentive', 'Une interruption constante'],
    ['2.5', 'Comment articuler argument et posture ?', 'Présenter la raison, écouter la réponse, ajuster sa formulation', 'Hausser le ton avant d’écouter'],
  ],
  M3: [
    ['3.6', 'Quel est le rôle d’un levier rhétorique ?', 'Rendre une idée intelligible et mémorable', 'Remplacer toute justification'],
    ['3.7', 'Pourquoi expliciter la thèse ?', 'Pour que le public sache exactement ce qui est défendu', 'Pour masquer le sujet'],
    ['3.8', 'Que vérifie une transition entre deux arguments ?', 'La cohérence de leur enchaînement', 'Le seul rythme de la voix'],
    ['3.9', 'Dans quel ordre construire une thèse ?', 'Formuler la proposition, étayer les raisons, conclure', 'Conclure avant de définir la proposition'],
  ],
  M4: [
    ['4.10', 'Quel effet cherche une réplique concise ?', 'Répondre au point précis sans perdre le fil', 'Changer le sujet du débat'],
    ['4.11', 'Comment améliorer son éloquence ?', 'S’exercer à formuler clairement puis écouter les retours', 'Réciter sans écouter'],
    ['4.12', 'À quoi sert la formation par simulation ?', 'À éprouver ses réponses en situation', 'À garantir une victoire automatique'],
    ['4.12', 'Quel ordre convient à une réplique travaillée ?', 'Écouter, reformuler, répondre', 'Répondre avant d’écouter'],
  ],
  M5: [
    ['5.1', 'Que mobilise la première simulation ?', 'Le cadre et la cible du débat', 'Une notion jamais abordée'],
    ['5.2', 'Que consolide la deuxième simulation ?', 'L’argumentaire et la posture', 'Une nouvelle syntaxe technique'],
    ['5.3', 'Que consolide la troisième simulation ?', 'La thèse et les leviers rhétoriques', 'Un sujet sans rapport'],
    ['5.4', 'Dans quel ordre mener une simulation complète ?', 'Cadrer, argumenter, écouter, répliquer', 'Répliquer avant de connaître le sujet'],
  ],
};

export function buildAyezLeDernierMotQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `eloq-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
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
