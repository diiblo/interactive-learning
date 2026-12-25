import TaskBoard from './components/TaskBoard';
export default function App() {
  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header><h1>React Quality Lab</h1><p>Tester les comportements, mesurer, puis optimiser.</p></header>
    <main id="contenu"><TaskBoard /></main>
    <footer><p>Exercice local — aucune donnée envoyée à un serveur.</p></footer>
  </>;
}
