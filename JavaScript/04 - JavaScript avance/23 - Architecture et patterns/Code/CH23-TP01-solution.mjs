export function selectVisible(tasks,status='all',query='') {
  const q=query.trim().toLocaleLowerCase();
  return tasks.filter(task => (status==='all'||task.status===status) && task.title.toLocaleLowerCase().includes(q));
}
