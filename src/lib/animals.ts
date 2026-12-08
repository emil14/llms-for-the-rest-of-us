// Toy data for lessons 6–7. Each animal has three numbers, 0 to 10.
// The first animal in a set is the new word; the program has a die for each of the others.
export const FEATURES = ['size', 'speed', 'aggression'];

export type Animal = { name: string; v: number[]; icon?: string };

const known: Animal[] = [
  { name: 'cat', v: [3, 7, 6] },
  { name: 'dog', v: [5, 5, 4] },
  { name: 'hare', v: [4, 8, 1] },
  { name: 'squirrel', v: [1, 5, 2] },
];
const lynx: Animal = { name: 'lynx', v: [5, 8, 8] };

// Lesson 6. Closest to lynx: dog with 1 number, hare with 2, cat with 3.
export const ANIMALS: Animal[] = [lynx, ...known];

// Lesson 7: the lynx plus the two animals its text talks about, with icons.
// There is no lynx emoji; the leopard always appears next to the name.
const ICONS: Record<string, string> = { lynx: '🐆', cat: '🐱', dog: '🐶' };
export const SEVEN: Animal[] = [lynx, known[0], known[1]].map((a) => ({ ...a, icon: ICONS[a.name] }));

// Lesson 7's text: 10 sentences about each animal, each "hunts" or "runs".
export const TEXT_HUNTS: Record<string, number> = { cat: 6, dog: 3 };
// The same 20 sentences in reading order: C cat hunts, c cat runs, D dog hunts, d dog runs.
const ORDER = 'CdcDCdCcdCdDcCdCcdDd';
const SENTENCE: Record<string, string> = { C: 'The cat hunts.', c: 'The cat runs.', D: 'The dog hunts.', d: 'The dog runs.' };
export const SEVEN_TEXT = [...ORDER].map((k) => SENTENCE[k]).join(' ');

export const SETS = { lynx: ANIMALS, seven: SEVEN };

// Straight-line distance using only the first `m` numbers, like Python's math.dist.
export const dist = (a: number[], b: number[], m: number) =>
  Math.hypot(...a.slice(0, m).map((x, i) => x - b[i]));
