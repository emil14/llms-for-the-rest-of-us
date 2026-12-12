// Toy data for lessons 6–8. Each animal has three numbers, 0 to 10.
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

// Lesson 8's text: two kinds of sentences. What the animal does (hunts/runs) and what it does
// when you pet it (bites/licks). The lynx only ever hunts or runs; the hamster only bites or
// licks. Each count is out of 10. The dog hunts 3 times but bites only 2, so no single
// aggression fits both: 2 and 3 both give loss 1, and training keeps the first, 2. The typed 4
// from lesson 7 gives loss 1 + 2 = 3 on this text.
export const KINDS = [
  { yes: 'hunts', no: 'runs' },
  { yes: 'bites', no: 'licks' },
];
const hamster: Animal = { name: 'hamster', v: [1, 4, 1], icon: '🐹' };
export const EIGHT: { a: Animal; counts: (number | undefined)[] }[] = [
  { a: SEVEN[1], counts: [6, 6] },
  { a: SEVEN[2], counts: [3, 2] },
  { a: SEVEN[0], counts: [8, undefined] },
  { a: hamster, counts: [undefined, 1] },
];
const eightSentences = EIGHT.flatMap(({ a, counts }) => counts.flatMap((n, k) => n === undefined ? [] : [
  ...Array(n).fill(`The ${a.name} ${KINDS[k].yes}.`),
  ...Array(10 - n).fill(`The ${a.name} ${KINDS[k].no}.`),
]));
// Fixed shuffle so the text reads mixed but is the same on every build.
let seed = 7;
for (let i = eightSentences.length - 1; i > 0; i--) {
  seed = (seed * 48271) % 2147483647;
  const j = seed % (i + 1);
  [eightSentences[i], eightSentences[j]] = [eightSentences[j], eightSentences[i]];
}
export const EIGHT_TEXT = eightSentences.join(' ');

// Straight-line distance using only the first `m` numbers, like Python's math.dist.
export const dist = (a: number[], b: number[], m: number) =>
  Math.hypot(...a.slice(0, m).map((x, i) => x - b[i]));
