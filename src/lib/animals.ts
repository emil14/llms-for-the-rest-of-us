// Toy data for lesson 6. Each animal has three numbers, 0 to 10.
// The first animal is the new word; the program has a die for each of the others.
// Closest to lynx: dog with 1 number, hare with 2, cat with 3.
export const FEATURES = ['size', 'speed', 'aggression'];

export const ANIMALS: { name: string; v: number[] }[] = [
  { name: 'lynx', v: [5, 8, 8] },
  { name: 'cat', v: [3, 7, 6] },
  { name: 'dog', v: [5, 5, 4] },
  { name: 'hare', v: [4, 8, 1] },
  { name: 'squirrel', v: [1, 5, 2] },
];

export const TARGET = ANIMALS[0];

// Straight-line distance using only the first `m` numbers, like Python's math.dist.
export const dist = (a: number[], b: number[], m: number) =>
  Math.hypot(...a.slice(0, m).map((x, i) => x - b[i]));
