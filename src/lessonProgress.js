export function hasCompletedEarlierLessons(lessons, lessonIndex, progress = {}) {
  if (lessonIndex <= 0) return true;
  return lessons.slice(0, lessonIndex).every((lesson) => Boolean(progress?.[lesson.id]));
}
