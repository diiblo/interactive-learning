const topics = {
  M1: [
    ['1.1', 'Que signifie examiner une affirmation avec esprit critique ?', 'Vérifier ses raisons et ses preuves', 'La rejeter systématiquement'],
    ['1.1', 'Quelle distinction aide à évaluer une affirmation ?', 'Fait vérifiable et opinion', 'Certitude et popularité'],
    ['1.2', 'Pourquoi rechercher les prémisses d’un argument ?', 'Pour comprendre ce qui soutient sa conclusion', 'Pour ignorer sa conclusion'],
    ['1.3', 'Dans quel ordre analyser une affirmation ?', 'Identifier la thèse, examiner les preuves, formuler un jugement', 'Juger avant de connaître la thèse'],
  ],
  M2: [
    ['2.4', 'Comment vérifier une information médiatique ?', 'Comparer la source et les preuves', 'Se fier au seul titre'],
    ['2.4', 'Quelle pratique réduit le risque de tromperie ?', 'Recouper avec une source indépendante', 'Partager immédiatement'],
    ['2.5', 'Pourquoi distinguer corrélation et causalité ?', 'Une association ne démontre pas une cause', 'Toute association prouve une cause'],
    ['2.6', 'Dans quel ordre évaluer une annonce scientifique ?', 'Lire la méthode, examiner les résultats, considérer les limites', 'Conclure avant de lire la méthode'],
  ],
  M3: [
    ['3.7', 'Quel est le but d’un dialogue socratique ?', 'Clarifier les idées par des questions', 'Imposer une réponse'],
    ['3.7', 'Quelle question clarifie une définition ?', 'Que veux-tu dire par ce terme ?', 'Pourquoi refuses-tu de me croire ?'],
    ['3.8', 'Pourquoi examiner les présupposés ?', 'Pour rendre visibles les bases du raisonnement', 'Pour éviter toute discussion'],
    ['3.9', 'Dans quel ordre conduire une enquête socratique ?', 'Clarifier la thèse, interroger les raisons, réviser la conclusion', 'Conclure avant de clarifier'],
  ],
  M4: [
    ['4.10', 'Quelle formulation ouvre une recherche commune ?', 'Quelles raisons soutiennent cette idée ?', 'Tu as forcément tort, non ?'],
    ['4.10', 'À quoi sert une question de clarification ?', 'À préciser le sens d’un propos', 'À détourner la discussion'],
    ['4.11', 'Pourquoi demander un contre-exemple ?', 'Pour éprouver la portée d’une règle', 'Pour humilier l’interlocuteur'],
    ['4.12', 'Dans quel ordre questionner avec soin ?', 'Écouter, clarifier, examiner les conséquences', 'Contredire avant d’écouter'],
  ],
  M5: [
    ['5.1', 'Que mobilise le premier projet ?', 'Les fondements de la pensée critique', 'Une notion du dernier module'],
    ['5.2', 'Que vérifie le deuxième projet ?', 'La fiabilité des médias et des preuves', 'Le seul style d’écriture'],
    ['5.3', 'Que met en pratique le troisième projet ?', 'Le dialogue et la méthode socratique', 'Une technique non enseignée'],
    ['5.4', 'Dans quel ordre mener le projet final ?', 'Écouter, questionner, évaluer, conclure', 'Conclure avant de questionner'],
  ],
};

export function buildCriticalThinkingQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `crit-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
    if (index === 1) return { ...base, type: 'matching', pairs: [
      { leftId: 'correct', left: 'Démarche pertinente', rightId: 'correct-answer', right },
      { leftId: 'incorrect', left: 'Démarche à éviter', rightId: 'incorrect-answer', right: wrong },
    ] };
    if (index === 3) return { ...base, type: 'logical_order', items: [
      { id: 'prepare', label: 'Définir le sujet' },
      { id: 'analyze', label: 'Examiner les raisons' },
      { id: 'respond', label: right },
    ], expectedOrder: ['prepare', 'analyze', 'respond'] };
    return { ...base, type: 'mcq', options: [
      { id: 'a', label: right, correct: true }, { id: 'b', label: wrong, correct: false },
      { id: 'c', label: 'Écarter le sujet sans justification', correct: false },
    ] };
  })]));
}
