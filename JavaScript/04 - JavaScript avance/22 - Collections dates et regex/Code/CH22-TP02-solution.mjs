export function uniqueLabels(tasks) {
  const labels = new Set();
  for (const task of tasks) {
    for (const label of task.labels) labels.add(label);
  }
  return [...labels];
}
