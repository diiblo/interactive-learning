const topics = {
  M1: [
    ['1.1', 'À quoi sert la répartie ?', 'À répondre avec justesse dans un échange', 'À parler sans écouter'],
    ['1.1', 'Que faut-il observer avant de répliquer ?', 'Le contexte et son interlocuteur', 'Seulement le volume de sa voix'],
    ['1.2', 'Pourquoi tenir compte de la situation ?', 'Une même phrase peut être reçue différemment selon le contexte', 'Toutes les situations sont identiques'],
    ['1.3', 'Quel ordre aide à choisir une réponse ?', 'Écouter, situer l’échange, répondre', 'Répondre avant d’écouter'],
  ],
  M2: [
    ['2.4', 'Quel est le premier geste pour construire une réplique ?', 'Repérer le point auquel répondre', 'Changer immédiatement de sujet'],
    ['2.4', 'Comment rendre une réplique claire ?', 'Formuler une réponse brève et liée au propos reçu', 'Accumuler plusieurs sujets'],
    ['2.5', 'À quoi sert un rebond ?', 'À reprendre un élément de l’échange', 'À ignorer les paroles précédentes'],
    ['2.6', 'Dans quel ordre bâtir un rebond ?', 'Écouter, choisir un élément, formuler la réponse', 'Formuler sans écouter'],
  ],
  M3: [
    ['3.7', 'Pourquoi tester une réplique avant de l’utiliser ?', 'Pour mesurer son effet possible sur l’interlocuteur', 'Pour garantir qu’elle blesse'],
    ['3.7', 'Quelle précaution protège la relation ?', 'Éviter une réponse humiliante', 'Chercher à humilier'],
    ['3.8', 'Que faire si une réplique tombe à plat ?', 'Reconnaître le décalage et ajuster son propos', 'Insister sans écouter'],
    ['3.8', 'Dans quel ordre analyser un essai raté ?', 'Observer la réaction, comprendre le décalage, ajuster', 'Répéter la même phrase'],
  ],
  M4: [
    ['4.9', 'Pourquoi préparer plusieurs formulations ?', 'Pour choisir celle qui convient à la situation', 'Pour réciter sans écouter'],
    ['4.9', 'Qu’est-ce qu’un bon timing ?', 'Répondre au moment où la réponse reste pertinente', 'Interrompre à chaque phrase'],
    ['4.10', 'Comment garder la maîtrise ?', 'Rester attentif au ton et à la réaction', 'Accélérer sans observer'],
    ['4.10', 'Dans quel ordre ajuster sa réponse ?', 'Écouter, choisir le moment, répondre, observer', 'Répondre avant d’écouter'],
  ],
  M5: [
    ['5.1', 'Que mobilise la première simulation ?', 'Les fondations et le contexte de la répartie', 'Une notion inconnue'],
    ['5.2', 'Que consolide la deuxième simulation ?', 'La construction d’une réponse et d’un rebond', 'Une technique extérieure au parcours'],
    ['5.3', 'Que vérifie la troisième simulation ?', 'La prudence face à une réponse risquée', 'La vitesse seule'],
    ['5.4', 'Dans quel ordre mener une simulation complète ?', 'Écouter, préparer, choisir le moment, répondre', 'Répondre avant de connaître le contexte'],
  ],
};

export function buildRepartieQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `rep-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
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
