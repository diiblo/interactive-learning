export default function TaskStats({ total, done }: { total: number; done: number }) {
  return <aside aria-label="Statistiques des tâches" className="stats">
    <p>Total : <strong>{total}</strong></p>
    <p>Terminées : <strong>{done}</strong></p>
  </aside>;
}
