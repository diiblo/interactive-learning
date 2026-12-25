import { parseCommand } from './CH26-TP05-solution.mjs';
try {
  const command = parseCommand(process.argv.slice(2));
  console.log('Commande valide :', command);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
