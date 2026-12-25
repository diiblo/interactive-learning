import { splitDuration } from './CH25-utils.mjs';
export function formatDuration(totalMinutes) {
  const { hours, minutes } = splitDuration(totalMinutes);
  return `${hours} h ${String(minutes).padStart(2, '0')} min`;
}
