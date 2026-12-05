// Leaderboard API: GET top 20, POST {initials, score}. Stores ONLY initials, score, date.
// No IP addresses, user agents or identifiers are persisted (PDPA data minimisation).
import { getStore } from "@netlify/blobs";

const MAX_SCORE = 1600;
const KEEP = 100;
const BLOCK = new Set(["ASS", "FUK", "FUC", "FCK", "SEX", "KKK", "NIG", "CUM", "DIK", "COK", "TIT", "FAG", "WTF", "STD"]);
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  const store = getStore({ name: "leaderboard", consistency: "strong" });
  let board = (await store.get("top", { type: "json" })) || [];

  if (req.method === "GET") return json(board.slice(0, 20));

  if (req.method === "POST") {
    let body;
    try { body = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
    const initials = String(body?.initials ?? "").toUpperCase().trim();
    const score = Number(body?.score);
    if (!/^[A-Z]{2,3}$/.test(initials) || BLOCK.has(initials)) return json({ error: "Please use 2–3 letters (A–Z)" }, 400);
    if (!Number.isInteger(score) || score < 1 || score > MAX_SCORE) return json({ error: "Invalid score" }, 400);
    // Light throttle: max 30 posts per minute across the board.
    const now = Date.now();
    const recent = (await store.get("recent", { type: "json" })) || [];
    const window = recent.filter((t) => now - t < 60000);
    if (window.length >= 30) return json({ error: "Too many submissions — try again shortly" }, 429);
    window.push(now);
    await store.setJSON("recent", window);

    board.push({ initials, score, date: new Date().toISOString().slice(0, 10) });
    board.sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));
    board = board.slice(0, KEEP);
    await store.setJSON("top", board);
    return json(board.slice(0, 20));
  }
  return json({ error: "Method not allowed" }, 405);
};

export const config = { path: "/api/leaderboard" };
