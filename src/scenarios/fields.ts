// The temporary scenarios page (/scenariusze/): what the owner's wife is asked about each
// situation, in the order of spec/scenarios.md. Her file comes back into that spec.

export const FIELDS = [
  { id: 'title', label: 'Krótka nazwa', hint: 'Np. „Planujemy obiady na tydzień”.', rows: 1 },
  {
    id: 'when',
    label: 'Kiedy, gdzie i na czym',
    hint: 'Np. w piątek wieczorem, na kanapie, na telefonie.',
    rows: 2,
  },
  { id: 'goal', label: 'Co chcesz osiągnąć', rows: 2 },
  { id: 'steps', label: 'Jak to robisz dziś, krok po kroku', rows: 5 },
  { id: 'trouble', label: 'Co przeszkadza albo zabiera dużo czasu', rows: 3 },
  {
    id: 'tools',
    label: 'Czego dziś do tego używasz',
    hint: 'Np. chatbot, Google, zeszyt, kartka, aplikacja.',
    rows: 2,
  },
  { id: 'help', label: 'W czym strona mogłaby pomóc', rows: 3 },
] as const satisfies readonly { id: string; label: string; hint?: string; rows: number }[];

export type FieldId = (typeof FIELDS)[number]['id'];

export const STORAGE_KEY = 'kuchnia-scenariusze-v1';
