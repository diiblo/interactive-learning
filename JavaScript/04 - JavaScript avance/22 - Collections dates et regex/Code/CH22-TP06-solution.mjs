export function ticketReport(tasks, locale='fr-FR') {
  const statuses=new Map();
  const labels=new Set();
  let total=0;
  for (const task of tasks) {
    statuses.set(task.status,(statuses.get(task.status) ?? 0)+1);
    for (const label of task.labels) labels.add(label);
    total+=task.cost;
  }
  return {
    count:tasks.length,
    byStatus:Object.fromEntries(statuses),
    labels:[...labels],
    totalFormatted:new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(total)
  };
}
