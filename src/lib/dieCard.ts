// Lesson 8: a card that compares the dice a rule builds from one aggression with the dice
// counted in the text. Rows: the rule's dice, the counted dice, how many faces differ.
// Faces that differ get a frame on both strips, so "faces that differ" is the number of frames.
// A die the text doesn't have is drawn with dashed "?" faces. Used at build time (DieCard)
// and in the browser (TrainSweep), so it returns plain HTML strings; styles are in global.css.
export type Kind = { yes: string; no: string };

const face = (yes: boolean, k: Kind, framed: boolean) =>
  `<span class="${yes ? 'yes' : 'no'}${framed ? ' x' : ''}">${(yes ? k.yes : k.no)[0].toUpperCase()}</span>`;

// n faces say k.yes, the rest k.no. `other` is the die it's compared with: faces between the
// two counts differ. n = null: a die the text doesn't have.
export const stripHTML = (n: number | null, k: Kind, other: number | null = null) => {
  if (n == null) return `<span class="dc-strip missing" role="img" aria-label="no die: not in the text">${'<span>?</span>'.repeat(10)}</span>`;
  const lo = other == null ? n : Math.min(n, other), hi = other == null ? n : Math.max(n, other);
  return `<span class="dc-strip" role="img" aria-label="${n} faces ${k.yes}, ${10 - n} faces ${k.no}">${
    Array.from({ length: 10 }, (_, i) => face(i < n, k, i >= lo && i < hi)).join('')}</span>`;
};

export const lossParts = (agg: number, counts: (number | null)[]) =>
  counts.filter((c): c is number => c != null).map((c) => Math.abs(agg - c));

export const lossText = (agg: number, counts: (number | null)[]) => {
  const p = lossParts(agg, counts), total = p.reduce((s, v) => s + v, 0);
  return p.length > 1 ? `${p.join(' + ')} = ${total}` : String(total);
};

export const cardHTML = ({ title, agg, counts, kinds, ruleLabel }: {
  title: string; agg: number; counts: (number | null)[]; kinds: Kind[]; ruleLabel?: string;
}) => `<div class="die-card">
  <p class="dc-title">${title}</p>
  <div class="dc-scroll"><table>
    <tr><th></th>${kinds.map((k) => `<th><code>${k.yes}/${k.no}</code> die</th>`).join('')}<th></th></tr>
    <tr><th>${ruleLabel ?? `rule, from ${agg}`}</th>${kinds.map((k, i) => `<td>${stripHTML(agg, k, counts[i])}</td>`).join('')}<td></td></tr>
    <tr><th>text, counted</th>${kinds.map((k, i) => `<td>${stripHTML(counts[i], k, agg)}</td>`).join('')}<td></td></tr>
    <tr class="dc-off"><th>faces that differ</th>${counts.map((c) => c == null
      ? '<td class="dc-none">nothing to compare</td>'
      : `<td>${Math.max(agg, c)} − ${Math.min(agg, c)} = <b>${Math.abs(agg - c)}</b></td>`).join('')}<td class="dc-loss">loss <code>${lossText(agg, counts)}</code></td></tr>
  </table></div>
</div>`;
