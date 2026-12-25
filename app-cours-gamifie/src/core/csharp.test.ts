import { describe, expect, it } from 'vitest';
import { lintCsharp, reviewCsharp } from './csharp';

describe('Analyse C#', () => {
  it('signale les conventions et risques usuels avec le bon numéro de ligne', () => {
    const code = [
      'class ticket {',
      '    public void charger() {}',
      '    string titre = null;',
      '    async void Charger() { await LireAsync(); }',
      '    var fichier = File.OpenRead("ticket.json");',
      '    var valeur = null;',
      '    async void BoutonClick(object sender, EventArgs e) {}',
      '    using var flux = File.OpenRead("flux.txt");',
      '    var texte = "async void Ignorer()"; // class commentaire',
      '}',
    ].join('\n');
    expect(lintCsharp(code).map(({ id, line }) => [id, line])).toEqual([
      ['CS-01', 1], ['CS-02', 2], ['CS-04', 3], ['CS-05', 4], ['CS-06', 5], ['CS-03', 6],
    ]);
  });

  it('compare les tokens du corrigé en gardant les espaces significatifs dans les chaînes', () => {
    const reference = ['Console.WriteLine("Bonjour C#");'];
    expect(reviewCsharp('// affiche\nConsole . WriteLine( "Bonjour C#" );', reference).matchesReference).toBe(true);
    expect(reviewCsharp('Console.WriteLine("BonjourC#");', reference).matchesReference).toBe(false);
    expect(reviewCsharp('intx = 1;', ['int x = 1;']).matchesReference).toBe(false);
    expect(reviewCsharp('// à compléter', reference).hasCode).toBe(false);
  });
});

it('demande la vérification manuelle si une partie seulement du corrigé est présente', () => {
  const parts = ['public record Ticket(string Sujet);', 'Console.WriteLine(new Ticket("Test"));'];
  expect(reviewCsharp(parts[0], parts).matchesReference).toBe(false);
  expect(reviewCsharp(parts.join('\n'), parts).matchesReference).toBe(true);
});

it('reconnaît le code de départ même si la mise en forme ou les commentaires ont changé', () => {
  const starter = 'int[] tickets = { 1, 2 };';
  expect(reviewCsharp('// Données\nint[] tickets={1,2};', [], starter)).toMatchObject({
    hasCode: true, matchesStarter: true, matchesReference: false,
  });
  expect(reviewCsharp(starter + '\nConsole.WriteLine(tickets.Length);', [], starter).matchesStarter).toBe(false);
});
