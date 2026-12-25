// Exemple : node CH27-lancer.mjs 6
// Utilise une des six solutions en mode serveur HTTP.
const num = Number(process.argv[2] ?? 6);
if (!Number.isInteger(num) || num < 1 || num > 6) {
  console.error('Usage: node CH27-lancer.mjs <1..6>');
  process.exitCode = 1;
} else {
  const id = String(num).padStart(2, '0');
  const { createApp } = await import(`./CH27-TP${id}-solution.mjs`);
  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT invalide');
  createApp().listen(port, '127.0.0.1', () => {
    console.log(`Serveur TP ${id} disponible sur http://127.0.0.1:${port}`);
    console.log('Arrêt : Ctrl+C');
  });
}
