"use client";

import { useState } from "react";
import { createTask, studiedMinutes, progressPercent } from "../lib/study";
import "./page.css";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("30");
  const [goal, setGoal] = useState(120);

  function addTask(e) {
    e.preventDefault();
    const task = createTask(title, minutes);
    if (!task) return;
    setTasks([...tasks, task]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <main className="container">
      <h1>Study Tracker</h1>

      <label>
        Daily goal (minutes)
        <input
          type="number"
          min="1"
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
        />
      </label>

      <progress value={progressPercent(tasks, goal)} max="100" />
      <p>
        {studiedMinutes(tasks)} / {goal} min ({progressPercent(tasks, goal)}%)
      </p>

      <form onSubmit={addTask}>
        <input
          aria-label="Task name"
          placeholder="What will you study?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          aria-label="Minutes"
          type="number"
          min="1"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />
        <button type="submit">Add</button>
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
                {task.title} ({task.minutes} min)
              </span>
            </label>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}