export function isOverdue(task,now) {
  if(!task.dueAt||task.status==='done') return false;
  const today=new Date(now).toISOString().slice(0,10);
  return task.dueAt<today;
}
