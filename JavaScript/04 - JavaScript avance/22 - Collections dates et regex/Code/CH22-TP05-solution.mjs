export function parseTicketId(value) {
  if (typeof value !== 'string') return null;
  const match=/^TASK-(\d{4})$/.exec(value);
  return match ? Number(match[1]) : null;
}
