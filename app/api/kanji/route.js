const BASE = "https://kanjiapi.dev/v1/kanji";

async function getJson(url) {
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error("Kanji request failed");
  return res.json();
}

export async function GET() {
  try {
    const list = await getJson(`${BASE}/grade-2`);
    // Day number in Japan time (UTC+9)
    const day = Math.floor((Date.now() + 9 * 60 * 60 * 1000) / 86400000);
    const data = await getJson(
      `${BASE}/${encodeURIComponent(list[day % list.length])}`
    );

    return Response.json({
      kanji: data.kanji,
      meanings: data.meanings,
      on: data.on_readings,
      kun: data.kun_readings,
    });
  } catch {
    return Response.json({ error: "Kanji unavailable" }, { status: 502 });
  }
}