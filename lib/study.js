export function createTask(title, minutes) {
  const name = title.trim();
  const time = Number(minutes);
  if (!name || !Number.isInteger(time) || time <= 0) return null;
  return { id: crypto.randomUUID(), title: name, minutes: time, done: false };
}

export function studiedMinutes(tasks) {
  return tasks
    .filter((task) => task.done)
    .reduce((sum, task) => sum + task.minutes, 0);
}

export function progressPercent(tasks, goal) {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((studiedMinutes(tasks) / goal) * 100));
}
export function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const min = Math.floor((totalSeconds % 3600) / 60);
  const sec = String(totalSeconds % 60).padStart(2, "0");
  if (hours === 0) return `${min}:${sec}`;
  return `${hours}:${String(min).padStart(2, "0")}:${sec}`;
}