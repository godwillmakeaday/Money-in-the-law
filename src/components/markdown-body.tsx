import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function slugifyHeading(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export function MarkdownBody({ body }: { body: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={slugifyHeading(String(children))}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugifyHeading(String(children))}>{children}</h3>,
          a: ({ href, children }) => <a href={href} rel={href?.startsWith("http") ? "noreferrer" : undefined}>{children}</a>,
        }}
      >{body}</ReactMarkdown>
    </div>
  );
}

export function TableOfContents({ body }: { body: string }) {
  const headings = body.split("\n").flatMap((line) => {
    const match = /^##\s+(.+)$/.exec(line.trim());
    return match ? [{ label: match[1], id: slugifyHeading(match[1]) }] : [];
  });
  if (headings.length < 2) return null;
  return (
    <nav className="table-of-contents" aria-label="On this page">
      <p>On this page</p>
      <ol>{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.label}</a></li>)}</ol>
    </nav>
  );
}
