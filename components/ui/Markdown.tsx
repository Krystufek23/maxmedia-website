import { ReactNode } from "react";

// Minimal markdown renderer for articles: ## / ### headings, paragraphs,
// "- " lists, **bold**, *italic* and [text](https://link). Builds React
// elements only (no raw HTML), so article text can never inject markup.

function inline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyPrefix}-${n++}`;
    if (m[1] !== undefined) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key}>{m[2]}</em>);
    else {
      const external = m[4].startsWith("http");
      out.push(
        <a
          key={key}
          href={m[4]}
          className="text-primary underline underline-offset-2 hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-primary"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {m[3]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="space-y-6 text-lg leading-relaxed text-gray-700">
      {blocks.map((block, i) => {
        const key = `b${i}`;
        if (block.startsWith("### "))
          return (
            <h3 key={key} className="text-xl md:text-2xl font-bold text-gray-900 pt-2">
              {inline(block.slice(4), key)}
            </h3>
          );
        if (block.startsWith("## "))
          return (
            <h2 key={key} className="text-2xl md:text-3xl font-bold text-gray-900 pt-4">
              {inline(block.slice(3), key)}
            </h2>
          );
        const lines = block.split("\n");
        if (lines.every((l) => /^[-*] /.test(l)))
          return (
            <ul key={key} className="list-disc pl-6 space-y-2">
              {lines.map((l, j) => (
                <li key={`${key}-${j}`}>{inline(l.slice(2), `${key}-${j}`)}</li>
              ))}
            </ul>
          );
        return <p key={key}>{inline(lines.join(" "), key)}</p>;
      })}
    </div>
  );
}
