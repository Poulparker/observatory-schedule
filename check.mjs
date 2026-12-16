import { loadStart } from './loader.mjs';

const time = '2026-12-16T19:30:00+03:00';
const cases = [
  ['Старый', { startsAt: time }, { value: time }],
  ['Новый', { startAt: time }, { value: time }],
  ['Конфликт', { startsAt: time, startAt: '2026-12-16T20:00:00+03:00' }, { error: 'TIME_CONFLICT' }],
  ['Нет времени', { title: 'Ночное наблюдение' }, { error: 'MISSING_TIME' }],
  ['Равные поля (доп.)', { startsAt: time, startAt: time }, { value: time }],
];

let passed = 0;
for (const [name, input, expected] of cases) {
  let actual;
  try {
    actual = { value: loadStart(input) };
  } catch (e) {
    actual = { error: e.message };
  }
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(input),
    'ожидание', JSON.stringify(expected), 'факт', JSON.stringify(actual));
}
console.log(`Всего пройдено: ${passed}/${cases.length}`);
process.exitCode = Number(passed !== cases.length);
