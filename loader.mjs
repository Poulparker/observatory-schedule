export function loadStart(record) {
  const old = Object.hasOwn(record, 'startsAt');
  const current = Object.hasOwn(record, 'startAt');
  if (!old && !current) throw new Error('MISSING_TIME');
  if (old && current && record.startsAt !== record.startAt) {
    throw new Error('TIME_CONFLICT');
  }
  return current ? record.startAt : record.startsAt;
}
