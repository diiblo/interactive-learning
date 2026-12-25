export async function executionOrder() {
  const events = ['synchrone'];
  await new Promise(resolve => {
    queueMicrotask(() => events.push('microtâche'));
    setTimeout(() => { events.push('timer'); resolve(); }, 0);
  });
  return events;
}
