import fs from "node:fs";
import path from "node:path";

// Articles for the "Z praxe" section live as markdown files in content/z-praxe/.
// File name: YYYY-MM-DD-slug.md. Front matter (between --- lines): title, date, perex.
// Files whose name starts with "_" are ignored (templates, drafts).

export interface Article {
  slug: string;
  title: string;
  date: string;
  perex: string;
  body: string;
}

const DIR = path.join(process.cwd(), "content", "z-praxe");

function parseFile(fileName: string): Article | null {
  const raw = fs.readFileSync(path.join(DIR, fileName), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return null;

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    meta[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }

  const { title, date, perex } = meta;
  if (!title || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;

  return {
    slug: fileName.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
    title,
    date,
    perex: perex ?? "",
    body: match[2].trim(),
  };
}

export function getArticles(): Article[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parseFile)
    .filter((a): a is Article => a !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${d}. ${m}. ${y}`;
}
