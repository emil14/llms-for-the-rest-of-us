// Toy data for lessons 6–7. Each animal has three numbers, 0 to 10.
// The first animal in a set is the new word; the program has a die for each of the others.
export const FEATURES = ['size', 'speed', 'aggression'];

export type Animal = { name: string; v: number[]; icon?: string };

// Icons for lesson 7 (there is no lynx emoji, so lesson 6 shows names only).
const ICONS: Record<string, string> = { fox: '🦊', cat: '🐱', dog: '🐶', hare: '🐰', squirrel: '🐿️' };

const known: Animal[] = [
  { name: 'cat', v: [3, 7, 6] },
  { name: 'dog', v: [5, 5, 4] },
  { name: 'hare', v: [4, 8, 1] },
  { name: 'squirrel', v: [1, 5, 2] },
];

// Lesson 6. Closest to lynx: dog with 1 number, hare with 2, cat with 3.
export const ANIMALS: Animal[] = [{ name: 'lynx', v: [5, 8, 8] }, ...known];

// Lesson 7. The fox is exactly as far from cat as from dog, so borrowing can't pick.
export const WITH_FOX: Animal[] = [{ name: 'fox', v: [4, 6, 5] }, ...known]
  .map((a) => ({ ...a, icon: ICONS[a.name] }));

// Lesson 7's text: out of 10 sentences about each animal, how many say it hunts. The rest say it runs.
export const TEXT_HUNTS: Record<string, number> = { cat: 8, dog: 3 };

export const SETS ={ lynx: ANIMALS, fox: WITH_FOX };

// Straight-line distance using only the first `m` numbers, like Python's math.dist.
export const dist = (a: number[], b: number[], m: number) =>
  Math.hypot(...a.slice(0, m).map((x, i) => x - b[i]));
