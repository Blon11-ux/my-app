"use client";

import { useEffect, useState } from "react";
import "./kanji.css";

export default function DailyKanji() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/kanji")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  if (failed) return <p className="kanji-card">Kanji unavailable</p>;
  if (!data) return <p className="kanji-card">Loading kanji...</p>;

  return (
    <section className="kanji-card">
      <h2>今日の漢字</h2>
      <p className="kanji-char" lang="ja">{data.kanji}</p>
      <p>{data.meanings.join(", ")}</p>
      <p lang="ja">音: {data.on.join("、") || "なし"}</p>
      <p lang="ja">訓: {data.kun.join("、") || "なし"}</p>
    </section>
  );
}