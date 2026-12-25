export function splitDuration(totalMinutes) {
  if (!Number.isInteger(totalMinutes) || totalMinutes < 0) {
    throw new RangeError('Minutes invalides');
  }
  return { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
}
