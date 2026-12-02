// Marks a question as answered correctly; the lesson layout listens for this.
export const markSolved = (el: HTMLElement) => {
  el.dataset.solved = '1';
  document.dispatchEvent(new Event('q-solved'));
};

const lessonKey = (path: string) => `solved:${path.replace(/\/$/, '')}`;

export const isLessonComplete = (path: string) => {
  const key = lessonKey(path);
  // Older index links omitted the trailing slash and saved a separate key.
  return localStorage.getItem(`${key}/`) === '1' || localStorage.getItem(key) === '1';
};

export const saveLessonCompletion = (path: string) => {
  localStorage.setItem(`${lessonKey(path)}/`, '1');
};
