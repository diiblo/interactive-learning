export function calculateProgress(tasks) {
  if(tasks.length===0) return 0;
  return Math.round(tasks.filter(x=>x.status==='done').length/tasks.length*100);
}
