const topics = {
  M1: [
    ['1.1', 'Comment forme-t-on l’article indéfini devant un mot commençant par un son voyelle ?', 'On utilise « an » (ex. an apple)', 'On utilise toujours « a » sans exception'],
    ['1.2', 'En anglais, comment s’accordent les adjectifs qualificatifs (comme les couleurs) ?', 'Ils sont invariables et se placent avant le nom', 'Ils s’accordent en genre et en nombre après le nom'],
    ['1.3', 'Quand emploie-t-on le présent progressif (be + verbe-ing) ?', 'Pour une action en train de se dérouler au moment où l’on parle', 'Pour une habitude générale'],
    ['1.3', 'Dans quel ordre bâtir une phrase affirmative au présent progressif ?', 'Sujet, auxiliaire to be conjugué, verbe en -ing', 'Verbe en -ing, sujet, auxiliaire to be'],
  ],
  M2: [
    ['2.4', 'À la 3e personne du singulier du présent simple, quel auxiliaire utilise-t-on en question ?', 'Does (suivi de la base verbale sans -s)', 'Do suivi du verbe avec -s'],
    ['2.5', 'Quelle est la particularité du verbe modal « can » ?', 'Il est invariable à toutes les personnes et suivi de la base verbale sans to', 'Il prend un -s à la 3e personne et est suivi de to'],
    ['2.6', 'Comment exprime-t-on une intention proche (« aller faire quelque chose ») ?', 'Be + going to + base verbale', 'Will + verbe-ing'],
    ['2.6', 'Dans quel ordre poser une question au futur simple avec will ?', 'Will, sujet, base verbale', 'Sujet, base verbale, will'],
  ],
  M3: [
    ['3.7', 'Quelle est la différence entre « my » et « mine » ?', 'My précède un nom (adjectif possessif) ; mine remplace le nom (pronom possessif)', 'Les deux s’emploient indifféremment devant un nom'],
    ['3.7', 'Quel pronom relatif emploie-t-on pour une personne en fonction sujet ?', 'Who', 'Which'],
    ['3.8', 'Comment forme-t-on le comparatif de supériorité d’un adjectif court (ex. tall) ?', 'En ajoutant -er (taller than)', 'En ajoutant more devant (more tall)'],
    ['3.8', 'Dans quel ordre construire un comparatif d’égalité ?', 'Sujet + verbe, as + adjectif + as, élément comparé', 'More + adjectif + than'],
  ],
  M4: [
    ['4.9', 'Quand préfère-t-on le prétérit au Present Perfect ?', 'Pour une action passée datée et complètement terminée', 'Pour une action commencée dans le passé qui continue encore'],
    ['4.9', 'Comment exprime-t-on le passé immédiat (« venir de faire ») ?', 'Have / has + just + participe passé', 'Did + just + infinitif'],
    ['4.10', 'Comment se forme la voix passive en anglais ?', 'Auxiliaire to be au temps voulu + participe passé du verbe', 'Auxiliaire to have + base verbale'],
    ['4.10', 'Dans quel ordre construire un question tag (« n’est-ce pas ? ») ?', 'Repérer l’auxiliaire de la phrase, inverser la polarité, reprendre le pronom sujet', 'Ajouter « is not it » à toutes les phrases'],
  ],
  M5: [
    ['5.1', 'Que mobilise la première mise en situation bilingue ?', 'Les bases de prononciation, to be/to have, présent progressif et prépositions', 'La voix passive et le conditionnel'],
    ['5.2', 'Que consolide la deuxième mise en situation ?', 'Le présent simple, do/does, can, l’impératif et le futur', 'Uniquement le prétérit'],
    ['5.3', 'Que vérifie la troisième mise en situation ?', 'Les pronoms, must/have to, relatifs et comparatifs/superlatifs', 'Seulement l’alphabet'],
    ['5.4', 'Dans quel ordre conduire un échange complet en anglais ?', 'Comprendre le contexte, choisir le bon temps verbal, formuler et relire à voix haute', 'Traduire mot à mot du français'],
  ],
};

export function buildAnglaisChocQuizBank() {
  return Object.fromEntries(Object.entries(topics).map(([moduleId, rows]) => [moduleId, rows.map(([sectionRef, prompt, right, wrong], index) => {
    const base = { id: `ang-${moduleId.toLowerCase()}-q${index + 1}`, prompt, sectionRef, explanation: right + '.' };
    if (index === 1) return { ...base, type: 'matching', pairs: [
      { leftId: 'correct', left: 'Structure correcte', rightId: 'correct-answer', right },
      { leftId: 'incorrect', left: 'Calque à éviter', rightId: 'incorrect-answer', right: wrong },
    ] };
    if (index === 3) return { ...base, type: 'logical_order', items: [
      { id: 'context', label: 'Identifier le temps et le sens de la phrase' },
      { id: 'structure', label: 'Sélectionner l’auxiliaire et l’ordre des mots' },
      { id: 'produce', label: right },
    ], expectedOrder: ['context', 'structure', 'produce'] };
    return { ...base, type: 'mcq', options: [
      { id: 'a', label: right, correct: true }, { id: 'b', label: wrong, correct: false },
      { id: 'c', label: 'Traduire littéralement du français sans vérifier la règle', correct: false },
    ] };
  })]));
}
