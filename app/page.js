"use client";

import { useCallback, useState } from "react";
import { createTask, studiedMinutes, progressPercent } from "../lib/study";
import TaskTimer from "./TaskTimer";
import "./page.css";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("30");
  const [unit, setUnit] = useState(1);
  const [goal, setGoal] = useState(120);
  const [activeId, setActiveId] = useState(null);

  const studied = studiedMinutes(tasks);
  const percent = progressPercent(tasks, goal);
  const remaining = Math.max(0, goal - studied);

  function addTask(e) {
    e.preventDefault();
    const task = createTask(title, Number(minutes) * unit);
    if (!task) return;
    setTasks([...tasks, task]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    if (activeId === id) setActiveId(null);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
    if (activeId === id) setActiveId(null);
  }

  function toggleTimer(id) {
    setActiveId(activeId === id ? null : id);
  }

  const finishTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: true } : t))
    );
    setActiveId(null);
  }, []);

  return (
    <main className="container">
      <h1>勉強トラッカー</h1>

      <label>
        1日の目標（分）{" "}
        <input
          type="number"
          min="1"
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
        />
      </label>

      <progress value={percent} max="100" />
      <p>
        {studied} / {goal} 分（{percent}%）
      </p>
      {goal > 0 && (
        <p>
          {remaining === 0
            ? "目標達成！お疲れさまでした 🎉"
            : `あと${remaining}分`}
        </p>
      )}

      <form onSubmit={addTask}>
        <input
          aria-label="タスク名"
          placeholder="何を勉強しますか？"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          aria-label="時間"
          type="number"
          min="0"
          step="any"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />
        <select
          aria-label="単位"
          value={unit}
          onChange={(e) => {
            const next = Number(e.target.value);
            setUnit(next);
            setMinutes(next === 60 ? "1" : "30");
          }}
        >
          <option value={1}>分</option>
          <option value={60}>時間</option>
        </select>

        <button type="submit">追加</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span className={task.done ? "done" : ""}>
                {task.title}（{task.minutes}分）
              </span>
            </label>
            {!task.done && (
              <TaskTimer
                id={task.id}
                minutes={task.minutes}
                running={activeId === task.id}
                onToggle={toggleTimer}
                onFinish={finishTask}
              />
            )}
            <button onClick={() => deleteTask(task.id)}>削除</button>
          </li>
        ))}
      </ul>
    </main>
  );
}