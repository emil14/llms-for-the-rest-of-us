// Marks a question as answered correctly; the lesson layout listens for this.
export const markSolved = (el: HTMLElement) => {
  el.dataset.solved = '1';
  document.dispatchEvent(new Event('q-solved'));
};

const lessonKey = (path: string) => `solved:${path.replace(/\/$/, '')}`;

// Lessons whose slug changed: new slug → old slug, so completion saved under the old URL still counts.
const RENAMED: Record<string, string> = {
  '/lessons/07-a-die-of-its-own': '/lessons/07-where-do-the-numbers-come-from',
};

const savedAt = (key: string) =>
  // Older index links omitted the trailing slash and saved a separate key.
  localStorage.getItem(`${key}/`) === '1' || localStorage.getItem(key) === '1';

export const isLessonComplete = (path: string) => {
  const key = lessonKey(path);
  if (savedAt(key)) return true;
  return Object.entries(RENAMED).some(([now, before]) => key.endsWith(now) && savedAt(key.slice(0, -now.length) + before));
};

export const saveLessonCompletion = (path: string) => {
  localStorage.setItem(`${lessonKey(path)}/`, '1');
};
