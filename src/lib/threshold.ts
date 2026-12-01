// Lesson 1 data: temperature and whether it is actually hot.
export const examples: [number, boolean][] = [[15, false], [22, false], [28, true], [33, true]];
export const word = (hot: boolean) => (hot ? 'hot' : 'not hot');
export const mistakes = (x: number) => examples.filter(([t, hot]) => (t > x) !== hot).length;

// One card per example, showing the whole computation for a given X.
export const cardsHTML = (x: number) =>
  examples.map(([t, truth]) => {
    const says = t > x;
    const ok = says === truth;
    return `<div class="card ${ok ? 'ok' : 'bad'}">
      <div class="t">${t}°</div>
      <small>${t} > ${x}? ${says ? 'yes' : 'no'}</small><br>
      program: <b>${word(says)}</b><br>
      <small>should be: ${word(truth)}</small>
      <div class="mark">${ok ? '✓' : '✗'}</div>
    </div>`;
  }).join('');
