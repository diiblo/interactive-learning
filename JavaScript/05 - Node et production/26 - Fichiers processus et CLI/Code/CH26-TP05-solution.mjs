export function parseCommand(args) {
  const [action, value, ...extra] = args;
  if (extra.length) throw new Error('Trop d’arguments');
  if (action === 'list' && value === undefined) return { action: 'list' };
  if (action === 'add' && typeof value === 'string' && value.trim()) {
    return { action: 'add', title: value.trim() };
  }
  if (action === 'remove' && /^[1-9]\d*$/.test(value ?? '')) {
    return { action: 'remove', id: Number(value) };
  }
  throw new Error('Usage: list | add "titre" | remove ID');
}
