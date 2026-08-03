import { getByType, hrefFor } from "@/lib/content/repository";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

function xml(value: string) { return value.replace(/[<>&'\"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;" })[character]!); }

export function GET() {
  const items = [...getByType("article"), ...getByType("report")].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map((record) => `<item><title>${xml(record.title)}</title><link>${siteConfig.url}${hrefFor(record)}</link><guid isPermaLink="true">${siteConfig.url}${hrefFor(record)}</guid><pubDate>${new Date(`${record.publishedAt}T00:00:00Z`).toUTCString()}</pubDate><description>${xml(record.summary)}</description></item>`).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(siteConfig.name)}</title><link>${siteConfig.url}</link><description>${xml(siteConfig.descriptor)}</description><language>en</language>${items}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
