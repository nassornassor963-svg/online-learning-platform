(function () {
  const PROGRESS_KEY = "smart-learn-progress-v1";
  const BOOKMARK_KEY = "smart-learn-bookmarks-v1";

  function read(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value.filter(item => typeof item === "string") : [];
    } catch (error) {
      console.warn("Smart Learn could not read saved learning data.", error);
      return [];
    }
  }
  function write(key, values) {
    try {
      localStorage.setItem(key, JSON.stringify(values));
      return true;
    } catch (error) {
      console.warn("Smart Learn could not save learning data.", error);
      return false;
    }
  }
  function update(key, item, completed) {
    const values = read(key);
    const next = completed ? Array.from(new Set([...values, item])) : values.filter(value => value !== item);
    return write(key, next);
  }

  window.SmartLearnProgress = {
    completed: () => read(PROGRESS_KEY),
    bookmarks: () => read(BOOKMARK_KEY),
    isCompleted: id => read(PROGRESS_KEY).includes(id),
    isBookmarked: id => read(BOOKMARK_KEY).includes(id),
    setCompleted: (id, value) => update(PROGRESS_KEY, id, value),
    setBookmarked: (id, value) => update(BOOKMARK_KEY, id, value),
    courseProgress(course) {
      const all = read(PROGRESS_KEY);
      const done = course.topics.filter((_, index) => all.includes(`${course.id}:${index}`)).length;
      return { done, total: course.topics.length, percent: course.topics.length ? Math.round(done / course.topics.length * 100) : 0 };
    }
  };
})();
