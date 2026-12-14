import {
  createTask,
  studiedMinutes,
  progressPercent,
  formatTime,
} from "../lib/study";

test("createTask rejects an empty name", () => {
  expect(createTask("  ", 30)).toBeNull();
});

test("studiedMinutes counts only finished tasks", () => {
  const tasks = [
    { minutes: 30, done: true },
    { minutes: 20, done: false },
  ];
  expect(studiedMinutes(tasks)).toBe(30);
});

test("progressPercent never goes over 100", () => {
  expect(progressPercent([{ minutes: 200, done: true }], 120)).toBe(100);
});

test("formatTime shows minutes and seconds", () => {
  expect(formatTime(65)).toBe("1:05");
});