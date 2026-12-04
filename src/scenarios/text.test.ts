import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyScenario, fileName, isBlank, parseScenarios, scenariosText } from './text.ts';

const date = new Date(2026, 11, 4);

test('parseScenarios drops what is malformed and fills missing fields', () => {
  assert.deepEqual(parseScenarios(null), []);
  assert.deepEqual(parseScenarios('not json'), []);
  assert.deepEqual(parseScenarios('{"title":"x"}'), []);
  const [one, ...rest] = parseScenarios('[{"title":"Obiady","goal":5}, null, "x"]');
  assert.equal(rest.length, 0);
  assert.equal(one?.title, 'Obiady');
  assert.equal(one?.goal, '');
  assert.equal(one?.steps, '');
});

test('isBlank ignores whitespace', () => {
  assert.equal(isBlank({ ...emptyScenario(), steps: '  \n' }), true);
  assert.equal(isBlank({ ...emptyScenario(), steps: 'Lidl' }), false);
});

test('fileName carries the date', () => {
  assert.equal(fileName(date), 'scenariusze-2026-12-04.txt');
});

test('scenariosText numbers the filled scenarios and skips empty fields', () => {
  const text = scenariosText(
    [
      { ...emptyScenario(), title: 'Obiady', steps: 'Wybieramy.\nKupujemy.' },
      emptyScenario(),
      { ...emptyScenario(), goal: 'Pomysł na kolację' },
    ],
    date,
  );
  assert.equal(
    text,
    [
      'Nasza kuchnia: scenariusze, 2026-12-04',
      '',
      'Scenariusz 1: Obiady',
      'Jak to robisz dziś, krok po kroku:',
      'Wybieramy.\nKupujemy.',
      '',
      'Scenariusz 2: bez nazwy',
      'Co chcesz osiągnąć:',
      'Pomysł na kolację',
      '',
    ].join('\n'),
  );
});

test('scenariosText says when nothing was written', () => {
  assert.match(scenariosText([emptyScenario()], date), /Nic nie wpisano/);
});
