// Marks a question as answered correctly; the lesson layout listens for this.
export const markSolved = (el: HTMLElement) => {
  el.dataset.solved = '1';
  document.dispatchEvent(new Event('q-solved'));
};
