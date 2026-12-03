import { documents } from "./fixtures.ts";

/** Bounded literal token search; no expressions, file paths or network requests. */
export function searchDocuments(query: string) {
  if (!query.trim() || query.length > 300) throw new Error("Query must contain 1–300 characters");
  const tokens = [...new Set(query.toLowerCase().match(/[a-z0-9]+/g) ?? [])];
  if (!tokens.length) throw new Error("Query needs at least one searchable token");
  return documents.map((document) => ({
    id: document.id, title: document.title, date: document.date, kind: document.kind,
    score: tokens.filter((token) => `${document.title} ${document.text}`.toLowerCase().includes(token)).length,
    excerpt: document.text.slice(0, 600),
  })).filter((match) => match.score > 0).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).slice(0, 5);
}
