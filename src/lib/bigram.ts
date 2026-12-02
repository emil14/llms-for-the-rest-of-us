// The text lesson 4's program reads, and the counting it does.
export const TRAINING_TEXT = [
  'The cat sat on the rug.',
  'The cat sat on the sofa.',
  'The dog sat on the mat.',
];

const segmenter = new Intl.Segmenter('en', { granularity: 'word' });
export const splitWords = (text: string) => [...segmenter.segment(text)]
  .filter((part) => part.isWordLike)
  .map((part) => part.segment);
export const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');

// Word pairs inside each sentence, in reading order.
export const pairsOf = (sentences: string[]) => sentences.flatMap((s, si) => {
  const words = splitWords(s);
  return words.slice(1).map((next, i) => ({ sentence: si, at: i, word: clean(words[i]), next: clean(next) }));
});

// word → (next word → count), keeping first-seen order.
export const countPairs = (pairs: { word: string; next: string }[]) => {
  const counts = new Map<string, Map<string, number>>();
  for (const { word, next } of pairs) {
    const row = counts.get(word) ?? new Map<string, number>();
    row.set(next, (row.get(next) ?? 0) + 1);
    counts.set(word, row);
  }
  return counts;
};

// The word that came after `word` most often; the first one seen wins a tie.
export const mostOften = (counts: Map<string, Map<string, number>>, word: string) => {
  let best: string | undefined;
  let bestCount = 0;
  for (const [next, n] of counts.get(clean(word)) ?? []) {
    if (n > bestCount) [best, bestCount] = [next, n];
  }
  return best;
};

// One die face per time a word came after `word`: after "the" → cat, cat, rug, sofa, dog, mat.
export const facesAfter = (counts: Map<string, Map<string, number>>, word: string) =>
  [...(counts.get(clean(word)) ?? [])].flatMap(([next, n]) => Array<string>(n).fill(next));

// Chances after `word` at a temperature: counts raised to 1/t. At t = 0 the biggest count takes all.
export const chancesAt = (counts: Map<string, Map<string, number>>, word: string, t: number) => {
  const row = [...(counts.get(clean(word)) ?? [])];
  const top = Math.max(...row.map(([, n]) => n));
  const weights = row.map(([next, n]) => [next, t === 0 ? Number(n === top) : n ** (1 / t)] as const);
  const total = weights.reduce((sum, [, w]) => sum + w, 0);
  return weights.map(([next, w]) => ({ word: next, chance: w / total }));
};
