export const EXAMPLES = [
  { word: 'cat', next: 'hunts', start: 5 },
  { word: 'lynx', next: 'hunts', start: 5 },
  { word: 'dog', next: 'runs', start: 5 },
  { word: 'hare', next: 'runs', start: 5 },
] as const;

type NextWord = typeof EXAMPLES[number]['next'];

export const chanceOf = (number: number, word: NextWord) =>
  (word === 'hunts' ? number : 10 - number) * 10;

export function tryNumbers(before: number, rightWord: NextWord) {
  const numbers = new Set([Math.max(0, before - 3), before, Math.min(10, before + 3)]);
  const trials = [...numbers].map((number) => ({
    number,
    chance: chanceOf(number, rightWord),
  }));
  const best = trials.reduce((best, trial) => trial.chance > best.chance ? trial : best);
  return { trials, best };
}
