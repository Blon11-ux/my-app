"use client";

import { useEffect, useRef, useState } from "react";
import { formatTime } from "../lib/study";

export default function TaskTimer({ id, minutes, running, onToggle, onFinish }) {
  const msLeft = useRef(minutes * 60000);
  const [seconds, setSeconds] = useState(minutes * 60);

  useEffect(() => {
    if (!running) return;
    const end = Date.now() + msLeft.current;
    const interval = setInterval(() => {
      const ms = Math.max(0, end - Date.now());
      setSeconds(Math.ceil(ms / 1000));
      if (ms === 0) {
        clearInterval(interval);
        onFinish(id);
      }
    }, 250);

    return () => {
      clearInterval(interval);
      msLeft.current = Math.max(0, end - Date.now());
    };
  }, [running, id, onFinish]);

  return (
    <span className="timer">
      {formatTime(seconds)}
      <button onClick={() => onToggle(id)}>{running ? "Pause" : "Start"}</button>
    </span>
  );
}