// /scenariusze/: the saved answers read back safely, and the text file she sends.
import { FIELDS, type FieldId } from './fields.ts';

export type Scenario = Record<FieldId, string>;

export function emptyScenario(): Scenario {
  return Object.fromEntries(FIELDS.map((field) => [field.id, ''])) as Scenario;
}

/** What localStorage held, as scenarios; anything malformed is dropped, never thrown. */
export function parseScenarios(raw: string | null): Scenario[] {
  if (!raw) {
    return [];
  }
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) {
    return [];
  }
  return data
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((item) => {
      const scenario = emptyScenario();
      for (const field of FIELDS) {
        const value = item[field.id];
        scenario[field.id] = typeof value === 'string' ? value : '';
      }
      return scenario;
    });
}

export function isBlank(scenario: Scenario): boolean {
  return FIELDS.every((field) => scenario[field.id].trim() === '');
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fileName(date: Date): string {
  return `scenariusze-${isoDate(date)}.txt`;
}

/** The file's text: every scenario with something in it, each field that was filled. */
export function scenariosText(scenarios: readonly Scenario[], date: Date): string {
  const filled = scenarios.filter((scenario) => !isBlank(scenario));
  const lines = [`Nasza kuchnia: scenariusze, ${isoDate(date)}`, ''];
  if (filled.length === 0) {
    lines.push('(Nic nie wpisano.)');
  }
  filled.forEach((scenario, index) => {
    lines.push(`Scenariusz ${index + 1}: ${scenario.title.trim() || 'bez nazwy'}`);
    for (const field of FIELDS) {
      const value = scenario[field.id].trim();
      if (field.id !== 'title' && value) {
        lines.push(`${field.label}:`, value);
      }
    }
    lines.push('');
  });
  return `${lines.join('\n').trimEnd()}\n`;
}
